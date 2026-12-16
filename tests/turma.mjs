import assert from 'node:assert/strict';
export async function conferirTurma(p, teclado = false, tema = teclado ? 1 : 0) {
  const turma = p.locator('.turma');
  await turma.locator('.guia-nina').waitFor();
  await p.evaluate(() => document.fonts.ready);
  const usar = async (nome) => {
    const b = turma.getByRole('button', { name: nome, exact: typeof nome === 'string' });
    if (!/Animar|Concluir|Pausar/.test(String(nome)))
      assert.ok(await b.evaluate((e) => !!e.closest('.palco-turma')), String(nome));
    if (teclado) await b.press('Enter');
    else await b.tap();
  };
  const captura = async (passo) => {
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), passo);
    if (process.env.CAPTURAS)
      await p.screenshot({
        path: process.env.CAPTURAS + '/turma-' + p.viewportSize().width + '-' + passo + '.png',
        fullPage: true,
      });
  };
  const conversa = () => turma.locator('.mensagens').innerText();
  const colega = ['Lia', 'Rui', 'Jo'][tema],
    outro = ['Jo', 'Lia', 'Rui'][tema];
  const pergunta = [/Qual ilustração/, /Como se faz/, /Qual é a data/];
  const cena = turma.locator('.palco-turma');
  assert.equal(await turma.locator('input,textarea').count(), 0);
  assert.equal(await cena.getByRole('button').count(), 1);
  assert.doesNotMatch(await turma.innerText(), /desafio|commit|GitHub|repositório/i);
  assert.match(await turma.innerText(), /Sou a Nina/);
  await captura('inicio');
  await usar(/Animar cena|Pausar cena/);
  await usar(/Animar cena|Pausar cena/);
  if (teclado) await usar('Fotografar');
  else {
    await cena.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await cena.boundingBox();
    await p.touchscreen.tap(x + width * 0.5, y + height * 0.74);
  }
  await cena.locator('.foto-revelada').waitFor();
  assert.match(await conversa(), /fotos das ruas/);
  await captura('foto');
  await usar('Ler recado');
  await usar('fachadas antigas');
  assert.match(await conversa(), /Qual prédio/);
  await usar('Meu caderno');
  await usar(['Desenho', 'Receita', 'Música'][(tema + 1) % 3]);
  await usar(['Desenho', 'Receita', 'Música'][tema]);
  await captura('rascunho');
  await usar('Enviar');
  await usar('Ler apresentação de ' + outro);
  await usar('Responder a ' + outro);
  assert.match(await conversa(), /outra janela/);
  await usar('Ler apresentação de ' + colega);
  assert.ok(
    await cena
      .locator('.janela[aria-pressed=true]')
      .evaluate(
        (b) =>
          getComputedStyle(b).backgroundColor === 'rgba(0, 0, 0, 0)' &&
          parseFloat(getComputedStyle(b.firstChild).fontSize) >= 15,
      ),
  );
  assert.match(await cena.locator('.balao').innerText(), [/ilustrações/, /pratos/, /datas/][tema]);
  await captura('mural');
  await usar('Responder a ' + colega);
  await captura('trecho');
  await usar(/Desenho no|Aprendi a|Toco numa/);
  assert.match(await conversa(), /conteúdo/);
  await usar(/minhas ilustrações|passo a passo|datas das nossas/);
  assert.match(await cena.innerText(), pergunta[tema]);
  await captura('resposta');
  await usar('Enviar resposta');
  await usar('Abrir resposta de ' + colega);
  await usar(/Concluir aula/);
  await turma.locator('.fecho').waitFor();
  await captura('fim');
}
