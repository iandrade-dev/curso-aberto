import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const p = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    viewport: { width: 320, height: 860 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  p.setDefaultTimeout(5500);
  const erros = [];
  p.on('pageerror', (e) => erros.push(e.message));
  await p.goto('/curso/#trilha-web');
  const seletor = p.locator('[data-web-modulo]');
  await seletor.waitFor();
  assert.equal(await seletor.inputValue(), 'web-repositorio');
  assert.ok(await p.locator('[data-web-depois]').isHidden());
  const largura = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const web = p.locator('#trilha-web');
  assert.ok(await largura());
  const antigos = [
    'repositorio',
    'github',
    'versoes',
    'cartaz',
    'ambiente',
    'requisicao',
    'commit',
    'historico',
    'publicar',
  ].map((s) => 'web-' + s);
  await p.evaluate((a) => localStorage.setItem('chaminha-v3-done', JSON.stringify(a)), antigos);
  await p.reload();
  await seletor.waitFor();
  assert.equal(await seletor.inputValue(), 'web-terminal');
  assert.equal(
    new URL(await p.getAttribute('[data-web-retomar]', 'href'), p.url()).pathname,
    '/curso/aulas/web-terminal/',
  );
  assert.equal(
    new URL(await p.getAttribute('[data-web-depois]', 'href'), p.url()).pathname,
    '/curso/aulas/web-destino/',
  );
  assert.ok(await largura());
  await web.scrollIntoViewIfNeeded();
  if (process.env.CAPTURAS) await p.screenshot({ path: process.env.CAPTURAS + '/grade-cinema.png' });
  await p.tap('[data-web-proximo]');
  assert.equal(await seletor.inputValue(), 'web-cartaz');
  await seletor.selectOption('todos');
  assert.equal(await web.locator('[data-aula-id]:visible').count(), 25);
  await p.locator('.trilhas-busca summary').click();
  await p.fill('[data-busca-aulas]', 'flexbox');
  assert.equal(await web.locator('[data-aula-id]:visible').count(), 1);
  await p.fill('[data-busca-aulas]', '');
  assert.equal(await web.locator('[data-aula-id]:visible').count(), 25);
  assert.deepEqual(erros, []);
  console.log('Grade, busca e retomada das nove aulas anteriores conferidas');
} finally {
  await browser.close();
}
