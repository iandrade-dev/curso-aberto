import { conferirTurma } from './turma.mjs';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const baseURL = process.env.ORIGIN || 'http://127.0.0.1:4321';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(baseURL).hostname), 'Use banco descartável local');
const aulas = JSON.parse(await readFile('src/data/curso-aulas.json'));
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const errors = [];
async function pagina() {
  const p = await browser.newPage({
    baseURL,
    hasTouch: true,
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  });
  p.setDefaultTimeout(7000);
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400 && ![401, 403, 409].includes(r.status())) console.error(r.status(), r.url());
  });
  return p;
}
const senha = randomUUID();
const aluno = 'teste_' + senha.slice(0, 8);
async function entrar(p, nome, cadastro) {
  await p.goto('/curso/conta/' + (cadastro ? '?cadastro=1' : ''));
  await p.fill('[name=username]', nome);
  await p.fill('[name=password]', senha);
  await p.press('[name=password]', 'Enter');
  await p.waitForSelector('[data-conta-trilha]');
}
const esperarSaldo = (p, n) =>
  p.waitForFunction(
    (valor) => document.querySelector('[data-conta-moedas]').textContent === String(valor),
    n,
  );
const p = await pagina();
try {
  await p.goto('/curso/aulas/tube-escala/');
  await p.waitForSelector('[data-leitura-entrar]');
  assert.ok(await p.isHidden('[data-entrega]'));
  await p.goto('/curso/aulas/ia-missao/');
  await p.waitForSelector('[data-terminal]');
  await p.evaluate(() => {
    localStorage.setItem(
      'chaminha-v3-done',
      JSON.stringify(['web-ambiente', 'ia-missao', 'piloto-retencao', 'web-ambiente', 'invalida']),
    );
    localStorage.setItem('curso-bonus', 'sim');
  });
  await entrar(p, aluno, true);
  await esperarSaldo(p, 0);
  console.log(
    'Cores',
    await p.evaluate(() => [
      getComputedStyle(document.body).backgroundColor,
      getComputedStyle(document.querySelector('[data-conta-continuar]')).backgroundColor,
    ]),
  );
  await p.tap('[data-conta-importar]');
  await esperarSaldo(p, 20);
  await p.waitForSelector('[data-conta-importar]', { state: 'hidden' });
  assert.equal(await p.innerText('[data-conta-aulas]'), '3');
  assert.equal(await p.innerText('[data-conta-trilha-texto]'), '2 de 77 aulas concluídas');
  const api = '/api/curso/v1';
  const carteira = await (await p.request.get(api + '/feira')).json();
  assert.equal(carteira.bonus, true);
  await p.goto('/curso/aulas/tube-prova/?modo=oficina');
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
    await p.tap('[data-prova-acao="' + a + '"]');
  }
  const salvo = p.waitForResponse(
    (r) => r.url().endsWith('/progress/tube-prova') && r.request().method() === 'PUT',
  );
  await p.tap('[data-prova-concluir]');
  assert.equal((await (await salvo).json()).coins, 30);
  await p.goto('/curso/conta/');
  await esperarSaldo(p, 30);
  const outra = await pagina();
  await entrar(outra, aluno, false);
  await esperarSaldo(outra, 30);
  await outra.goto('/curso/painel/');
  await outra.getByText(/Entre com uma conta de administrador/).waitFor();
  await p.click('[data-conta-sair]');
  await p.waitForSelector('[data-conta-form]');
  await entrar(p, aluno + '_b', true);
  await esperarSaldo(p, 0);
  assert.ok(await p.isHidden('[data-conta-importar]'));
  const trocou = await p.request.put(api + '/progress/web-ambiente', {
    headers: { origin: baseURL },
    data: { username: aluno },
  });
  assert.equal(trocou.status(), 409);
  for (const saldo of [10, 10]) {
    await p.goto('/curso/aulas/web-repositorio/');
    await conferirTurma(p, false, 2);
    assert.equal((await (await p.request.get(api + '/progress')).json()).coins, saldo);
  }
  for (const { id } of aulas) {
    await outra.goto('/curso/aulas/' + id + '/');
    await outra
      .locator(
        '[data-roteiro]:visible,[data-feira],[data-lab]:visible,[data-biblioteca]:visible,[data-prova-jogo]:visible,[data-relatorio-cliques]:visible,[data-entrega]:visible',
      )
      .first()
      .waitFor();
  }
  assert.deepEqual(errors, []);
  console.log('Contas, importação, troca, painel e retomada verificados em', aulas.length, 'aulas');
} catch (e) {
  for (const page of browser.contexts().flatMap((c) => c.pages()))
    console.error(page.url(), (await page.innerText('body')).slice(0, 500));
  console.error(errors);
  throw e;
} finally {
  await browser.close();
}
