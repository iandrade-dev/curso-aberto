import { baia } from '../baia';
export type Cena = 'camera' | 'foto' | 'cinema' | 'mesa' | 'janelas' | 'carta';

export function desenharSala(canvas: HTMLCanvasElement, cena: Cena, destaque: number, t: number) {
  const c = canvas.getContext('2d')!;
  const b = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sombra = '#081531',
    mel = '#ffbf78',
    ceu = '#6cb8ff',
    luz = '#fff1c6',
    rosa = '#fc7864',
    verde = '#61d0bd',
    azul = '#345685';
  const r = (x: number, y: number, w: number, h: number, cor: number) =>
    b(x, y, w, h, '#' + cor.toString(16).padStart(6, '0'));
  baia(r, t);
  function disco(x: number, y: number, raio: number, cor: string) {
    for (let dy = -raio; dy <= raio; dy++) {
      const d = Math.round(Math.sqrt(raio * raio - dy * dy));
      b(x - d, y + dy, 2 * d + 1, 1, cor);
    }
  }
  function cinema() {
    b(34, 57, 172, 42, sombra);
    b(39, 55, 162, 43, '#72425b');
    b(48, 45, 144, 53, '#b34b59');
    b(47, 44, 146, 3, mel);
    b(62, 39, 116, 5, '#df655b');
    b(73, 36, 94, 4, mel);
    for (let i = 0; i < 5; i++) {
      b(51 + i * 2, 48, 1, 49, '#ee8870');
      b(188 - i * 2, 48, 1, 49, '#ee8870');
    }
    b(72, 70, 96, 28, sombra);
    for (let i = 0; i < 6; i++) {
      b(75 + 15 * i, 72, 13, 26, '#8a5262');
      b(77 + 15 * i, 74, 9, 16, i === 2 || i === 3 ? luz : mel);
    }
    for (const x of [42, 178]) {
      b(x, 69, 20, 24, sombra);
      b(x + 2, 71, 16, 20, ceu);
      b(x + 4, 78, 12, 13, azul);
      disco(x + 12, 76, 3, luz);
    }
    b(31, 49, 178, 18, sombra);
    b(33, 51, 174, 14, '#f77655');
    b(36, 52, 168, 11, luz);
    b(75, 41, 90, 25, sombra);
    b(78, 44, 84, 19, '#9a3651');
    b(80, 46, 80, 15, '#e55e58');
    for (let i = 0; i < 22; i++) b(35 + i * 8, 66, 3, 2, (i + Math.floor(t / 3)) % 3 ? mel : luz);
    b(31, 97, 178, 2, mel);
    for (let i = 0; i < 34; i++)
      b(43 + ((i * 23 + t) % 150), 101 + (i % 8) * 3, 4 + (i % 9), 1, i % 2 ? '#ef9358' : '#c96254');
  }
  function bancada() {
    b(0, 115, 240, 45, '#663950');
    b(0, 115, 240, 2, mel);
    for (let j = 0; j < 4; j++) b(0, 118 + j * 12, 240, 9, '#964f56');
    for (let i = 0; i < 61; i++)
      b((i * 49) % 240, 119 + ((i * 17) % 40), (i % 16) + 3, 1, i % 2 ? '#743650' : '#c06e58');
  }
  function vaso(x: number) {
    for (let i = 0; i < 6; i++) {
      const y = 87 + ((i * 11) % 17);
      b(x + i * 4, y, 3, 31 - (y - 87), '#2f9e8b');
      b(x + i * 4 - 2, y - 3, 6, 7, i % 2 ? '#68db9f' : '#279580');
    }
    b(x, 110, 23, 18, '#b1424c');
    b(x, 110, 6, 18, '#f77c55');
    b(x - 2, 109, 27, 5, mel);
    b(x - 3, 128, 30, 2, sombra);
  }
  function camera() {
    b(63, 142, 117, 5, '#432940');
    b(64, 94, 112, 49, sombra);
    b(74, 89, 18, 6, sombra);
    b(76, 88, 14, 4, rosa);
    b(104, 85, 31, 11, sombra);
    b(107, 87, 25, 8, '#c2e1ed');
    b(111, 89, 17, 5, azul);
    b(67, 96, 106, 44, '#6b94ae');
    b(67, 96, 106, 10, '#d4e5e1');
    b(67, 107, 106, 30, '#1b3050');
    for (let i = 0; i < 7; i++) b(70 + i * 3, 110, 1, 24, azul);
    b(144, 98, 18, 6, sombra);
    b(146, 99, 14, 3, mel);
    b(161, 110, 6, 5, t % 10 > 5 ? rosa : mel);
    [sombra, '#b9d9df', '#4874a0', sombra, '#234e86', '#10254c'].forEach((cor, i) =>
      disco(118, 119, 24 - i * 3, cor),
    );
    b(106, 109, 6, 4, luz);
    b(112, 105, 5, 4, ceu);
    b(125, 124, 5, 5, verde);
  }
  function livro(x: number, y: number, cor: string) {
    b(x - 27, y - 3, 54, 43, sombra);
    b(x - 25, y, 50, 37, cor);
    b(x - 23, y + 33, 46, 3, luz);
    b(x - 19, y, 2, 33, sombra);
    for (let i = 0; i < 5; i++) b(x - 27, y + 3 + i * 6, 6, 2, luz);
    b(x - 12, y + 6, 30, 20, luz);
    for (let i = 0; i < 3; i++) b(x - 8, y + 10 + i * 5, 22, 2, cor);
  }
  function objeto(i: number, x: number, y: number) {
    if (i === 0) {
      b(x - 24, y - 18, 48, 39, sombra);
      b(x - 22, y - 16, 44, 35, luz);
      b(x - 19, y - 13, 38, 29, '#91d6ef');
      disco(x + 10, y - 6, 5, mel);
      for (let k = 0; k < 16; k++) {
        b(x - 17, y + 14 - k, 32 - k * 2, 1, '#286793');
        b(x + 1, y + 14 - k, 18 - k, 1, '#20796e');
      }
      for (let k = 0; k < 28; k++) b(x + 11 + k / 2, y + 14 - k, 4, 3, '#e9674c');
      b(x + 10, y + 16, 3, 3, sombra);
    } else if (i === 1) {
      disco(x, y + 2, 21, '#9eb1c7');
      disco(x, y, 21, luz);
      disco(x, y, 17, '#c7dbde');
      disco(x, y, 15, '#ae502c');
      disco(x, y - 2, 14, '#ee9545');
      disco(x - 2, y - 4, 10, mel);
      for (let k = 0; k < 3; k++) for (let j = 0; j < 9; j++) b(x - 10 + 7 * k + j / 2, y - 9 + j, 3, 2, luz);
    } else {
      b(x - 25, y - 16, 50, 36, sombra);
      b(x - 23, y - 14, 46, 31, '#de655c');
      b(x - 22, y - 11, 44, 23, '#483452');
      disco(x - 12, y, 9, sombra);
      disco(x - 12, y, 6, azul);
      disco(x - 12, y, 3, '#839fcb');
      b(x + 1, y - 7, 18, 5, mel);
      b(x + 6, y + 2, 9, 6, verde);
      for (let j = 0; j < 2; j++) {
        b(x + 6 + j * 10, y - 30 - j * 4, 2, 12, luz);
        b(x + 5 + j * 10, y - 30 - j * 4, 7, 2, luz);
        b(x + 1 + j * 10, y - 20 - j * 4, 6, 4, luz);
      }
    }
  }
  if (cena === 'janelas') {
    for (let i = 0; i < 3; i++) {
      const x = 40 + 80 * i;
      b(x - 36, 33, 72, 127, sombra);
      b(x - 34, 35, 68, 125, i === destaque ? '#c56152' : '#304975');
      b(x - 37, 32, 74, 3, mel);
      b(x - 29, 40, 58, 54, sombra);
      b(x - 26, 42, 52, 49, i === destaque ? '#ffcb80' : '#c37964');
      b(x - 26, 44, 6, 46, '#76394f');
      b(x + 20, 44, 6, 46, '#76394f');
      b(x - 33, 91, 66, 4, mel);
      for (let k = 0; k < 4; k++) b(x - 29 + k * 16, 120, 11, 29, sombra);
    }
    const turma = [
      ['#41213a', '#904352', '#f5b783', '#e87a65'],
      ['#221b39', '#54345d', '#e89b71', ceu],
      ['#182037', '#303359', '#ae614c', '#64d6b2'],
    ];
    turma.forEach(([cabelo, brilho, pele, blusa], i) => {
      const x = 40 + i * 80,
        y = destaque === i ? 46 : 50;
      if (i === destaque) {
        b(x - 5, y - 8, 11, 2, luz);
        b(x - 3, y - 6, 7, 2, luz);
        b(x - 1, y - 4, 3, 2, luz);
      }

      b(x - 12, y + 2, 24, 23, cabelo);
      b(x - 9, y, 18, 3, cabelo);
      if (i === 0) b(x - 15, y - 1, 10, 10, cabelo);
      if (i === 1) b(x - 14, y + 9, 28, 23, cabelo);
      if (i === 2) {
        for (let j = 0; j < 4; j++) b(x - 13 + j * 6, y - (j % 2) * 2, 8, 9, cabelo);
      }
      b(x - 9, y + 7, 18, 15, pele);
      b(x - 7, y + 21, 14, 3, pele);
      b(x - 9, y + 3, 11, 2, brilho);
      b(x - 10, y + 5, 6, 5, cabelo);
      for (const dx of [-6, 3]) {
        if (i === 1) {
          b(x + dx - 2, y + 10, 8, 7, cabelo);
          b(x + dx - 1, y + 11, 6, 5, luz);
        }
        b(x + dx, y + 12, 3, 4, sombra);
        b(x + dx, y + 12, 1, 1, luz);
      }
      b(x - 3, y + 19, 6, 1, cabelo);
      b(x - 2, y + 20, 4, 1, cabelo);
      b(x - 5, y + 24, 10, 5, pele);
      b(x - 15, y + 27, 30, 16, blusa);
      b(x - 19, y + 30, 38, 11, blusa);
      b(x - 5, y + 27, 10, 2, luz);
      if (i === destaque) {
        const altura = Math.abs((t % 8) - 4);
        b(x + 13, y + 23, 6, 13, blusa);
        b(x + 14, y + 18 + altura, 6, 8, pele);
        b(x + 14, y + 16 + altura, 2, 3, pele);
        b(x + 18, y + 16 + altura, 2, 3, pele);
      }
      b(x - 20, 86, 40, 5, '#5a3548');
      b(x - 34, 95, 68, 20, i === destaque ? '#185073' : sombra);
    });
    b(0, 118, 240, 42, '#0e233f');
  } else {
    if (cena !== 'mesa') cinema();
    bancada();
    vaso(5);
    if (cena === 'camera') {
      camera();
      livro(205, 96, verde);
    }
    if (cena === 'foto' || cena === 'cinema' || cena === 'carta') {
      livro(48, 93, verde);
      b(153, 96, 74, 44, sombra);
      b(155, 98, 70, 40, luz);
      for (let i = 0; i < 35; i++) {
        b(155 + i, 100 + i * 0.55, 2, 2, '#dd9964');
        b(223 - i, 100 + i * 0.55, 2, 2, '#dd9964');
      }
      disco(190, 119, 6, rosa);
    }
    if (cena === 'mesa') {
      for (let i = 0; i < 3; i++) {
        const x = 40 + i * 80;
        b(x - 34, 77, 68, 67, sombra);
        b(x - 32, 79, 64, 62, i === destaque ? mel : '#41618d');
        b(x - 30, 81, 60, 58, '#102d51');
        objeto(i, x, i === destaque ? 99 : 104);
      }
    }
  }
}
