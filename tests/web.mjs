import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.ORIGIN || 'http://localhost:4321',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const erros = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.setDefaultTimeout(3500);
  const planos = {
    repositorio: ['conferir', 'seguir', 'seguir', 'seguir', '@19', 'seguir', 'seguir', 'seguir', 'seguir'],
    github: [
      'copia0',
      'copia1',
      'seguir',
      'depois',
      'seguir',
      'seguir',
      'carta',
      'seguir',
      'privado',
      'seguir',
      'seguir',
      'seguir',
      'abrir',
      'seguir',
    ],
    versoes: ['*editor', '*git', '*editor', 'resultado', 'concluir'],
    cartaz: [
      '*html=O avião de papel',
      '*css',
      '*js',
      'resultado',
      '@Noite de curtas',
      'estilo',
      'local',
      'concluir',
    ],
    ambiente: [
      'enviar',
      'trocar',
      'montar',
      'pc',
      'energia',
      'pc',
      'porta:3000',
      'pc',
      'ensaio',
      'previa:Rascunho',
      'previa:Projetor',
      'projetar',
    ],
    requisicao: ['*pedir', '*rota=/', '*pedir', 'resultado', 'parado', 'indice', 'concluir'],
    commit: ['*push', '*add', '*commit', '*push', 'resultado', 'html', 'commit', 'push', 'concluir'],
    historico: ['*hora=20', '*restaurar', 'resultado', 'nome', 'hora', 'concluir'],
    publicar: [
      '*raiz',
      '*public',
      '*deploy',
      '*celular',
      'resultado',
      'public',
      'deploy',
      'visitar',
      'concluir',
    ],
  };
  for (const [id, plano] of Object.entries(planos)) {
    console.log(id);
    await page.goto('/curso/aulas/web-' + id + '/');
    await page.locator('[data-biblioteca]:visible').waitFor();
    if (process.env.CAPTURAS)
      await page.screenshot({ path: process.env.CAPTURAS + '/web-' + id + '.png', fullPage: true });
    for (const a of plano) {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + ' ' + a);
      if (a.startsWith('porta:')) {
        assert.match(await page.innerText('[data-retorno]'), /Sem resposta/);
        await page.fill('[name=porta]', a.slice(6));
      } else if (a.startsWith('previa:')) {
        const nome = a.slice(7);
        const tela = page.locator('.cine-telas > div').filter({ hasText: nome });
        const porta = (await tela.innerText()).match(/porta (\d+)/)[1];
        await page.fill('[name=porta]', porta);
        await page
          .getByRole('button', { name: 'Abrir no ' + (await tela.locator('strong').innerText()) })
          .tap();
        if (nome === 'Rascunho') {
          assert.match(await page.innerText('[data-retorno]'), /18h/);
          assert.equal(await page.locator('[data-acao=projetar]').count(), 0);
        }
      } else if (a.startsWith('*')) {
        const [nome, v] = a.slice(1).split('=');
        const item = page.locator('[data-experimento=' + nome + ']');
        if (v) await item.fill(v);
        else await item.tap();
      } else if (a.startsWith('@')) await page.locator('[data-hora-edit],[data-titulo]').fill(a.slice(1));
      else if (a === 'privado') {
        await page.selectOption('[data-priv]', 'Private');
        await page.check('[data-readme]');
      } else await page.locator('[data-biblioteca] [data-acao="' + a + '"]').tap();
    }
    await page.waitForFunction(
      (id) => JSON.parse(localStorage.getItem('chaminha-v3-done') || '[]').includes('web-' + id),
      id,
    );
    assert.deepEqual(erros, []);
  }
} finally {
  await browser.close();
}
