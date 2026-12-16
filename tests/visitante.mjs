import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const aulas = JSON.parse(await readFile('src/data/curso-aulas.json'));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (r.url().includes('/progress/') && r.method() === 'PUT') errors.push(r.url());
  });
  for (const grupo of Object.values(Object.groupBy(aulas, (x) => x.trackId))) {
    for (const [i, { id }] of grupo.slice(0, 4).entries()) {
      await page.goto('/curso/aulas/' + id + '/');
      if (i === 3) {
        await page.locator('[data-leitura-entrar]').waitFor();
        assert.equal(await page.locator('[data-aula-livre]').count(), 0);
        continue;
      }
      await page
        .locator(
          '[data-terminal]:visible,[data-lab]:visible section,[data-biblioteca]:visible button,[data-prova-jogo]:visible',
        )
        .first()
        .waitFor();
      assert.ok(await page.locator('[data-leitura-entrar]').isHidden());
      if (id === 'web-repositorio') {
        const click = (a) => page.tap('[data-acao="' + a + '"]');
        await click('conferir');
        await page.fill('[data-hora-edit]', '19');
        for (const a of ['seguir', 'publicar', 'recarregar', 'seguir']) await click(a);
        await page.locator('[data-bib-proxima]').waitFor();
        assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('chaminha-v3-done'))), [
          id,
        ]);
      }
    }
    console.log(grupo[0].trackId, '3 livres, quarta com conta');
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
