import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const turma = JSON.parse(await readFile('src/data/curso-aulas.json'));
const planos = {
  'tube-prova': [
    [0, 3, 0, null],
    [1, 0, 0, null],
  ],
  'tube-nicho': [
    [2, 15, '2'],
    [1, 10, '1'],
  ],
  'tube-auditoria': [
    [true, '40', '5'],
    [true, '75', '8'],
  ],
  'tube-apuracao': [
    [15, 3, 1],
    [20, 4, 1],
  ],
  'tube-embalagem': [
    [1, 2, 1],
    [2, 1, 2],
  ],
  'tube-roteiro': [[[0, 1, 2, 4]], [[2, 3, 0, 4]]],
  'tube-montagem': [
    [2, 10],
    [6, 14],
  ],
  'tube-voz': [[8], [4]],
  'tube-publicacao': [
    [2, null, true],
    [1, true, true],
  ],
  'tube-analytics': [
    [1, '4', '5,2'],
    [1, '10', '5.2'],
  ],
  'tube-escala': [
    ['Dobre o papel', 2, 5],
    ['Fold the paper', 5, 8],
  ],
  'tube-escala-conta': [
    [3, '0'],
    [4, '2'],
  ],
  'tube-direitos': [
    [1, 'E12', null],
    [2, 'C31', true],
  ],
  'tube-publicar-ou-nao': [
    [true, null, true],
    [null, true, true],
  ],
  'tube-projeto': [[[1, 2, 3]], [[2, 0, 1]]],
  'imperio-da-referencia-a-pauta': [
    [1, 2, '5'],
    [1, 2, '4'],
  ],
  'imperio-direcao-de-cena': [
    [45, 28],
    [110, 42],
  ],
  'imperio-edicao-em-camadas': [[null, true, true], [true]],
  'imperio-pronto-para-publicar': [
    ['1920', 80, true],
    ['720', 84, true],
  ],
  'imperio-audiencia-sem-planilha-fantasia': [
    [5, '35'],
    [10, '40'],
  ],
  'imperio-piloto-uma-prova': [[[1, 3, 0]], [[2, 1, 0]]],
  'ia-ambiente': [
    [true, '3000', 1],
    [true, '5173', 2],
  ],
  'ia-memoria': [
    [true, null, true],
    [null, true, true],
  ],
  'ia-instrumentos': [[[3, 0, 2]], [[1, 2, 0]]],
  'ia-metricas': [
    [1, '2900'],
    [2, '500'],
  ],
  'ia-guardrails': [
    [4, true, true],
    [2, true, true],
  ],
  'ia-entrega': [
    [2, true, '2'],
    [1, true, '7'],
  ],
  'web-repositorio': [
    [1, 1, 'github.com/nina/cine-praca'],
    [1, 0, 'github.com/bia/cine-jardim'],
  ],
  'web-github': [
    ['cine-praca', 1, true],
    ['mostra-curtas', 2, true],
  ],
  'web-versoes': [
    [1, null, 'node -v'],
    [0, 2, 'git log'],
  ],
  'web-terminal': [[[3, 4, 2]], [[3, 5, 1]]],
  'web-html': [
    [1, '<h1>Cinema na Praça</h1>'],
    [1, '<h2>Horários</h2>'],
  ],
  'web-css': [
    [1, 2, 1],
    [0, 1, 1],
  ],
  'web-eventos': [
    [1, 1, 2],
    [2, 2, 1],
  ],
  'web-cartaz': [
    ['Sábado', null, 'agenda.js', true],
    ['Domingo', 'assets/tema.css', 'assets/agenda.js', true],
  ],
  'web-ambiente': [
    [1, 1, 'http://localhost:3000/'],
    [2, 2, 'https://cine-3000.app.github.dev'],
  ],
  'web-requisicao': [
    ['/agenda', 0, true],
    [null, 1, true],
  ],
  'web-commit': [[[2, 5, 3, 4]], [[1, 3, 4]]],
  'web-historico': [
    [3, '19', 1],
    [2, '20', 2],
  ],
  'web-publicar': [
    ['site', 0, 1, true],
    ['public', 1, 1, true],
  ],
  'web-destino': [['/sala#acesso'], ['/agenda?mes=maio']],
  'web-bilhete': [
    [1, 300],
    [0, 212],
  ],
  'web-fileiras': [
    [1, 12],
    [1, 10],
  ],
  'web-teclado': [
    [1, [0, 0, 2]],
    [2, [0, 0, 1]],
  ],
  'web-numeros': [
    [1, 1, null],
    [1, 1, '4'],
  ],
  'web-lotacao': [
    [3, 1, '4'],
    [5, 1, '6'],
  ],
  'web-sessoes': [
    [2, 16],
    [3, 19],
  ],
  'web-formulario': [
    [true, '1', '3', '1'],
    [true, '2', '6', '2'],
  ],
  'web-agenda': [
    [1, 'agenda.sessoes[0].hora'],
    [1, 'agenda.dados.sessoes[1].titulo'],
  ],
  'web-preferencia': [
    [2, 1, 'horario'],
    [2, 0, 'sala'],
  ],
  'web-testes': [
    [4, 1, true],
    [7, 2, true],
  ],
  'web-api': [[[0, 1, 3]], [[1, 0, 2]]],
};
const browser = await chromium.launch();
const p = await browser.newPage({
  baseURL: process.env.ORIGIN || 'http://localhost:4321',
  hasTouch: true,
  reducedMotion: 'reduce',
  acceptDownloads: true,
});
p.setDefaultTimeout(5500);
const erros = [];
p.on('pageerror', (e) => erros.push(e.message));
try {
  for (const { id, sources } of turma.filter((x) => x.roteirizada && x.id !== 'ia-missao')) {
    if (process.argv[2] && !id.startsWith(process.argv[2])) continue;
    console.log(id);
    await p.setViewportSize({ width: 320, height: 844 });
    await p.goto('/curso/aulas/' + id + '/');
    const q = (s) => p.locator('.roteiro ' + s);
    await q('.trabalho').waitFor();
    assert.ok(sources.length >= 1);
    assert.equal(await q('.guia').last().locator('a').count(), sources.length);
    assert.ok(planos[id], id);
    for (const [r, plano] of planos[id].entries()) {
      const avancar = q('.avancar');
      assert.ok(await avancar.isHidden(), id);
      if (process.env.CAPTURAS)
        await p.screenshot({ path: process.env.CAPTURAS + '/' + id + '-' + r + '.png', fullPage: true });
      if (id === 'web-repositorio') {
        const projetor = q('.mesa-pixel canvas');
        const rect = await projetor.boundingBox();
        assert.ok(rect && rect.height > 120);
        const imagem = () => projetor.evaluate((c) => c.toDataURL());
        const inicio = await imagem();
        await p.touchscreen.tap(rect.x + rect.width / 6, rect.y + rect.height * 0.64);
        assert.match(await q('.resultado').innerText(), /cartaz.jpg/);
        assert.notEqual(await imagem(), inicio);
        await q('.mesa-pixel button').nth(2).press('Enter');
        assert.match(await q('.resultado').innerText(), /copia.zip/);
        await q('.mesa-pixel button').nth(1).press('Enter');
        await q('.formas button').nth(r).press('Enter');
        assert.match(await q('.resultado').innerText(), r ? /20h/ : /18h/);
        await q('.formas input').fill(plano[2]);
        assert.ok(await avancar.isHidden());
        assert.ok(await q('.mesa-pixel').isHidden());
        await q('.pc-topo button').press('Enter');
        assert.ok(await projetor.isVisible());
      }
      const antes = await q('.resultado').innerText();
      for (const [i, v] of plano.entries()) {
        if (v === null) continue;
        const item = q('.controle').nth(i);
        if (await item.locator('button').count()) {
          for (const ix of Array.isArray(v) ? v : [v]) {
            const b = item.locator('button').nth(ix);
            if (!r) await b.tap();
            else await b.press('Enter');
          }
        } else if (v === true) await item.locator('input').check();
        else await item.locator('input').fill(String(v));
      }
      assert.ok(await avancar.isVisible(), id + ' ' + (await q('.feedback').innerText()));
      assert.notEqual(await q('.resultado').innerText(), antes);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + ' largura');
      await avancar.press('Enter');
      if (!r) {
        await p.setViewportSize({ width: 1280, height: 860 });
        if (id === 'web-commit') {
          await p.reload();
          await q('.trabalho').waitFor();
        }
      }
    }
    await q('.fecho').waitFor();
    assert.ok(
      await p.evaluate((id) => JSON.parse(localStorage.getItem('chaminha-v3-done')).includes(id), id),
    );
  }
  assert.deepEqual(erros, []);
} finally {
  await browser.close();
}
