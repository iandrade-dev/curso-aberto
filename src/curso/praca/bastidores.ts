import type { Plano } from './arte';
// A biblioteca ao entardecer. O letreiro reflete o estado do terminal ou do ensaio.
export function biblioteca(c: CanvasRenderingContext2D, p: Plano, t: number) {
  const tinta = '#101938',
    azul = '#32487a',
    ouro = '#ffca83',
    agua = '#70e3db';
  const r = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const grad = c.createLinearGradient(0, 0, 0, 84);
  grad.addColorStop(0, '#31498e');
  grad.addColorStop(0.64, '#e68086');
  grad.addColorStop(1, ouro);
  c.fillStyle = grad;
  c.fillRect(0, 0, 288, 86);
  for (let i = -13; i <= 13; i++) {
    const d = Math.floor(Math.sqrt(169 - i * i));
    r(55 - d, 37 + i, 2 * d, 1, '#ffe3ac');
  }
  for (let i = 0; i < 5; i++) {
    const x = ((t * 2 + 71 * i) % 355) - 68;
    r(x, 9 + i * 6, 28, 2, '#ffccaf88');
    r(x + 6, 7 + i * 6, 16, 2, '#ffccaf88');
  }
  for (let i = 0; i < 29; i++) {
    const y = 39 + ((i * 41) % 23);
    r(i * 11, y, 10, 76 - y, '#473e72');
    for (let j = 0; j < 5; j++) r(i * 11 + 2, y + j * 5 + 2, 4, 2, j % 2 ? ouro : '#806684');
  }
  r(0, 70, 288, 8, tinta);
  for (let i = 0; i < 4; i++) {
    const x = ((95 + t * 28) % 490) - 210 + i * 50;
    r(x, 55, 48, 14, '#c14861');
    r(x + 2, 53, 44, 3, '#ffd19f');
    r(x, 64, 48, 2, ouro);
    for (let j = 0; j < 7; j++) r(x + j * 6 + 3, 57, 4, 5, '#ffebbe');
  }
  for (const x of [7, 82, 201, 277]) {
    r(x, 0, 5, 83, tinta);
    r(x + 5, 0, 1, 83, azul);
  }
  r(0, 0, 288, 5, tinta);
  r(0, 79, 288, 47, '#38254d');
  r(0, 83, 288, 32, '#9b515c');
  r(0, 83, 288, 4, ouro);
  for (let i = 0; i < 18; i++) r(i * 17, 91 + (i % 5) * 5, 13, 1, '#ca6862');
  r(84, 20, 120, 69, tinta);
  r(88, 24, 112, 60, azul);
  r(92, 28, 104, 52, p.luz ? '#142b4b' : '#172041');
  r(135, 88, 18, 7, tinta);
  r(121, 94, 46, 3, tinta);
  r(109, 100, 68, 10, tinta);
  for (let i = 0; i < 12; i++) r(112 + i * 5, 102, 4, 3, '#6a7ba5');
  for (let i = 0; i < 4; i++) {
    r(31 + i * 3, 87 - i * 7, 42, 7, [agua, ouro, '#cc4866', azul][i]);
    r(36 + i * 3, 88 - i * 7, 37, 4, '#fff2ba');
  }
  r(228, 73, 17, 21, agua);
  r(231, 75, 10, 3, '#94f5d7');
  r(245, 76, 6, 10, agua);
  r(245, 78, 4, 6, tinta);
  for (let i = 0; i < 9; i++) r(235 + Math.sin(t * 3 + i * 0.5) * 2, 69 - 2 * i, 3, 2, '#fff7d57a');
  c.textAlign = 'center';
  c.font = 'bold 8px monospace';
  c.fillStyle = agua;
  c.fillText(p.luz ? '✓ ENSAIO' : 'ESTÚDIO', 144, 42);
  c.fillStyle = p.cor || ouro;
  c.font = 'bold 10px monospace';
  c.fillText(p.faixa, 144, 59, 96);
  if (Math.sin(t * 5) > 0) r(101, 69, 6, 2, agua);
}
