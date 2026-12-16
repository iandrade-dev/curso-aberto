import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { buildApp } from '../src/app.js';
import { readConfig } from '../src/config.js';
import { createSession, hashPassword, isSessionToken, sessionHash, verifyPassword } from '../src/credentials.js';
import { courseStore, createPool, migrate } from '../src/store.js';

const prefix = '/api/curso/v1';
const origin = 'https://curso.example.test';
const connectionString = process.env.COURSE_TEST_DATABASE_URL;

test('password hashes use independent salts and absent accounts still derive a key', async () => {
  const password = 'uma senha fictícia de teste';
  const first = await hashPassword(password);
  const second = await hashPassword(password);
  assert.notDeepEqual(first, second);
  assert(await verifyPassword(password, first));
  assert(!await verifyPassword('uma senha diferente de teste', first));
  assert(!await verifyPassword(password, null));
  const token = createSession();
  assert(isSessionToken(token.token));
  assert.deepEqual(sessionHash(token.token), token.hash);
  assert(!token.hash.equals(Buffer.from(token.token)));
});

test('same-origin writes and authentication are required even without a database lookup', async (t) => {
  const app = await buildApp({
    origin,
    secureCookie: true,
    lessonIds: new Set(),
    store: {},
  });
  t.after(() => app.close());

  const blocked = await app.inject({ method: 'POST', url: `${prefix}/logout` });
  assert.equal(blocked.statusCode, 403);
  assert.deepEqual(blocked.json(), { error: 'origin_required' });
  const session = await app.inject({ url: `${prefix}/session` });
  assert.equal(session.headers['cache-control'], 'private, no-store');
  assert.equal(session.headers['cdn-cache-control'], 'no-store');
  assert.equal(session.headers['vercel-cdn-cache-control'], 'no-store');
  assert.deepEqual(session.json(), { account: null });
  const progress = await app.inject({ url: `${prefix}/progress` });
  assert.equal(progress.statusCode, 401);
});

test('the course catalog releases written lessons throughout all four tracks', async (t) => {
  const config = await readConfig({ COURSE_ORIGIN: origin, DATABASE_URL: 'postgres://localhost/unused' });
  assert.equal(config.releasedLessons.size, 53);
  assert.equal(config.lessonIds.size, 54);
  assert.ok(config.lessonIds.has('piloto-retencao'));
  assert.ok(!config.releasedLessons.has('piloto-retencao'));
  for (const [id, lesson] of config.releasedLessons) {
    assert.ok(config.lessonIds.has(id));
    assert.ok(lesson.sections.length && lesson.practice.prompt, id);
  }
  const app = await buildApp({ ...config, store: {} });
  t.after(() => app.close());
  for (const id of config.releasedLessons.keys()) {
    const response = await app.inject({ url: prefix + '/lessons/' + id });
    assert.equal(response.statusCode, 401, id);
    assert.equal(response.headers['cache-control'], 'private, no-store', id);
  }
});

test('authentication rate limit applies to the normalized username', async (t) => {
  const app = await buildApp({
    origin,
    secureCookie: true,
    lessonIds: new Set(),
    store: { findCredentials: async () => null },
  });
  t.after(() => app.close());

  const login = (username) => app.inject({
    method: 'POST',
    url: `${prefix}/login`,
    headers: { origin },
    payload: { username, password: 'uma senha fictícia de teste' },
  });
  for (let i = 0; i < 8; i++) {
    assert.equal((await login('LimiteTeste')).statusCode, 401);
  }
  const limited = await login('limiteteste');
  assert.equal(limited.statusCode, 429);
  assert(Number(limited.headers['retry-after']) > 0);
});

test('real PostgreSQL persists exactly one reward per lesson and restricts account and panel access', {
  skip: connectionString ? false : 'Defina COURSE_TEST_DATABASE_URL com um PostgreSQL descartável.',
}, async (t) => {
  const pool = createPool(connectionString);
  const username = `tester_${randomUUID().slice(0, 8)}`;
  const otherUsername = `${username}_b`;
  t.after(async () => {
    await pool.query('DELETE FROM course.accounts WHERE username = ANY($1)', [[username, otherUsername]]);
    await pool.end();
  });
  await migrate(pool);
  await migrate(pool);

  const store = courseStore(pool);
  const app = await buildApp({
    origin,
    secureCookie: true,
    lessonIds: new Set(['piloto-retencao', 'teste-aplicado']),
    previousLessons: new Map([['teste-aplicado', { id: 'teste-aplicado', title: 'Aula de teste' }]]),
    releasedLessons: new Map([['teste-aplicado', { id: 'teste-aplicado', title: 'Versão aberta' }]]),
    store,
  });
  t.after(() => app.close());

  const api = (path, { method = 'GET', cookie, payload, ...headers } = {}) => app.inject({
    method,
    url: prefix + path,
    headers: { origin, ...(cookie ? { cookie } : {}), ...headers },
    payload,
  });
  const password = 'cor-laranja-68::ficticia';
  const initialStats = await store.adminSummary();

  assert.equal((await api('/health')).statusCode, 200);
  const registration = await api('/register', { method: 'POST', payload: { username: username.toUpperCase(), password } });
  assert.equal(registration.statusCode, 201, registration.body);
  assert.deepEqual(registration.json(), { account: { username, role: 'student' } });
  assert.match(registration.headers['set-cookie'], /; HttpOnly/);
  assert.match(registration.headers['set-cookie'], /; Secure/);
  assert.match(registration.headers['set-cookie'], /; SameSite=Strict/);
  assert.match(registration.headers['set-cookie'], /; Max-Age=604800/);
  assert.match(registration.headers['set-cookie'], /; Path=\/api\/curso\/v1/);
  const firstCookie = registration.headers['set-cookie'].split(';')[0];

  const visitorLesson = await api('/lessons/teste-aplicado');
  assert.equal(visitorLesson.statusCode, 401);
  assert.equal(visitorLesson.headers['cache-control'], 'private, no-store');
  const studentLesson = await api('/lessons/teste-aplicado', { cookie: firstCookie });
  assert.equal(studentLesson.statusCode, 200);
  assert.equal(studentLesson.headers['cache-control'], 'private, no-store');
  assert.deepEqual(studentLesson.json(), { lesson: { id: 'teste-aplicado', title: 'Aula de teste' } });
  const updated = await api('/lessons/teste-aplicado?catalog=aberto', { cookie: firstCookie });
  assert.equal(updated.json().lesson.title, 'Versão aberta');
  assert.equal((await api('/lessons/piloto-retencao', { cookie: firstCookie })).statusCode, 404);

  const duplicate = await api('/register', { method: 'POST', payload: { username, password } });
  assert.equal(duplicate.statusCode, 409);
  const incorrect = await api('/login', { method: 'POST', payload: { username, password: 'senha diferente de teste' } });
  assert.equal(incorrect.statusCode, 401);
  assert.deepEqual(incorrect.json(), { error: 'invalid_credentials' });
  assert.deepEqual((await api('/session', { cookie: firstCookie })).json(), {
    account: { username, role: 'student' },
  });

  assert.equal((await api('/progress', { cookie: firstCookie })).json().coins, 0);
  assert.equal((await api('/progress/aula-fora-do-catalogo', {
    method: 'PUT', cookie: firstCookie, payload: {},
  })).statusCode, 404);
  assert.equal((await api('/progress/piloto-retencao', {
    method: 'PUT', cookie: firstCookie, payload: {}, origin: 'https://outside.example.test',
  })).statusCode, 403);

  const changedAccount = await api('/progress/teste-aplicado', {
    method: 'PUT', cookie: firstCookie, payload: { username: otherUsername },
  });
  assert.equal(changedAccount.statusCode, 409);
  assert.equal((await api('/progress', { cookie: firstCookie })).json().coins, 0);

  const rewarded = await Promise.all(Array.from({ length: 12 }, () => api('/progress/piloto-retencao', {
    method: 'PUT', cookie: firstCookie, payload: {},
  })));
  for (const reply of rewarded) {
    assert.equal(reply.statusCode, 200, reply.body);
    assert.deepEqual(reply.json(), { completed: ['piloto-retencao'], coins: 10 });
  }
  assert.deepEqual((await api('/progress/teste-aplicado', {
    method: 'PUT', cookie: firstCookie, payload: { username },
  })).json(), { completed: ['piloto-retencao', 'teste-aplicado'], coins: 20 });

  const second = await api('/register', { method: 'POST', payload: { username: otherUsername, password } });
  assert.equal(second.statusCode, 201, second.body);
  const secondCookie = second.headers['set-cookie'].split(';')[0];
  assert.deepEqual((await api('/progress', { cookie: secondCookie })).json(), { completed: [], coins: 0 });
  assert.equal((await api('/admin/summary', { cookie: secondCookie })).statusCode, 403);
  assert.equal((await api('/admin/summary', { cookie: firstCookie })).statusCode, 403);
  assert(await store.grantAdmin(username));
  const summary = (await api('/admin/summary', { cookie: firstCookie })).json();
  assert.equal(summary.accounts, initialStats.accounts + 2);
  assert.equal(summary.completions, initialStats.completions + 2);
  assert.equal(summary.coins, initialStats.coins + 20);
  assert(summary.lessons.some(lesson => lesson.id === 'piloto-retencao'));

  assert.equal((await api('/feira')).statusCode, 401);
  const insufficient = await api('/feira/bonus', { method: 'PUT', cookie: secondCookie, payload: { username: otherUsername } });
  assert.equal(insufficient.statusCode, 409);
  assert.equal((await api('/feira/bonus', { method: 'PUT', cookie: firstCookie, payload: { username: otherUsername } })).statusCode, 409);
  const purchases = await Promise.all(Array.from({ length: 9 }, () =>
    api('/feira/bonus', { method: 'PUT', cookie: firstCookie, payload: { username } })));
  for (const purchase of purchases) {
    assert.equal(purchase.statusCode, 200, purchase.body);
    assert.equal(purchase.json().bonus, true);
    assert.equal(purchase.json().coins, 10);
  }
  assert.equal((await api('/progress', { cookie: firstCookie })).json().coins, 10);
  assert.equal((await store.adminSummary()).coins, initialStats.coins + 20);
  const attemptId = randomUUID();
  const mistake = id => api('/feira/mistakes/' + id, { method: 'PUT', cookie: firstCookie, payload: { username } });
  for (const response of await Promise.all(Array.from({ length: 8 }, () => mistake(attemptId)))) {
    assert.equal(response.statusCode, 200, response.body);
    assert.equal(response.json().lives, 4);
  }
  await Promise.all(Array.from({ length: 9 }, () => mistake(randomUUID())));
  const zero = (await api('/feira', { cookie: firstCookie })).json();
  assert.equal(zero.lives, 0);
  assert(Math.abs(zero.nextLifeAt - (Date.now() + 2 * 60 * 60 * 1000)) < 20_000);
  assert.equal((await api('/feira', { cookie: secondCookie })).json().lives, 5);
  const timer = { id: randomUUID(), remainingMs: 30 * 60 * 1000 };
  const imported = () => api('/feira/import-timers', { method: 'PUT', cookie: secondCookie,
    payload: { username: otherUsername, timers: [timer] } });
  for (const transfer of await Promise.all([imported(), imported()])) {
    assert.equal(transfer.statusCode, 200, transfer.body);
    assert.equal(transfer.json().lives, 4);
    assert(Math.abs(transfer.json().nextLifeAt - Date.now() - timer.remainingMs) < 20_000);
  }
  await pool.query("UPDATE course.feira_mistakes SET confirmed_at = now() - interval '121 minutes' WHERE attempt_id = $1", [attemptId]);
  const restored = (await mistake(attemptId)).json();
  assert.equal(restored.lives, 1, 'Replaying the request after its own refill does not consume another life.');
  assert(restored.nextLifeAt > restored.serverTime);

  const logout = await api('/logout', { method: 'POST', cookie: firstCookie });
  assert.equal(logout.statusCode, 200);
  assert.equal((await api('/progress', { cookie: firstCookie })).statusCode, 401);
  const login = await api('/login', { method: 'POST', payload: { username, password } });
  assert.equal(login.statusCode, 200);
  assert.deepEqual(login.json(), { account: { username, role: 'admin' } });
  assert.notEqual(login.headers['set-cookie'].split(';')[0], firstCookie);
});

test('a segunda origem é exata e exige HTTPS em produção', async t => {
  const env = { COURSE_ORIGIN: origin, DATABASE_URL: 'postgres://localhost/unused', NODE_ENV: 'production' };
  const second = 'https://outra.example.test';
  await assert.rejects(readConfig({ ...env, COURSE_EXTRA_ORIGINS: 'http://outra.example.test' }));
  await assert.rejects(readConfig({ ...env, COURSE_EXTRA_ORIGINS: second + '/curso' }));
  const config = await readConfig({ ...env, COURSE_EXTRA_ORIGINS: second });
  const app = await buildApp({ ...config, store: {} });
  t.after(() => app.close());
  for (const [value, status] of [[origin,200], [second,200], [second+'.invalid',403]]) {
    const res = await app.inject({ method: 'POST', url: prefix+'/logout', headers: {origin:value} });
    assert.equal(res.statusCode,status);
  }
});
