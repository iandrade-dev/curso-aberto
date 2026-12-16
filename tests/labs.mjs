import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const roteiros = {
  'ia-reversao': [
    [2, 1],
    [1, 1],
  ],
  'ia-casos': [
    [4, 1],
    [7, 1],
  ],
  'ia-diff': [[1], [null, 1]],
  'ia-contexto': [
    [1, 1, 1],
    [null, 1, 1, 1],
  ],
  'imperio-formato': [
    [30, 90],
    [95, 35],
  ],
  'imperio-sincronia': [[4], [-4]],
  'imperio-luz': [[6], [-6]],
  'imperio-decupagem': [
    [1, 2, 3],
    [2, 3, 1],
  ],
  'tube-retencao': [
    [1, 33],
    [2, 34],
  ],
  'tube-mixagem': [[-18], [-24]],
  'tube-miniatura': [[48], [64]],
  'tube-referencia': [
    [1, 30],
    [1, 24],
  ],
  'tube-nicho': [
    [10, 1, 1],
    [15, 1, 2],
  ],
  'tube-auditoria': [
    [1, 1, 3],
    [0, 0, 2],
  ],
  'tube-apuracao': [
    [1, 3],
    [0, 5, 15],
  ],
  'tube-embalagem': [
    [1, 1, 1],
    [0, 0, 2],
  ],
  'tube-roteiro': [[0], [80]],
  'tube-montagem': [
    [4, 5],
    [7, 8],
  ],
  'tube-voz': [[8], [4]],
  'tube-publicacao': [
    [1, 2],
    [0, 2],
  ],
  'tube-escala-conta': [
    [20, 1, 50],
    [20, 1, 30],
  ],
  'tube-direitos': [
    [1, 1, 1],
    [0, 1],
  ],
  'tube-publicar-ou-nao': [
    [1, 1],
    [0, 2, 1],
  ],
  'tube-projeto': [[75], [75, 1]],
  'ia-ambiente': [
    [1, 11],
    [1, 12],
  ],
  'ia-memoria': [
    [1, 1, 1],
    [1, 1, 1],
  ],
  'ia-instrumentos': [
    [1, 14],
    [0, 3],
  ],
  'ia-metricas': [
    [1, 1.1],
    [1, -0.3],
  ],
  'ia-guardrails': [
    [12, 1],
    [8, 3],
  ],
  'ia-entrega': [
    [1, 1, 11],
    [2, 1, 12],
  ],
  'imperio-da-referencia-a-pauta': [[1], [1, 110]],
  'imperio-direcao-de-cena': [[45], [122]],
  'imperio-edicao-em-camadas': [[18], [53]],
  'imperio-pronto-para-publicar': [
    [2, 2],
    [1, 1],
  ],
  'imperio-audiencia-sem-planilha-fantasia': [
    [40, 50],
    [65, 50],
  ],
  'imperio-piloto-uma-prova': [[1], [1, 1, 24]],
};
const page = await browser.newPage({
  baseURL: process.env.ORIGIN || 'http://localhost:4321',
  hasTouch: true,
  reducedMotion: 'reduce',
});
page.setDefaultTimeout(5000);
const erros = [];
page.on('pageerror', (e) => erros.push(e.message));
try {
  for (const [id, planos] of Object.entries(roteiros)) {
    if (process.argv[2] && !id.startsWith(process.argv[2])) continue;
    console.log(id);
    await page.setViewportSize({ width: 320, height: 820 });
    await page.goto('/curso/aulas/' + id + '/?modo=oficina');
    const lab = page.locator('[data-lab]');
    await lab.locator('section').waitFor();
    assert.equal(
      await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
      'rgb(10, 24, 48)',
    );
    for (const [rodada, valores] of planos.entries()) {
      if (id === 'tube-voz' || id === 'tube-mixagem') {
        await lab.getByText('Ouvir a montagem', { exact: false }).tap();
        await lab.getByText('Parar áudio').waitFor();
      }
      const ok = lab.locator('[data-ok]');
      assert.ok(await ok.isHidden());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.env.CAPTURAS && !rodada)
        await page.screenshot({ path: process.env.CAPTURAS + '/' + id + '.png', fullPage: true });
      for (const [i, n] of valores.entries()) {
        if (n === null) continue;
        const item = lab.locator('.comandos>div').nth(i);
        if (await item.locator('a').count()) {
          await item.locator('a').first().focus();
          if (n) await page.keyboard.press('Tab');
          await page.keyboard.press('Enter');
        } else if (await item.locator('button').count()) await item.locator('button').nth(n).tap();
        else {
          const input = item.locator('input');
          const tipo = await input.getAttribute('type');
          if (tipo === 'checkbox') await input.tap();
          else if (tipo === 'range') {
            await input.focus();
            await input.press('Home');
            const min = Number(await input.getAttribute('min'));
            const max = Number(await input.getAttribute('max'));
            if (n === max) await input.press('End');
            else if (n - min <= 12) for (let j = min; j < n; j++) await input.press('ArrowRight');
            else await input.fill(String(n));
          } else await input.fill(String(n));
        }
      }
      assert.ok(await ok.isVisible(), await lab.locator('.pista').innerText());
      const comparar = lab.locator('[data-comparar]');
      await comparar.tap();
      assert.ok(await ok.isHidden());
      await comparar.tap();
      assert.ok(await ok.isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await ok.press('Enter');
      if (!rodada) await page.setViewportSize({ width: 1280, height: 850 });
    }
    await lab.locator('.proxima').waitFor();
    assert.ok(
      await page.evaluate((id) => JSON.parse(localStorage.getItem('chaminha-v3-done')).includes(id), id),
    );
  }
  assert.deepEqual(erros, []);
} finally {
  await browser.close();
}
