// A investigação e as boas-vindas acontecem na mesma cidade.
type Retangulo = (x: number, y: number, w: number, h: number, cor: number) => void;
const ouro = 0xffc875,
  tinta = 0x081531,
  claro = 0xffedbb;
export function baia(r: Retangulo, t: number) {
  const acender = (x: number, y: number) => {
    r(x, y - 1, 1, 3, claro);
    r(x - 1, y, 3, 1, claro);
  };
  [0x0b1e40, 0x102959, 0x14346c, 0x194687, 0x285b96, 0x3e76b1, 0x6294bd, 0x9faaca, 0xf5bd9a].forEach((c, i) =>
    r(0, i * 11, 240, 11, c),
  );
  for (let i = 0; i < 50; i++) {
    const x = (i * 127) % 240,
      y = 2 + ((i * i * 21 + i * 19) % 47);
    if ((i + Math.floor(t / 4)) % 29 === 0) acender(x, y);
    else r(x, y, 1, 1, i % 3 ? 0x7cabe1 : 0xcde9f9);
  }
  // Lua e nuvens baixas sobre a baía.
  for (let i = -10; i <= 10; i++) {
    const w = Math.round(Math.sqrt(105 - i * i));
    r(120 - w, 18 + i, 2 * w, 1, i < 5 ? claro : ouro);
  }
  r(113, 20, 3, 2, 0xf7ce86);
  r(117, 23, 2, 2, 0xf7ce86);
  for (let i = 0; i < 8; i++) {
    const x = ((i * 43 + t / 5) % 285) - 45,
      y = 14 + ((i * 21) % 39);
    r(x, y, 32, 1, 0x6496c9);
    r(x + 5, y - 2, 12, 2, 0x4577bb);
    r(x + 16, y - 1, 6, 1, 0x5888c2);
    r(x + 23, y + 3, 16, 1, 0x4577bb);
  }
  for (let i = 0; i < 33; i++) {
    const x = i * 8,
      y = 79 - ((i * 17 + i * i) % 32);
    r(x, y, 9, 95 - y, 0x285184);
    if (i % 3) r(x + 3, y - 4, 2, 5, 0x285184);
  }
  for (let i = 0; i < 22; i++) {
    const x = i * 11,
      y = 58 + ((i * 31 + i * i) % 30);
    r(x, y, 12, 99 - y, 0x10284d);
    r(x, y, 1, 99 - y, 0x3566a0);
    for (let j = 0; y + j * 5 < 94; j++)
      r(x + ((i * j) % 2) * 4 + 3, y + 2 + j * 5, 2, 2, (i + j) % 4 === 0 ? 0xe7b47f : 0x275388);
  }
  r(0, 98, 240, 37, 0x0c2242);
  r(0, 100, 240, 27, 0x174479);
  for (let i = 0; i < 88; i++) {
    const x = (i * 67 + Math.floor(t / 3)) % 240,
      y = 101 + ((i * i) % 27);
    r(x, y, 2 + (i % 8), 1, x > 105 && x < 133 && i % 3 ? 0xf7b575 : i % 2 ? 0x2f6d9d : 0x0c3058);
  }
  // Cais e cordão de luzes das duas salas.
  r(0, 126, 240, 9, tinta);
  r(0, 126, 240, 1, 0x9885a1);
  r(0, 128, 240, 1, 0x674663);
  for (let i = 0; i < 18; i++) {
    const x = i * 14,
      y = Math.round(11 - 7 * (((i % 8) - 4) / 4) ** 2);
    if (x > 91 && x < 144) continue;
    r(x, y, 14, 1, tinta);
    r(x + 5, y, 1, 5, tinta);
    r(x + 4, y + 4, 3, 4, 0xc9824e);
    r(x + 4, y + 4, 2, 3, claro);
  }
  return acender;
}
