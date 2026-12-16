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
    integracao: async () => {
      await acao('Reservar pelo celular');
      await acao('Consultar a API');
      await acao('Sincronizar placa');
      await acao('Reservar pelo celular');
    },
    transacao: async () => {
      await acao('BEGIN e descontar');
      await acao('ROLLBACK');
      await acao('BEGIN e descontar');
      await acao('COMMIT');
    },
    sql: async () => {
      await acao('Alternar COUNT e SUM');
      await acao('Alternar sessão 7');
      await acao('Alternar só confirmadas');
    },
    modelo: async () => {
      await acao('Consultar sessões');
      await digitar('28');
      await acao('Executar');
      await acao('Consultar sessões');
      await digitar('54');
      await acao('Executar');
    },
    metodos: async () => {
      await acao('GET /vagas');
      await acao('POST /reservas');
      await acao('GET /vagas');
    },
    vercel: async () => {
      await acao('Conectar GitHub de Nina');
      await acao('Importar cinema-na-praca');
      await digitar('public');
      await acao('Conferir prévia');
    },
    conflito: async () => {
      await digitar('Salão 20h');
      await acao('Executar');
      await digitar('Jardim 18h');
      await acao('Executar');
    },
    ramo: async () => {
      await acao('Criar e abrir ensaio');
      await acao('Registrar domingo');
      await acao('Abrir main');
    },
    next: async () => {
      await acao('Visitar /horarios');
      await digitar('app/salas/azul/page.js');
      await acao('Executar');
    },
    pacotes: async () => {
      await acao('npm ci');
      await acao('Restaurar trava aprovada');
      await acao('npm ci');
      await acao('npm run dev');
    },
    protocolo: async () => {
      await acao('Executar');
      await digitar('http://localhost:3000/sala');
      await acao('Executar');
      await digitar('http://localhost:4100/mapa');
      await acao('Executar');
    },
    node: async () => {
      await acao('Executar');
      await digitar('node meia.mjs');
      await acao('Executar');
    },
    terminal: async () => {
      await acao('ls');
      await acao('cd fotos');
      await acao('cd ..');
      await acao('ls');
      await acao('cd cinema-na-praca');
      await acao('ls');
    },
    html: async () => {
      await q('textarea').fill('<h1>O avião de papel</h1>\n<p>Sábado · 19h</p>');
    },
    css: async () => {
      await acao('Inverter a ordem');
      await acao('h1 { color: #ffbf72; }');
    },
    eventos: async () => {
      await acao('Onde assistir?');
      await acao('Escutar click');
      await acao('Onde assistir?');
      await acao('Onde assistir?');
    },

    agenda: async () => {
      await acao('Buscar agenda.json');
      await digitar(0);
      assert.ok(await fim.isHidden());
      await digitar(1);
    },
    preferencia: async () => {
      await acao('Reabrir painel');
      await acao('Escolher 18h');
      await acao('Guardar neste navegador');
      await acao('Reabrir painel');
    },
    testes: async () => {
      await acao('Rodar testes');
      await digitar(1);
      await acao('Rodar testes');
      await acao('Corrigir a regra para <=');
      await acao('Rodar testes');
    },
    api: async () => {
      await acao('Rui · 1 vaga');
      await acao('Lia · 1 vaga');
      assert.match(await q('.duas-telas').innerText(), /Lia · 409/);
      const [download] = await Promise.all([pagina.waitForEvent('download'), q('[download]').click()]);
      assert.equal(
        await readFile(await download.path(), 'utf8'),
        await readFile('public/curso/kit/bilheteria.mjs', 'utf8'),
      );
    },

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
    await pagina.goto('/curso/aulas/' + id + '/?modo=oficina');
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
