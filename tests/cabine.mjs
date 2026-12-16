import assert from 'node:assert/strict';
export async function conferirCabine(p, teclado = false) {
  const q = (s) => p.locator('.cabine ' + s);
  const usar = async (nome) => {
    const b = p.getByRole('button', { name: nome, exact: typeof nome === 'string' });
    if (teclado) await b.press('Enter');
    else await b.tap();
  };
  const captura = async (passo) => {
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), passo);
    if (process.env.CAPTURAS)
      await p.screenshot({
        path: process.env.CAPTURAS + '/cabine-' + p.viewportSize().width + '-' + passo + '.png',
        fullPage: true,
      });
  };
  await q('.demonstracao').waitFor();
  await p.evaluate(() => document.fonts.ready);
  assert.equal(await q('input').count(), 0);
  assert.equal(await q('.bancada button').count(), 1);
  assert.doesNotMatch(await q('.abertura-caso').innerText(), /desafio/i);
  assert.match(await q('.letreiro').textContent(), /Cine Praça18h/);
  assert.ok(
    await q('.letreiro strong').evaluate(
      (el) =>
        getComputedStyle(el).fontSize.replace('px', '') >= 16 &&
        el.scrollWidth <= el.parentElement.clientWidth,
    ),
  );
  await captura('abertura');
  await usar('Mudar a sessão para 19h');
  assert.match(await q('.letreiro').innerText(), /19h/);
  assert.match(await q('.feedback').innerText(), /versão/);
  await usar('Registrar a mudança no Git');
  assert.match(await q('.feedback').innerText(), /commit/);
  await captura('historico');
  await usar(/16h10/);
  assert.match(await q('.letreiro').innerText(), /18h/);
  await usar(/16h40/);
  await usar('Celular');
  assert.match(await q('.feedback').innerText(), /foto/);
  await usar('GitHub');
  assert.equal(await q('.endereco-exemplo').innerText(), 'github.com/nina');
  await usar('Acrescentar /cine-praca');
  assert.equal(await q('.endereco-exemplo').innerText(), 'github.com/nina/cine-praca');
  await captura('link');
  await usar(/Começar o desafio final/);
  await captura('bancada');
  assert.equal(await q('input').count(), 0);
  await usar('Celular');
  assert.match(await q('.resultado').innerText(), /cartaz.jpg/);
  await usar('Pendrive');
  assert.match(await q('.resultado').innerText(), /copia.zip/);
  await usar('GitHub');
  await usar(/16h40/);
  assert.match(await q('.quadro-cartaz .letreiro').innerText(), /20h/);
  assert.ok(await q('.avancar').isHidden());
  await usar(/← Cabine/);
  await usar('GitHub');
  await usar(/16h10/);
  assert.match(await q('.quadro-cartaz .letreiro').innerText(), /17h/);
  await usar('github.com/bia');
  assert.match(await q('.feedback').innerText(), /perfil/);
  assert.ok(await q('.avancar').isHidden());
  await usar('github.com/bia/cine-jardim');
  await captura('desafio');
  await usar(/Enviar para Bia/);
  await q('.fecho').waitFor();
}
