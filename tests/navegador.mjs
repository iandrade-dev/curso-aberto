import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const aulas = JSON.parse(await readFile('src/data/curso-aulas.json', 'utf8'));
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const origin = process.env.ORIGIN || 'http://localhost:4321';
try {
  const page = await browser.newPage({
    baseURL: origin,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const erros = [];
  page.setDefaultTimeout(7000);
  page.on('pageerror', (e) => erros.push(page.url() + ' ' + e.message));
  page.on('request', (r) => {
    if (r.url().includes('/api/curso')) erros.push(r.url());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) erros.push(r.url());
  });
  for (const id of ['inicio', ...aulas.map((a) => a.id), 'ponte']) {
    const url = id === 'inicio' ? '/' : id === 'ponte' ? '/curso/ponte/' : '/curso/aulas/' + id + '/?modo=oficina';
    try {
      await page.goto(url);
      await page
        .locator(
          '[data-lista-curso],#ponte,[data-feira],[data-lab]:visible,[data-biblioteca]:visible,[data-prova-jogo]:visible,[data-relatorio-cliques]:visible,[data-entrega]:visible',
        )
        .first()
        .waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (id === 'ia-missao') {
        await page.tap('[data-terminal]');
        await page.tap('[data-acao=menu-0]');
        await page.tap('[data-acao=menu-1]');
        await page.tap('[data-acao=observar]');
        for (const a of [
          'preparar',
          'renomear',
          'livre',
          'enviar',
          'abrir-preview',
          'abrir-turno',
          'desafio',
          'versao-a',
          'abrir-destino',
          'versao-b',
          'abrir-destino',
        ]) {
          await page.tap('[data-acao="' + a + '"]');
        }
        await page.check('[name=entrega][value=b]');
        await page.fill("[name=mesa]", "2");
        await page.tap('[data-acao=confirmar]');
        await page.waitForFunction(() =>
          JSON.parse(localStorage.getItem('chaminha-v3-done') || '[]').includes('ia-missao'),
        );
      }
      if (id === 'tube-prova') {
        for (const a of [
          'abrir-pauta',
          'pauta-professora',
          'vao-15',
          'plano-aberto',
          'par-mais',
          'par-mais',
          'par-mais',
          'filmar-ponte',
          'ir-horas',
          'hora-simples',
          'ir-app',
          'app-a-menu',
          'app-a-horario',
          'app-b-horario',
          'filmar-app',
          'app-evidencia',
          'concluir',
        ]) {
          await page.tap('[data-prova-acao="' + a + '"]');
        }
        await page.tap('[data-prova-concluir]');
        await page.waitForFunction(() =>
          JSON.parse(localStorage.getItem('chaminha-v3-done') || '[]').includes('tube-prova'),
        );
      }
      if (id === 'tube-escala') {
        const testar = () => page.tap('[data-testar]');
        await testar();
        await testar();
        await page.fill('[data-entrega] input', 'A torre é de jornal.');
        assert.match(await page.innerText('.legenda'), /jornal/);
        await testar();
        assert.match(await page.innerText('.legenda'), /madeira/);
        await testar();
        assert.match(await page.innerText('.legenda'), /jornal/);
        await page.check('[data-entrega] input[value="0"]');
        await testar();
        assert.match(await page.innerText('[data-entrega] [role=status]'), /ajustar/);
        await page.check('[data-entrega] input[value="2"]');
        await testar();
        await page.getByText('Baixar legenda .srt').waitFor();
        const [download] = await Promise.all([page.waitForEvent('download'), testar()]);
        assert.match(
          await readFile(await download.path(), 'utf8'),
          /00:00:03,000 --> 00:00:05,000\r\nA torre é de jornal/,
        );
        await page.reload();
        assert.ok(
          await page.evaluate(() =>
            JSON.parse(localStorage.getItem('chaminha-v3-done')).includes('tube-escala'),
          ),
        );
      }
      if (id === 'inicio') assert.equal(await page.locator('[data-aula-id]').count(), aulas.length);
      if (process.env.CAPTURAS && ['inicio', 'tube-escala', 'tube-analytics'].includes(id))
        await page.screenshot({ path: process.env.CAPTURAS + '/' + id + '.png' });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
        erros.push(id + ' excede a tela');
    } catch (e) {
      erros.push(id + ' ' + e.message.slice(0, 90));
    }
  }
  console.log(aulas.length, 'aulas verificadas');
  assert.deepEqual(erros, []);
} finally {
  await browser.close();
}
