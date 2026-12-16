// Rode com Playwright quando mudar a arte. O Pixelcore só é necessário para gerar os quadros.
import { estacoesAbertura } from '../src/curso/abertura-cena.mjs';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 480, height: 270 }, reducedMotion: 'reduce' });
  await page.route('http://estudio.test/**', (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<body style="margin:0"><canvas width="480" height="270"></canvas></body>' });
    const arquivo = path.startsWith('/curso/') ? 'public' + path : 'src/curso' + path;
    return route.fulfill({ path: arquivo, contentType: 'text/javascript' });
  });
  await page.goto('http://estudio.test/');
  await page.evaluate(async () => {
    const { criarPalco } = await import('/prova-palco.mjs');
    const { quadroAbertura } = await import('/abertura-cena.mjs');
    window.palco = criarPalco(document.body, null, {
      canvas: document.querySelector('canvas'),
      reserva: document.createElement('canvas'),
      desenho(destino, trilha) {
        const { commands, lights } = quadroAbertura(trilha);
        for (const [metodo, ...args] of commands) destino[metodo](...args);
        for (const luz of lights) destino.light(...luz);
      },
    });
  });
  await page.waitForSelector('body[data-motor="pixelcore"]', { timeout: 10000 });
  for (const { id } of estacoesAbertura) {
    await page.evaluate((trilha) => window.palco.desenhar(trilha), id);
    await page.screenshot({ path: 'public/curso/abertura/' + id + '.png' });
  }
} finally {
  await browser.close();
}
