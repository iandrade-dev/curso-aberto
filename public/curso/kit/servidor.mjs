// Execute "node servidor.mjs" na pasta cinema.
// O servidor local entrega apenas os arquivos da lista abaixo.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const servidor = createServer(async (pedido, resposta) => {
  const caminho = pedido.url.split('?')[0];
  const arquivos = new Map([
    ['/index.html', 'text/html'],
    ['/agenda.json', 'application/json'],
    ['/tema.css', 'text/css'],
    ['/agenda.js', 'text/javascript'],
  ]);
  const arquivo = caminho === '/' ? '/index.html' : caminho;
  if (arquivos.has(arquivo)) {
    try {
      const cartaz = await readFile(new URL('./public' + arquivo, import.meta.url));
      resposta.writeHead(200, {
        'Content-Type': arquivos.get(arquivo) + '; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      resposta.end(cartaz);
      return;
    } catch {
      console.log('Confira se public/index.html está ao lado de servidor.mjs na pasta do projeto.');
    }
  }
  resposta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  resposta.end('404 · Página não encontrada. Volte para http://localhost:3000/');
});
servidor.on('error', (erro) =>
  console.error(
    erro.code === 'EADDRINUSE'
      ? 'A porta 3000 está ocupada. Encerre a outra execução com Ctrl+C e tente de novo.'
      : erro.message,
  ),
);
servidor.listen(3000, 'localhost', () => console.log('Abra http://localhost:3000/ · Ctrl+C para parar.'));
