import assert from 'node:assert/strict';
export async function conferirTurma(p, teclado = false, tema = teclado ? 1 : 0) {
  const turma = p.locator('.turma');
  await turma.locator('.guia-nina').waitFor();
  await p.evaluate(() => document.fonts.ready);
  const usar = async (nome) => {
    const b = turma.getByRole('button', { name: nome, exact: typeof nome === 'string' });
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
  const pergunta = [/Qual desenho/, /Qual prato/, /Quando vai ser/];
  const metas = [/Quero mostrar/, /Quero guardar/, /Quero divulgar/];
  assert.equal(await turma.locator('input,textarea').count(), 0);
  assert.equal(await turma.getByRole('button').count(), 1);
  assert.doesNotMatch(await turma.innerText(), /desafio|commit|GitHub|repositório/i);
  assert.match(await conversa(), /Sou a Nina/);
  assert.ok(
    await turma
      .locator('.lugares span')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 15 && el.scrollWidth <= el.clientWidth),
  );
  await captura('inicio');
  await usar(/Ver o que a Nina/);
  assert.match(await conversa(), /fotos das ruas/);
  await usar(/Ver como/);
  assert.match(await conversa(), /Qual prédio/);
  await captura('exemplo');
  await usar(/Montar minha/);
  await usar(/começando do zero/);
  await usar(metas[tema]);
  assert.match(await conversa(), /criar um site/);
  await captura('rascunho');
  await usar('Abrir o mural da turma');
  await usar('Ler apresentação de ' + outro);
  await usar('Responder a ' + outro);
  assert.match(await conversa(), /Leia outra/);
  await usar('Ler apresentação de ' + colega);
  await captura('mural');
  await usar('Responder a ' + colega);
  await usar(pergunta[(tema + 1) % 3]);
  assert.match(await conversa(), /muda o assunto/);
  await usar(pergunta[tema]);
  await captura('resposta');
  assert.match(await conversa(), new RegExp('Oi, ' + colega + '!'));
  await usar(/Concluir aula/);
  await turma.locator('.fecho').waitFor();
  await captura('fim');
}
