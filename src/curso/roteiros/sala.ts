// A janela, as pessoas e as mesas compartilham a grade. Os nomes ficam no HTML.
export function desenharSala(canvas: HTMLCanvasElement, destaque: number, comNina: boolean) {
  canvas.width = 264;
  canvas.height = 96;
  const c = canvas.getContext('2d')!;
  const b = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sombra = '#101937',
    madeira = '#904e50',
    mel = '#ffbf78',
    ceu = '#6cb8ff',
    luz = '#fff1c6';
  b(0, 0, 264, 96, '#243862');
  for (let i = 0; i < 15; i++) b(0, i * 6, 264, 1, '#283e68');
  b(26, 0, 212, 59, sombra);
  const cores = [
    '#405095',
    '#5459a9',
    '#6b64ae',
    '#8b6bb3',
    '#b071a5',
    '#d37a92',
    '#ee907f',
    '#feab78',
    '#ffca87',
  ];
  cores.forEach((cor, i) => b(30, 2 + i * 6, 204, 6, cor));
  for (let i = 0; i < 25; i++) b(31 + i * 8, 3 + ((i * 11) % 21), 1, 1, luz);
  for (let i = -11; i <= 11; i++) {
    const l = Math.floor(Math.sqrt(121 - i * i));
    b(174 - l, 28 + i, l * 2 + 1, 1, luz);
  }
  for (const [x, y] of [
    [57, 19],
    [198, 25],
    [122, 10],
    [140, 29],
  ]) {
    b(x, y, 22, 2, '#f9a5a4');
    b(x + 6, y - 2, 9, 2, '#ffc4ad');
    b(x - 4, y + 3, 12, 1, '#e891a5');
  }
  for (let i = 0; i < 24; i++) {
    const h = 6 + ((i * 17) % 21),
      x = 30 + i * 9;
    b(x, 56 - h, 9, h, '#413d70');
    for (let j = 0; j < h - 4; j += 5) b(x + 2, 58 - h + j, 3, 2, (i + j) % 3 === 1 ? mel : '#686397');
  }
  for (const x of [29, 96, 163, 232]) {
    b(x, 0, 4, 57, sombra);
    b(x, 0, 1, 56, '#5773a0');
  }
  b(25, 56, 214, 3, '#80536b');
  b(25, 55, 214, 1, mel);
  for (let x = 0; x < 264; x++) {
    const y = 3 + Math.round(6 * Math.abs(Math.sin((x * Math.PI) / 88)));
    b(x, y, 1, 1, sombra);
    if (x % 16 === 4) {
      b(x, y, 1, 4, sombra);
      b(x - 2, y + 3, 5, 5, '#ffbe6a66');
      b(x - 1, y + 3, 3, 4, luz);
    }
  }
  for (const x of [9, 243]) {
    b(x - 3, 45, 19, 12, '#bd6264');
    b(x - 4, 44, 21, 3, mel);
    for (let k = 0; k < 5; k++) {
      b(x + k * 3, 28 + ((k * 9) % 13), 3, 16 - ((k * 9) % 13), '#35958c');
      b(x + k * 3 - 2, 27 + ((k * 9) % 13), 5, 6, '#65cf9b');
    }
    b(x - 9, 57, 30, 3, sombra);
    b(x - 8, 60, 28, 8, '#344471');
  }
  b(0, 66, 264, 30, '#413251');
  const turma = [
    ['#41213a', '#904352', '#f5b783', '#e87a65'],
    ['#221b39', '#54345d', '#e89b71', ceu],
    ['#182037', '#303359', '#ae614c', '#64d6b2'],
  ];
  turma.forEach(([cabelo, brilho, pele, blusa], i) => {
    const x = 44 + i * 88,
      y = destaque === i ? 27 : 31;
    if (i === destaque) {
      b(x - 5, y - 8, 11, 2, luz);
      b(x - 3, y - 6, 7, 2, luz);
      b(x - 1, y - 4, 3, 2, luz);
    }
    b(x - 23, 50, 46, 30, sombra);
    b(x - 20, 48, 40, 30, '#305784');
    b(x - 12, y + 2, 24, 23, cabelo);
    b(x - 9, y, 18, 3, cabelo);
    if (i === 0) b(x - 15, y - 1, 10, 10, cabelo);
    if (i === 1 && comNina) b(x - 14, y + 9, 28, 23, cabelo);
    if (i === 2) {
      for (let j = 0; j < 4; j++) b(x - 13 + j * 6, y - (j % 2) * 2, 8, 9, cabelo);
    }
    b(x - 9, y + 7, 18, 15, pele);
    b(x - 7, y + 21, 14, 3, pele);
    b(x - 9, y + 3, 11, 2, brilho);
    b(x - 10, y + 5, 6, 5, cabelo);
    for (const dx of [-6, 3]) {
      if (i === 1 && comNina) {
        b(x + dx - 2, y + 10, 8, 7, cabelo);
        b(x + dx - 1, y + 11, 6, 5, luz);
      }
      b(x + dx, y + 12, 3, 4, sombra);
      b(x + dx, y + 12, 1, 1, luz);
    }
    if (i === 1 && !comNina) {
      b(x - 11, y + 17, 22, 7, cabelo);
      b(x - 6, y + 17, 12, 4, pele);
    }
    b(x - 3, y + 19, 6, 1, cabelo);
    b(x - 2, y + 20, 4, 1, cabelo);
    b(x - 5, y + 24, 10, 5, pele);
    b(x - 15, y + 27, 30, 16, blusa);
    b(x - 19, y + 30, 38, 11, blusa);
    b(x - 5, y + 27, 10, 2, luz);
    b(x - 42, 69, 84, 27, madeira);
    b(x - 42, 69, 84, 4, mel);
    b(x - 42, 77, 84, 19, '#402a48');
    b(x - 20, 58, 40, 16, sombra);
    b(x - 18, 59, 36, 14, i === destaque ? '#6099ba' : '#4b6388');
    b(x - 3, 64, 6, 4, luz);
    b(x - 22, 74, 44, 2, '#bfcee0');
    b(x + 25, 63, 8, 9, blusa);
    b(x + 25, 63, 8, 2, luz);
    b(x + 33, 65, 3, 4, blusa);
    if (i === destaque) b(x - 41, 77, 82, 19, '#205279');
  });
}
