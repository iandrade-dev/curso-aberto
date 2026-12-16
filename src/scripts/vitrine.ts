const raiz = document.querySelector<HTMLElement>('[data-vitrine]')!;
const tela = raiz.querySelector('canvas')!;
const c = tela.getContext('2d')!;
const botoes = [...raiz.querySelectorAll<HTMLAnchorElement>('[data-estacao]')];
let trilha = 'web',
  alterou = false;
const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
const fundo = '#0a1830',
  azul = '#6cb8ff',
  gelo = '#eaf1fb',
  ouro = '#ffd587',
  violeta = '#5a74ba';
function r(x: number, y: number, w: number, h: number, cor: string) {
  c.fillStyle = cor;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function sol(x: number, y: number, a: number, cor: string) {
  for (let i = -a; i <= a; i++) {
    const l = Math.floor(Math.sqrt(a * a - i * i));
    r(x - l, y + i, l * 2 + 1, 1, cor);
  }
}
function texto(s: string, y: number, size: number, cor = gelo) {
  c.font = 'bold ' + size + 'px monospace';
  c.fillStyle = cor;
  c.textAlign = 'center';
  c.fillText(s, 160, y);
}
function cidade(t: number) {
  const g = c.createLinearGradient(0, 0, 0, 118);
  g.addColorStop(0, '#10274e');
  g.addColorStop(0.6, '#284e9e');
  g.addColorStop(1, '#769bec');
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 165);
  for (let i = 0; i < 96; i++) {
    const x = (i * 193) % 320,
      y = (i * i) % 79;
    r(x, y, 1, 1, Math.sin(i + t * 2) > 0.5 ? gelo : '#6294d8');
    if (i % 17 === 0) {
      r(x - 1, y, 3, 1, gelo);
      r(x, y - 1, 1, 3, gelo);
    }
  }
  sol(261, 31, 25, '#bbdcff12');
  sol(261, 31, 19, '#bbdcff22');
  sol(261, 31, 14, '#ffeac6');
  for (let i = 0; i < 8; i++) {
    let x = ((i * 67 + t * 1.4) % 400) - 80,
      y = 17 + ((i * 23) % 59);
    r(x, y, 48, 2, '#a2d6ff44');
    r(x + 18, y - 3, 16, 3, '#a2d6ff44');
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 24; i++) {
      const x = i * 15 - j * 9,
        y = 62 + ((i * 13 + j * 7) % 29) + j * 17,
        k = j ? '#142e59' : '#284681';
      r(x, y, 14, 64, k);
      r(x + 2, y - 5, 4, 7, k);
      r(x + 1, y, 13, 1, '#729de1');
      for (let a = 0; a < 12; a++)
        r(x + 2 + (a % 3) * 4, y + 4 + Math.floor(a / 3) * 6, 2, 3, (a * i + j) % 5 === 1 ? ouro : '#3862a0');
    }
  r(0, 125, 320, 40, '#132952');
  for (let i = 0; i < 180; i++)
    r((i * 67) % 320, 126 + ((i * 31) % 39), 2 + (i % 8), 1, i % 3 ? '#254472' : '#37588c');
  for (const x of [12, 312, 44, 276]) {
    r(x - 3, 77, 6, 61, fundo);
    for (let i = 0; i < 9; i++) {
      const xx = x + Math.sin(i * 9) * 17,
        yy = 72 + ((i * 13) % 32);
      sol(xx, yy + 6, 15, fundo);
      sol(xx, yy, 14, '#174067');
      sol(xx, yy - 4, 10, '#1d6284');
      r(xx - 5, yy - 12, 8, 2, '#3e96ac');
    }
  }
}
function desenhar(t: number) {
  cidade(t);
  if (trilha === 'web') {
    for (let i = 0; i < 320; i++) {
      const y = 5 + Math.sin((i * Math.PI) / 160) ** 2 * 17;
      r(i, y, 1, 1, fundo);
      if (i % 16 === 8) {
        r(i, y, 1, 6, fundo);
        sol(i, y + 6, 5, '#ffc86529');
        r(i - 1, y + 4, 3, 4, ouro);
        r(i, y + 5, 1, 2, gelo);
      }
    }
    r(64, 42, 192, 91, fundo);
    r(69, 46, 182, 85, '#244679');
    r(64, 41, 192, 3, azul);
    for (let j = 0; j < 3; j++) {
      const x = 78 + 56 * j;
      r(x, 90, 52, 41, fundo);
      r(x + 3, 92, 46, 37, '#386b9c');
      r(x + 5, 94, 42, 30, '#14305e');
      r(x + 25, 91, 2, 39, '#5d97c4');
      r(x + 6, 95, 40, 6, '#8cceff66');
      r(x + 21, 110, 9, 2, ouro);
    }
    r(54, 56, 212, 39, fundo);
    r(56, 58, 208, 34, '#4572ad');
    r(58, 60, 204, 30, '#10274c');
    r(114, 27, 92, 35, fundo);
    r(116, 29, 88, 30, '#316299');
    r(118, 31, 84, 26, '#14305e');
    texto('C I N E', 50, 16, azul);
    for (let i = 0; i < 33; i++)
      for (const y of [61, 87]) r(62 + i * 6, y, 3, 2, (i + Math.floor(t * 4)) % 5 ? ouro : gelo);
    texto('O AVIÃO DE PAPEL · ' + (alterou ? '19H' : '18H'), 80, 13, alterou ? '#8cffdd' : gelo);
    for (let i = 0; i < 6; i++) r(125 + i * 13, 133 + (i % 3) * 3, 8, 1, '#89cbef');
    for (let i = 0; i < 7; i++) {
      let x = 55 + i * 34,
        y = 141 + (i % 2) * 8;
      sol(x, y - 18, 5, fundo);
      r(x - 4, y - 18, 8, 6, '#efac86');
      r(x - 5, y - 21, 10, 4, fundo);
      r(x - 5, y - 12, 10, 9, [azul, violeta, ouro][i % 3]);
      r(x - 4, y - 3, 3, 5, fundo);
      r(x + 1, y - 3, 3, 5, fundo);
    }
  } else if (trilha === 'tubeclub') {
    const z = alterou ? 1 : 2.2;
    c.save();
    c.translate(160, 96);
    c.scale(z, z);
    r(-105, 25, 210, 10, '#4471a3');
    for (const x of [-85, 60]) {
      r(x, -4, 25, 30, fundo);
      for (let i = 0; i < 3; i++) r(x + 1, i * 9 - 2, 23, 7, '#eb886a');
    }
    r(-81, -7, 162, 5, gelo);
    for (let i = 0; i < 6; i++) {
      r(-14, -14 - i * 7, 28, 7, '#985632');
      r(-14, -14 - i * 7, 28, 5, ouro);
    }
    c.restore();
    for (const x of [16, 286])
      for (const y of [14, 150]) {
        r(x, y, 18, 2, gelo);
        r(x === 16 ? x : x + 16, y, 2, y === 14 ? 14 : -14, gelo);
      }
  } else if (trilha === 'imperio') {
    r(62, 16, 196, 128, fundo);
    r(69, 23, 182, 114, '#163664');
    const y = 78 + Math.sin(t * 3) * 16;
    for (let i = 0; i < 24; i++) r(160 - i * 0.65, y - 36 + i, i * 1.3, 2, '#235188');
    sol(160, y, 22, '#235188');
    sol(160, y, 18, '#1a4472');
    sol(160, 123, 9, '#10264c');
    if (alterou) {
      for (let i = 0; i < 110; i++) r(64 + i, 45 - i * 0.16, 1, 10 + i * 0.58, '#a3ebff26');
      sol(149, y - 6, 7, '#9fefff');
      sol(148, y - 8, 4, gelo);
      r(142, y + 5, 3, 6, azul);
    }
    r(48, 38, 19, 22, alterou ? ouro : violeta);
    r(45, 60, 4, 80, fundo);
  } else {
    for (let j = 0; j < 3; j++) {
      let x = 54 + j * 73;
      r(x, 85, 66, 50, fundo);
      r(x + 4, 108, 58, 24, '#335989');
      for (let i = 0; i < 8; i++) {
        r(x - 3 + i * 9, 72, 9, 19, i % 2 ? gelo : azul);
        sol(x + 1 + i * 9, 92, 4, i % 2 ? gelo : azul);
        sol(x + 6 + i * 7, 106, 4, j === 0 ? ouro : '#6dd9b1');
      }
    }
    r(94, 21, 132, 49, fundo);
    r(98, 25, 124, 41, '#21497e');
    texto(alterou ? 'SITE PÚBLICO' : 'PRÉVIA', 41, 11);
    texto(alterou ? 'SEXTA' : 'SÁBADO', 59, 16, ouro);
  }
}
let inicio = 0,
  frame = 0;
function pintar(ms = 0) {
  if (!inicio) inicio = ms;
  const t = (ms - inicio) / 1000;
  desenhar(reduzido.matches ? 0 : t);
  if (!reduzido.matches && t < 3.8) frame = requestAnimationFrame(pintar);
}
function animar() {
  cancelAnimationFrame(frame);
  inicio = 0;
  pintar();
}
function selecionar(id: string) {
  trilha = id;
  for (const b of botoes)
    if (b.dataset.estacao === id) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  for (const el of raiz.querySelectorAll<HTMLElement>('[data-sinopse],[data-amostra]'))
    el.hidden = (el.dataset.sinopse || el.dataset.amostra) !== id;
  const fig = raiz.querySelector<HTMLElement>('[data-amostra="' + id + '"]')!;
  const btn = fig.querySelector('button')!,
    pista = fig.querySelector('p')!;
  function mudar(valor: boolean) {
    alterou = valor;
    btn.textContent = valor ? 'Desfazer' : btn.dataset.gesto!;
    pista.textContent = valor ? pista.dataset.efeito! : pista.dataset.pista!;
    animar();
  }
  btn.onclick = () => mudar(!alterou);
  mudar(false);
}
for (const b of botoes)
  b.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    selecionar(b.dataset.estacao!);
    for (const lista of document.querySelectorAll<HTMLDetailsElement>('[data-grupo-aulas]'))
      lista.open = lista.id === b.hash.slice(1);
    history.replaceState(null, '', location.pathname + location.search);
  };
function iniciar() {
  selecionar(botoes.find((b) => b.hash === location.hash)?.dataset.estacao || 'web');
}
iniciar();
window.addEventListener('hashchange', iniciar);
