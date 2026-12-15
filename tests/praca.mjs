import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  const pagina = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    hasTouch: true,
    reducedMotion: process.env.PAUSA ? 'reduce' : 'no-preference',
  });
  pagina.setDefaultTimeout(4000);
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  const q = (s) => pagina.locator('.noite ' + s);
  const acao = async (t) => pagina.getByRole('button', { name: t, exact: true }).tap();
  const digitar = async (v, i = 0) => q('.operar input').nth(i).fill(String(v));
  const fim = q('[data-fim]');
  const planos = {
    numeros: async () => {
      await acao('Ver os tipos dos valores');
      await acao('Converter “2” com Number');
      await digitar(54);
      assert.ok(await fim.isHidden());
      await digitar(9);
    },
    lotacao: async () => {
      await acao('Testar pedido de Lia');
      await q('select').selectOption('===');
      await acao('Rodar os três pedidos');
      assert.ok(await fim.isHidden());
      await q('select').selectOption('<=');
      await acao('Rodar os três pedidos');
    },
    sessoes: async () => {
      await digitar(3);
      await q('input[type=checkbox]').check();
      await digitar(2);
    },
    formulario: async () => {
      await acao('Conferir pedido');
      await digitar(3);
      await acao('Conferir pedido');
      await q('form input').fill('3');
      await acao('Conferir pedido');
    },

    destino: async () => {
      await acao('Abrir o convite');
      await digitar('salao');
      await acao('Testar link');
      assert.ok(await fim.isHidden());
      await digitar('#salao');
      await acao('Testar link');
      await digitar('#rampa');
      await acao('Testar link');
    },
    bilhete: async () => {
      await acao('Usar border-box');
      await acao('Imprimir teste');
      await digitar(172);
    },
    fileiras: async () => {
      await digitar(146);
      await acao('Permitir nova linha · wrap');
      await digitar(245);
    },
    teclado: async () => {
      await acao('Início');
      await q('.ordem button').first().focus();
      await pagina.keyboard.press('Tab');
      await acao('Trocar span por button');
      await pagina.keyboard.press('Tab');
      await pagina.keyboard.press('Enter');
    },
  };
  const ids = JSON.parse(await readFile('src/data/curso-aulas.json', 'utf8')).filter(
    (a) => a.formato === 'praca',
  );
  assert.equal(ids.length, Object.keys(planos).length);
  for (const { id } of ids) {
    console.log(id);
    await pagina.setViewportSize({ width: +process.env.LARGURA || 320, height: 850 });
    await pagina.goto('/curso/aulas/' + id + '/');
    await q('h2').waitFor();
    const largura = () => pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    assert.ok(await largura());
    assert.ok(await fim.isHidden());
    if (process.env.CAPTURAS)
      await pagina.screenshot({ path: process.env.CAPTURAS + '/' + id + '.png', fullPage: true });
    await planos[id.slice(4)]();
    await fim.waitFor();
    assert.ok(await largura());
    await fim.press('Enter');
    await q('.bib-proxima').waitFor();
    assert.ok(
      await pagina.evaluate((id) => JSON.parse(localStorage.getItem('chaminha-v3-done')).includes(id), id),
    );
    await acao('Recomeçar');
    assert.ok(await fim.isHidden());
    assert.deepEqual(erros, []);
  }
} finally {
  await browser.close();
}
