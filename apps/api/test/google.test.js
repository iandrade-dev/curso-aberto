import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { generateKeyPair, SignJWT, createLocalJWKSet, exportJWK } from 'jose';
import { buildApp } from '../src/app.js';
import { createPool, courseStore, migrate } from '../src/store.js';
const origin = 'https://curso.example.test',
  clientId = 'teste.apps.googleusercontent.com',
  prefix = '/api/curso/v1';
test('Google desativado por padrão', async (t) => {
  const app = await buildApp({ origin, store: {}, secureCookie: true });
  t.after(() => app.close());
  assert.deepEqual(
    (await app.inject({ method: 'POST', headers: { origin }, url: prefix + '/google/start' })).json(),
    { enabled: false },
  );
});
test(
  'Google verifica o token, vincula com senha e preserva a conta',
  { skip: !process.env.COURSE_TEST_DATABASE_URL },
  async (t) => {
    const pool = createPool(process.env.COURSE_TEST_DATABASE_URL);
    const sub = randomUUID(),
      outro = randomUUID(),
      username = 'aluno_' + sub.slice(0, 8),
      password = randomUUID();
    const { publicKey, privateKey } = await generateKeyPair('RS256');
    const keys = createLocalJWKSet({ keys: [await exportJWK(publicKey)] });
    const app = await buildApp({
      origin,
      store: courseStore(pool),
      secureCookie: true,
      googleKeys: keys,
      googleClientId: clientId,
    });
    t.after(async () => {
      await app.close();
      await pool.query(
        'DELETE FROM course.accounts WHERE username=$1 OR id IN (SELECT account_id FROM course.google_accounts WHERE subject IN ($2,$3))',
        [username, sub, outro],
      );
      await pool.end();
    });
    await migrate(pool);
    const post = (path, cookies = {}, payload = {}) =>
      app.inject({ method: 'POST', url: prefix + path, headers: { origin }, cookies, payload });
    const cookie = (r) => Object.fromEntries(r.cookies.filter((c) => c.value).map((c) => [c.name, c.value]));
    async function attempt(subject, cookies = {}, auth = {}, override = {}) {
      const start = await post('/google/start', cookies);
      const credential = await new SignJWT({
        sub: subject,
        nonce: start.json().nonce,
        iss: 'https://accounts.google.com',
        aud: clientId,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 120,
        ...override,
      })
        .setProtectedHeader({ alg: 'RS256' })
        .sign(privateKey);
      return () => post('/google', { ...cookies, ...cookie(start) }, { credential, ...auth });
    }
    for (const claim of [
      { aud: 'wrong' },
      { nonce: 'wrong' },
      { exp: 1 },
      { azp: 'other' },
      { iss: 'forged' },
      { sub: '' },
    ])
      assert.equal((await (await attempt(sub, {}, {}, claim))()).statusCode, 401);
    const login = await attempt(sub);
    const first = await login();
    assert.equal(first.json().created, true);
    assert.equal((await login()).statusCode, 409);
    const local = cookie(await post('/register', {}, { username, password }));
    const auth = { username, password };
    assert.equal(
      (await (await attempt(outro, local, { ...auth, password: randomUUID() }))()).statusCode,
      403,
    );
    assert.equal((await (await attempt(sub, local, auth))()).statusCode, 409);
    assert.equal((await (await attempt(outro, local, auth))()).statusCode, 200);
    assert.equal((await post('/google/start', local)).json().linked, true);
    assert.equal((await post('/login', {}, auth)).statusCode, 200);
  },
);
