import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ baseURL: process.env.ORIGIN || 'http://localhost:4321', hasTouch: true });
  const motores = [];
  page.on('request', request => {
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
    const poster = page.locator('[data-abertura-poster]');
    for (const trilha of ['estudio', 'ia', 'web', 'tubeclub', 'imperio']) {
      if (trilha !== 'estudio') {
        const botao = page.locator('[data-abertura-escolha="' + trilha + '"]');
        if (url === '/') await botao.press('Enter');
        else await page.locator('[data-abertura-alvo="' + trilha + '"]').tap();
        assert.equal(await botao.getAttribute('aria-pressed'), 'true');
        assert.ok(await page.locator('#abertura-' + trilha).isVisible());
      }
      assert.equal(await poster.getAttribute('src'), '/curso/abertura/' + trilha + '.png');
      await poster.evaluate(img => img.decode());
      assert.ok(await poster.isVisible());
    }
    assert.deepEqual(await page.evaluate(() => window.contextos), []);
    assert.deepEqual(motores, []);
    console.log(url, 'abertura e quatro trilhas sem WebGL');
  }
} finally {
  await browser.close();
}
