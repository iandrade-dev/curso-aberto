import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    hasTouch: true,
  });
  const motores = [];
  page.on('request', (request) => {
    if (request.url().includes('/pixelcore.js')) motores.push(request.url());
  });
  await page.addInitScript(() => {
    window.contextos = [];
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (tipo, ...args) {
      if (tipo.includes('webgl')) window.contextos.push(tipo);
      return original.call(this, tipo, ...args);
    };
  });
  for (const url of ['/', '/curso/']) {
    await page.goto(url);
    await page.setViewportSize({ width: url === '/' ? 1280 : 360, height: 850 });
    assert.equal(
      await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
      'rgb(10, 24, 48)',
    );
    for (const id of ['ia', 'tubeclub', 'imperio', 'web']) {
      const clicar = async (el) => (url === '/' ? el.press('Enter') : el.tap());
      await clicar(page.locator('[data-estacao="' + id + '"]'));
      assert.ok(await page.locator('[data-sinopse="' + id + '"]').isVisible());
      const sample = page.locator('[data-amostra="' + id + '"]');
      const status = sample.locator('p');
      await clicar(sample.locator('button'));
      assert.equal(await status.innerText(), await status.getAttribute('data-efeito'));
      await clicar(sample.locator('button'));
      assert.equal(await status.innerText(), await status.getAttribute('data-pista'));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    assert.deepEqual(await page.evaluate(() => window.contextos), []);
    assert.deepEqual(motores, []);
    console.log(url, 'abertura e quatro trilhas sem WebGL');
  }
} finally {
  await browser.close();
}
