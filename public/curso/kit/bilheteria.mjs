// Cinema na Praça · Node.js 24 · exemplo local sem banco de dados.
// node bilheteria.mjs         abre o servidor
// node bilheteria.mjs --teste testa duas reservas simultâneas
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { once } from 'node:events';

let vagas = 1;
const pagina = `<!doctype html>
<html lang="pt-BR"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bilheteria da praça</title>
<style>body{font:20px system-ui;color:#eaf1fb;background:#0a1830;max-width:32rem;margin:12vh auto;padding:1rem}
button{padding:.85rem;font:inherit;color:#0a1830;background:#6cb8ff;border:0;border-radius:.5rem}</style>
<h1>Cinema na Praça · 20h</h1>
<p>Exercício local. Abra duas abas antes de reservar.</p>
<button disabled>Reservar uma cadeira</button>
<p role="status">Consultando…</p>
<script>
const botao = document.querySelector("button");
async function atualizar(reservar) {
  botao.disabled = true;
  try {
    const r = await fetch(reservar ? "/reservas" : "/vagas", { method: reservar ? "POST" : "GET" });
    const dados = await r.json();
    document.querySelector("[role=status]").textContent = r.status + " · " + dados.mensagem + " · Vagas " + dados.vagas;
  } catch {
    document.querySelector("[role=status]").textContent = "Confira se o servidor está ligado.";
  } finally { botao.disabled = false; }
}
botao.onclick = () => atualizar(true);
atualizar(false);
</script></html>`;

const servidor = createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(pagina);
  }
  function enviar(status, mensagem) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ mensagem, vagas }));
  }
  if (req.method === 'GET' && req.url === '/vagas') return enviar(200, 'Consulta');
  if (req.method === 'POST' && req.url === '/reservas') {
    if (vagas === 0) return enviar(409, 'Lotado');
    vagas -= 1;
    return enviar(201, 'Cadeira reservada');
  }
  enviar(404, 'Caminho desconhecido');
});

const testar = process.argv.includes('--teste');
servidor.listen(testar ? 0 : 3030, '127.0.0.1');
await once(servidor, 'listening');
const url = 'http://127.0.0.1:' + servidor.address().port;
if (testar) {
  try {
    const reservar = () => fetch(url + '/reservas', { method: 'POST' });
    const respostas = await Promise.all([reservar(), reservar()]);
    assert.deepEqual(respostas.map(r => r.status).sort(), [201, 409]);
    const saldo = await (await fetch(url + '/vagas')).json();
    assert.equal(saldo.vagas, 0);
    console.log('Uma reserva, uma recusa e nenhuma vaga restante.');
  } finally { servidor.close(); }
} else console.log('Abra ' + url + '/ em duas abas. Ctrl+C encerra a sessão.');
