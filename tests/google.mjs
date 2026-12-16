import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { generateKeyPair, SignJWT, createLocalJWKSet, exportJWK } from 'jose';
import { buildApp } from '../apps/api/src/app.js';
import { createPool, courseStore, migrate } from '../apps/api/src/store.js';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.ORIGIN || 'http://127.0.0.1:4395';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(origin).hostname));
assert.ok(process.env.COURSE_TEST_DATABASE_URL);
const pool = createPool(process.env.COURSE_TEST_DATABASE_URL);
await migrate(pool);
const { publicKey, privateKey } = await generateKeyPair('RS256');
const clientId = 'test.apps.googleusercontent.com';
const app = await buildApp({
  origin,
  secureCookie: false,
  store: courseStore(pool),
  lessonIds: new Set(['web-repositorio']),
  googleClientId: clientId,
  googleKeys: createLocalJWKSet({ keys: [await exportJWK(publicKey)] }),
});
const url = await app.listen({ port: 0, host: '127.0.0.1' });
const browser = await chromium.launch();
const page = await browser.newPage({
  baseURL: origin,
  viewport: { width: 360, height: 844 },
  hasTouch: true,
});
const sub = randomUUID(),
  other = randomUUID(),
  user = 'teste_' + sub.slice(0, 8),
  password = randomUUID();
let current = sub;
const errors = [];
page.on('pageerror', (err) => errors.push(err.message));
page.setDefaultTimeout(6000);
try {
  await page.route('**/api/curso/v1/**', async (r) => {
    const u = new URL(r.request().url());
    const response = await r.fetch({ url: url + u.pathname + u.search });
    await r.fulfill({ response });
  });
  await page.exposeFunction('emitir', (nonce) =>
    new SignJWT({ sub: current, nonce })
      .setProtectedHeader({ alg: 'RS256' })
      .setAudience(clientId)
      .setIssuer('https://accounts.google.com')
      .setIssuedAt()
      .setExpirationTime('2m')
      .sign(privateKey),
  );
  await page.route('https://accounts.google.com/gsi/client**', (r) =>
    r.fulfill({
      contentType: 'application/javascript',
      body: `
window.google={accounts:{id:{
initialize(config){this.config=config},
renderButton(el){const b=document.createElement('button');b.textContent='Google de teste';b.type='button';b.onclick=async()=>this.config.callback({credential:await emitir(this.config.nonce)});el.append(b)}
}}};`,
    }),
  );
  const google = () => page.getByText('Google de teste', { exact: true }).filter({ visible: true }).tap();
  const logout = () => page.tap('[data-conta-sair]');
  await page.goto('/curso/conta/');
  await page.evaluate(() => localStorage.setItem('chaminha-v3-done', JSON.stringify(['web-repositorio'])));
  await google();
  await page.locator('[data-google-ativo]').waitFor();
  const first = await page.innerText('[data-conta-usuario]');
  await page.tap('[data-conta-importar]');
  await page.locator('[data-conta-moedas]').filter({ hasText: '10' }).waitFor();
  await logout();
  await google();
  await page.locator('[data-conta-moedas]').filter({ hasText: '10' }).waitFor();
  assert.equal(await page.innerText('[data-conta-usuario]'), first);
  await logout();
  await page.goto('/curso/conta/?cadastro=1');
  await page.fill('[name=username]', user);
  await page.fill('[name=password]', password);
  await page.tap('[data-conta-enviar]');
  await page.tap('[data-google-vincular] summary');
  await page.fill('[data-google-vincular] input', password);
  await google();
  await page.getByText(/Uma conta Google só pode/).waitFor();
  current = other;
  await page.fill('[data-google-vincular] input', password);
  await google();
  await page.locator('[data-google-ativo]').waitFor();
  await logout();
  await google();
  await page.locator('[data-google-ativo]').waitFor();
  assert.ok((await page.innerText('[data-conta-usuario]')).includes(user));
  assert.deepEqual(errors, []);
  console.log(
    'Cadastro, importação, retorno, conflito e vínculo com senha passaram com credenciais de teste.',
  );
} finally {
  await browser.close();
  await app.close();
  await pool.query(
    'DELETE FROM course.accounts WHERE username=$1 OR id IN (SELECT account_id FROM course.google_accounts WHERE subject IN ($2,$3))',
    [user, sub, other],
  );
  await pool.end();
}
