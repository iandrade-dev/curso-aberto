import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    viewport: { width: 390, height: 840 },
    hasTouch: true,
  });
  page.setDefaultTimeout(5000);
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  const alvo = page.locator('[data-lab] .vista');
  const ok = page.locator('[data-lab] [data-ok]');
  const input = page.locator('[data-lab] input');
  async function abrir(id) {
    await page.goto('/curso/aulas/' + id + '/?modo=oficina');
    await alvo.waitFor();
    await alvo.scrollIntoViewIfNeeded();
    return alvo.boundingBox();
  }
  async function toque(x, y) {
    const b = await alvo.boundingBox();
    await page.touchscreen.tap(b.x + b.width * x, b.y + b.height * y);
  }
  const p = await abrir('imperio-edicao-em-camadas');
  await page.mouse.move(p.x + p.width * 0.5, p.y + p.height * 0.55);
  await page.mouse.down();
  await page.mouse.move(p.x + p.width * 0.5, p.y + p.height * 0.16, { steps: 9 });
  await page.mouse.up();
  await ok.waitFor();
  await ok.tap();
  await toque(0.5, 0.78);
  await ok.waitFor();
  await abrir('imperio-direcao-de-cena');
  await toque(0.24, 0.58);
  await ok.waitFor();
  await abrir('imperio-da-referencia-a-pauta');
  await toque(0.5, 0.18);
  await ok.waitFor();
  await abrir('tube-apuracao');
  for (let i = 0; i < 3; i++) await toque(0.5, 0.42);
  assert.equal(await input.first().inputValue(), '3');
  await abrir('tube-embalagem');
  await toque(0.25, 0.5);
  await toque(0.75, 0.5);
  await page.getByRole('button', { name: 'Qual dobra aguenta?' }).tap();
  await ok.waitFor();
  await abrir('tube-montagem');
  await toque(0.41, 0.3);
  await toque(0.5, 0.7);
  await ok.waitFor();
  await abrir('tube-voz');
  await toque(0.5125, 0.65);
  await ok.waitFor();
  await abrir('tube-roteiro');
  await toque(0.5, 0.94);
  await ok.waitFor();
  assert.deepEqual(erros, []);
  console.log('Gestos e recuperação conferidos');
} finally {
  await browser.close();
}
