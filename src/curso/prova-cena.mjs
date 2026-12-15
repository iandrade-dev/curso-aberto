const wall = { z: 0.12, occ: 0 };
const desk = { z: 0.32, ny: -0.66, occ: 0 };
const shadow = { z: 0.34, occ: 0 };
const object = { z: 0.57, occ: 0.65 };
const face = { z: 0.60, ny: 0.28, occ: 0.55 };
const top = { z: 0.63, ny: -0.65, occ: 0.35 };
const paper = { z: 0.70, ny: -0.6, occ: 0.25 };
const metal = { z: 0.74, ny: -0.48, occ: 0.35 };
const glass = { z: 0.79, occ: 0, emis: 0.16 };
const overlay = { z: 0.90, occ: 0, emis: 0.22 };

const ink = 0x211f1c;
const ivory = 0xffe6af;
const mint = 0xa7e0cb;
const chalk = 0xe0e6cb;
const red = 0xf39872;

function grain(index, salt) {
  const hash = Math.imul(index * 29 + salt, 0x45d9f3b);
  return ((hash ^ (hash >>> 14)) >>> 0) % 997;
}

function room(d) {
  d.rect(0, 0, 480, 270, 0x121f22, wall);
  d.rect(0, 26, 480, 56, 0x24393b, wall);
  d.poly([[0, 24], [180, 24], [214, 86], [0, 98]], 0x304844, wall);
  d.poly([[267, 26], [478, 26], [478, 101], [366, 96]], 0x203438, wall);
  d.line(0, 78, 480, 69, 3, 0x13282d, wall);
  d.line(0, 81, 480, 72, 1, 0x38514f, wall);
  d.rect(11, 23, 123, 46, 0x152426, wall);
  d.rect(14, 25, 116, 39, 0x788b73, wall);
  d.poly([[17, 27], [125, 27], [125, 48], [24, 63], [17, 62]], 0xadb396, wall);
  d.line(19, 54, 126, 30, 1, 0xb8bba1, wall);
  d.rect(51, 24, 4, 42, 0x2d413c, wall);
  d.rect(94, 24, 4, 42, 0x314541, wall);
  d.rect(13, 42, 118, 3, 0x3d5449, wall);
  d.rect(9, 64, 127, 5, 0x39534d, wall);
  d.rect(9, 69, 127, 2, 0x18292d, wall);
  d.rect(285, 30, 167, 42, 0x142c30, wall);
  d.rect(289, 32, 159, 36, 0x344b43, wall);
  d.rect(293, 35, 151, 30, 0x233d38, wall);
  d.line(287, 70, 452, 70, 1, 0x6a6a4e, wall);
  for (let i = 0; i < 19; i++) {
    const x = 300 + grain(i, 31) % 137;
    const y = 38 + grain(i, 37) % 23;
    d.line(x, y, x + 2 + grain(i, 91) % 8, y, 1, 0x294640, wall);
  }
}

function table(d) {
  d.poly([[0, 99], [358, 76], [480, 82], [480, 221], [0, 216]], 0x845535, desk);
  d.poly([[0, 100], [358, 77], [480, 83], [480, 126], [0, 169]], 0x704830, desk);
  d.poly([[0, 103], [206, 90], [462, 220], [101, 217], [0, 170]], 0xa17145, desk);
  d.poly([[0, 121], [96, 94], [138, 94], [377, 218], [173, 216], [0, 166]], 0xb2824d, desk);
  d.poly([[0, 139], [130, 109], [298, 196], [240, 211], [0, 166]], 0xbb8a52, desk);
  d.poly([[355, 88], [480, 90], [480, 221], [407, 220], [304, 143]], 0x784e35, desk);
  for (const [left, right] of [[116, 98], [136, 118], [163, 146], [191, 183], [214, 216]]) {
    d.line(0, left, 480, right, 2, 0x69452e, desk);
    d.line(0, left + 2, 480, right + 2, 1, 0xb57f49, desk);
  }
  for (let i = 0; i < 185; i++) {
    const x = grain(i, 51) % 480;
    const firstRow = 103 - Math.floor(Math.min(x, 358) / 19);
    const y = firstRow + grain(i, 58) % (212 - firstRow);
    const length = 2 + grain(i, 53) % 23;
    d.line(x, y, Math.min(479, x + length), y - (length > 12 ? 1 : 0), 1,
      i % 4 === 0 ? 0x805b39 : x < 330 ? 0xa67547 : 0x895a3b, desk);
  }
  d.poly([[0, 216], [202, 214], [480, 220], [480, 234], [0, 234]], 0x442f28, face);
  d.line(0, 215, 202, 214, 2, 0xc39253, top);
  d.line(203, 214, 479, 220, 2, 0x9d6e44, top);
  d.line(0, 221, 224, 222, 2, 0x61412f, face);
  d.line(223, 222, 479, 227, 1, 0x5d3d2d, face);
  d.rect(0, 234, 480, 36, 0x132123, wall);
  d.rect(0, 234, 480, 4, 0x211d1b, wall);
}

function foldedSheet(d, x, y, w, h, tint = 0xeacb92) {
  const outline = [[x, y + 11], [x + w - 7, y], [x + w, y + h - 12],
    [x + w - 12, y + h], [x + 3, y + h - 2]];
  d.poly(outline.map(([px, py]) => [px + 5, py + 7]), 0x543b2c, shadow);
  d.poly(outline, tint, paper);
  d.line(x + 2, y + 11, x + w - 8, y + 1, 2, 0xf5dfaa, paper);
  d.line(x + 4, y + h - 2, x + w - 13, y + h - 1, 3, 0xa77750, face);
  d.poly([[x + w - 14, y + h], [x + w - 13, y + h - 16],
    [x + w - 1, y + h - 12]], 0xffe8ad, paper);
  d.line(x + w - 11, y + h - 15, x + w - 2, y + h - 12, 1, 0xb98958, paper);
  for (let i = 0; i < 30; i++) {
    const px = x + 10 + grain(i, x + 15) % (w - 24);
    const py = y + 15 + grain(i, y + 39) % (h - 33);
    d.rect(px, py, 2 + i % 4, 1, 0xd9b582, paper);
  }
}

function pencil(d, x, y) {
  d.line(x + 4, y + 5, x + 80, y - 15, 5, 0x583b2c, shadow);
  d.line(x + 10, y, x + 71, y - 17, 6, 0x873b30, face);
  d.line(x + 10, y - 2, x + 71, y - 19, 2, 0xcf7450, top);
  d.poly([[x + 69, y - 20], [x + 83, y - 21], [x + 72, y - 14]], 0xdcb47e, paper);
  d.poly([[x + 79, y - 21], [x + 84, y - 22], [x + 80, y - 19]], 0x2f302a, face);
  d.line(x + 9, y, x + 13, y - 1, 7, 0xa4a89b, metal);
  d.line(x + 4, y + 1, x + 8, y, 6, 0xce907a, face);
}

function clip(d, x, y, size = 1) {
  d.line(x + size, y + 2 * size, x + 14 * size, y, 6 * size, 0x372e25, object);
  d.line(x + 2 * size, y, x + 14 * size, y - 2 * size, 2 * size, 0xa4a696, metal);
  d.line(x + 4 * size, y + 3 * size, x + 12 * size, y + 2 * size, size, 0x636a60, metal);
}

function support(d, x, y, w, variant) {
  const section = 23;
  const height = 35;
  d.poly([[x - 8, y + 37], [x + w + 35, y + 34], [x + w + 47, y + 48],
    [x + 14, y + 52], [x - 9, y + 44]], 0x684b36, shadow);
  d.poly([[x, y + section], [x + w, y + section], [x + w, y + height + section],
    [x + 1, y + height + section - 1]], variant ? 0x64543c : 0x93663e, face);
  d.poly([[x + w, y + section], [x + w + 10, y + 2], [x + w + 10, y + height + 1],
    [x + w, y + section + height]], variant ? 0x464638 : 0x5f462f, object);
  d.poly([[x, y + section], [x + 10, y], [x + w + 10, y + 2], [x + w, y + section]],
    variant ? 0xa28954 : 0xbb8a50, top);
  d.line(x + 2, y + section + 1, x + w - 2, y + section + 1, 2, variant ? 0x8e7950 : 0xb2824a, face);
  d.line(x + 1, y + section + 32, x + w, y + section + 33, 2, variant ? 0x4a4433 : 0x735130, face);
  for (let i = 0; i < 10; i++) {
    const ix = 2 + grain(i, x) % (w - 5);
    const iy = y + section + 4 + grain(i, x + 25) % 27;
    d.line(x + ix, iy, Math.min(x + w - 2, x + ix + 5), iy + 1, 1,
      variant ? 0x78674a : 0xa77b49, face);
  }
  d.line(x + w - 4, y + section + 5, x + w - 7, y + section + 13, 1, 0x54452f, face);
  d.line(x + w - 4, y + section + 5, x + w - 3, y + section + 8, 1, 0xbf9053, face);
}

function paperSpan(d, left, right, y, folded, bend) {
  const span = right - left;
  const columns = [0, 0.12, 0.24, 0.36, 0.5, 0.64, 0.76, 0.88, 1];
  const foldColors = [0xbf8d55, 0xf6dba3, 0xbc8150, 0xf3d499,
    0xb98a50, 0xf8e0a6, 0xbb884c, 0xf4d399];
  const bands = folded ? 8 : 1;
  const position = (across, depth) => {
    const curve = Math.max(0, 1 - ((across - 0.5) * 2.54) ** 2);
    const pleat = folded && depth % 2 ? 4 : 0;
    return [Math.round(left + span * across - depth * 1.62), Math.round(y + depth * 2.9 - pleat + bend * curve)];
  };
  for (let j = 0; j < bands; j++) {
    const deep = folded ? j : 0;
    const near = folded ? j + 1 : 8;
    const upper = columns.map((u) => position(u, deep));
    const lower = columns.map((u) => position(u, near));
    const normal = { ...paper, ny: folded && j % 2 ? 0.34 : -0.65 };
    d.poly([...upper, ...lower.slice().reverse()], folded ? foldColors[j] : 0xf5dba0, normal);
  }

  const leading = columns.map((u) => position(u, 8));
  for (let i = 0; i < leading.length - 1; i++) {
    const [x, py] = leading[i];
    const [nextX, nextY] = leading[i + 1];
    d.line(x, py + 2, nextX, nextY + 2, 2, folded ? 0x9a693d : 0xb8814e, face);
    d.line(x, py, nextX, nextY, 1, folded ? 0xffebaf : 0xffe9ae, paper);
  }
  for (let i = 0; i < (folded ? 8 : 17); i++) {
    const [x, py] = position(0.05 + grain(i, left) % 86 / 100, 1 + grain(i, left + 9) % 6);
    d.rect(x, py, 1 + i % 3, 1, folded ? 0xe8c283 : 0xdeba81, paper);
  }
  if (folded) {
    for (const depth of [1, 3, 5, 7]) {
      const ridge = [0.02, ...columns.slice(1, -1), 0.98].map((u) => position(u, depth));
      for (let i = 0; i < ridge.length - 1; i++) {
        const [x, py] = ridge[i];
        const [nextX, nextY] = ridge[i + 1];
        d.line(x, py + 2, nextX, nextY + 2, 2, 0xb0834d, paper);
        d.line(x, py, nextX, nextY, 1, 0xffeab4, paper);
      }
    }
    for (let j = 0; j < bands; j++) {
      const [x, py] = position(1, j);
      const [nextX, nextY] = position(1, j + 1);
      d.poly([[x, py], [nextX, nextY], [nextX + 2, nextY + 3], [x + 2, py + 3]],
        j % 2 ? 0x966638 : 0xcd9c60, paper);
      d.line(x, py, nextX, nextY, 2, j % 2 ? 0xa47748 : 0xffe8ad, paper);
    }
  }
}

function disc(d, x, y, rotated) {
  d.ellipse(x, y + 3, 12, 3, 0x4b3428, shadow);
  d.ellipse(x, y + 2, 11, rotated ? 5 : 4, 0xa96132, face);
  d.ellipse(x, y, 11, rotated ? 4 : 3, 0xe4ad5b, metal);
  d.ellipse(x - 1, y - 1, 8, 2, 0xf7c77b, metal);
  d.line(x - 7, y + 2, x + 6, y + 2, 1, 0xce8c47, face);
  d.line(x - 7, y - 2, x - 3, y - 3, 1, 0xffdf8e, metal);
}

function loadDiscs(d, x, y, count, bend) {
  for (let i = 0; i < count; i++) {
    const slid = bend > 12;
    const offset = slid ? Math.floor(i * 1.6) : grain(i, 37) % 3 - 1;
    disc(d, x + offset, y - i * 5, slid);
  }
}

function ruler(d, from, to, distance, y) {
  const center = (from + to) / 2;
  const x = center - 63;
  d.poly([[x, y + 1], [x + 130, y + 1], [x + 126, y + 15], [x - 4, y + 15]], 0x4e4d3b, shadow);
  d.poly([[x, y], [x + 128, y], [x + 124, y + 12], [x - 4, y + 12]], 0x536e64, top);
  d.line(x, y, x + 128, y, 1, 0xa3b29a, metal);
  for (let i = 0; i < 25; i++) {
    d.rect(x + 3 + i * 5, y + 1, 1, i % 5 === 0 ? 5 : 2, 0xbac1a0, metal);
  }
  d.line(from, y + 8, to, y + 8, 1, mint, overlay);
  d.rect(from, y + 5, 1, 6, mint, overlay);
  d.rect(to, y + 5, 1, 6, mint, overlay);
  d.text(center + 69, y + 6, String(distance) + " CM", mint, 1);
}

function placard(d, x, y, title, count, condition) {
  d.poly([[x, y], [x + 146, y], [x + 143, y + 32], [x - 6, y + 32]],
    0x513c2b, shadow);
  d.poly([[x + 3, y - 1], [x + 147, y - 2], [x + 142, y + 29], [x - 5, y + 28]],
    0x253937, face);
  d.line(x + 4, y - 1, x + 145, y - 2, 1, 0x91aa90, top);
  d.rect(x + 9, y + 5, 2, 2, 0xc2a773, metal);
  d.rect(x + 133, y + 21, 2, 2, 0xb99967, metal);
  d.text(x + 17, y + 1, title, ivory, 2);
  d.text(x + 14, y + 19, count + (count === 1 ? " FICHA" : " FICHAS"), mint, 1);
  d.text(x + 80, y + 19, condition ? "CEDEU" : "FIRME", condition ? red : chalk, 1);
}

function frameCorners(d, x, y, w, h, tint) {
  const size = 10;
  for (const [px, dx] of [[x, 1], [x + w, -1]]) {
    for (const [py, dy] of [[y, 1], [y + h, -1]]) {
      d.line(px, py, px + dx * size, py, 1, tint, overlay);
      d.line(px, py, px, py + dy * size, 1, tint, overlay);
    }
  }
}

function recordIndicator(d, x, y, recorded, time) {
  d.poly([[x, y], [x + 57, y], [x + 56, y + 16], [x, y + 16]], 0x111f22, object);
  d.line(x + 2, y, x + 56, y, 1, 0x647e73, metal);
  const on = recorded || Math.floor(time * 2) % 2 === 0;
  const dot = recorded ? 0x87d7a6 : 0xf38465;
  d.ellipse(x + 8, y + 8, 2, 2, on ? dot : 0x704f45, overlay);
  d.text(x + 15, y + 6, recorded ? "GRAVADO" : "REC", recorded ? mint : chalk, 1);
  if (on) d.light(x + 8, y + 8, 12, 0.20, dot);
}

function bridgeModel(d, center, y, gap, count, folded) {
  const pixelsPerCm = 6;
  const halfSpan = gap * pixelsPerCm / 2;
  const leftInnerFace = center - halfSpan;
  const rightInnerFace = center + halfSpan;
  const supportWidth = 25;
  const leftSupport = leftInnerFace - supportWidth;
  const bend = folded ? (count >= 7 ? 27 : Math.floor(count / 2)) : (count >= 3 ? 30 : count * 3);
  support(d, leftSupport, y, supportWidth, folded);
  support(d, rightInnerFace, y, supportWidth, folded);
  paperSpan(d, leftSupport + 17, rightInnerFace + 30, y - 1, folded, bend);
  if (count > 0) loadDiscs(d, center + 5, y + 8 + bend, count, bend);
  ruler(d, leftInnerFace, rightInnerFace, gap, 169);
}

function bridge(d, s, time) {
  const a = s.a ?? 0;
  const b = s.b ?? 0;
  const gap = s.gap === 20 ? 20 : 15;
  const wide = s.frame === "wide";
  d.text(309, 45, "TESTE DE CARGA", 0x9aa48a, 1);

  d.poly([[60, 129], [206, 132], [227, 155], [87, 164]], 0x775330, shadow);
  d.poly([[267, 132], [406, 125], [441, 150], [301, 164]], 0x593e2e, shadow);
  bridgeModel(d, 132, 107, 15, a, false);
  bridgeModel(d, 348, 103, gap, b, true);

  placard(d, 62, 185, "A PLANA", a, a >= 3);
  placard(d, 275, 185, "B SANFONA", b, b >= 7);
  pencil(d, -18, 214);
  disc(d, 449, 200, false);
  disc(d, 462, 208, true);
  disc(d, 445, 195, true);

  if (wide) {
    frameCorners(d, 20, 28, 440, 204, 0xdddbc0);
  } else {
    frameCorners(d, 42, 84, 186, 132, 0xdddbc0);
  }
  d.text(151, 49, wide ? "PLANO ABERTO" : "PLANO FECHADO", 0xcbcead, 1);
  recordIndicator(d, 398, 48, s.filmed, time);
  d.light(139, 96, 148, 0.24, 0xffd292);
  d.light(360, 122, 89, 0.15, 0x9ee5d0);
}

function classroom(d) {
  d.poly([[0, 90], [176, 75], [299, 110], [196, 153], [0, 136]], 0x4d5847, wall);
  d.poly([[10, 111], [131, 91], [191, 104], [57, 135]], 0x5f6050, wall);
  d.poly([[246, 100], [349, 79], [438, 86], [345, 115]], 0x465042, wall);
  d.line(251, 99, 344, 82, 2, 0x9c8254, wall);
  d.line(10, 114, 55, 135, 2, 0x2a3831, wall);
}

function agenda(d) {
  d.text(317, 45, "ENGENHARIA", 0xaab79c, 2);
  d.line(334, 58, 420, 58, 1, 0x617c6b, wall);

  foldedSheet(d, 141, 66, 220, 138);
  d.poly([[143, 84], [158, 79], [162, 205], [145, 202]], 0xb68e60, paper);
  for (let i = 0; i < 6; i++) {
    d.ellipse(150 + (i % 2), 93 + i * 18, 2, 2, 0x6e5540, paper);
  }
  d.line(163, 91, 346, 85, 1, 0xc3946e, paper);
  d.line(166, 120, 348, 116, 1, 0xc3a279, paper);
  d.line(165, 146, 350, 143, 1, 0xc3a279, paper);
  d.line(166, 170, 352, 168, 1, 0xc3a279, paper);
  d.text(173, 96, "PROFESSORA", 0x51412f, 2);
  d.text(173, 124, "ANTES DA AULA", ink, 2);
  d.text(173, 150, "10 MINUTOS", 0x824328, 2);
  d.text(174, 177, "PONTE DE PAPEL", ink, 1);
  d.line(173, 166, 285, 165, 1, 0xa44938, paper);
  d.line(242, 168, 282, 167, 1, 0xad5b41, paper);
  clip(d, 333, 77, 1);
  pencil(d, 342, 203);

  d.ellipse(65, 170, 36, 8, 0x6d4a34, shadow);
  d.poly([[38, 143], [65, 139], [88, 144], [85, 164], [80, 173], [46, 174], [41, 166]], 0x365753, face);
  d.ellipse(63, 144, 25, 5, 0x749183, metal);
  d.ellipse(63, 145, 20, 3, 0x46362a, object);
  d.line(43, 152, 47, 166, 2, 0x62867b, face);
  d.line(84, 154, 92, 151, 4, 0x44635a, face);
  d.line(92, 151, 98, 156, 4, 0x4f7469, face);
  d.line(98, 156, 91, 166, 4, 0x3f6259, face);
  d.line(91, 166, 85, 166, 3, 0x34544c, face);
  d.light(196, 83, 146, 0.23, 0xffd59a);
}

const research = ["PESQUISA", 30, 0x688e77];
const filming = ["GRAVACAO", 40, 0xa36d38];
const editing = ["EDICAO", 30, 0x688e77];
const review = ["REVISAO", 20, 0x688e77];
const schedules = new Map([
  ["simples", [research, filming, editing, review]],
  ["vinheta", [research, ["VINHETA", 70, 0xa36d38], review]],
  ["sem-revisao", [research, filming, editing, ["REVISAO", 0], ["LIVRES", 20, 0x7b806e]]]
]);
const neutralSchedule = [research, filming, editing, review].map(([label]) => [label, null]);

function timeline(d, chosen) {
  foldedSheet(d, 56, 67, 200, 138, 0xe8cf9f);
  d.poly([[49, 77], [62, 72], [69, 207], [55, 212]], 0x566961, object);
  for (let i = 0; i < 11; i++) {
    const y = 84 + i * 11;
    d.rect(58 + Math.floor(i / 3), y, 6, 2, 0x958a6b, metal);
  }
  d.text(78, 84, "2 HORAS", 0x69462f, 3);
  const rows = schedules.get(chosen) ?? neutralSchedule;
  let y = 116;
  for (const [label, minutes, color] of rows) {
    d.line(77, y + 10, 240, y + 10, 1, 0xc3a675, paper);
    d.text(78, y, label, 0x514536, 1);
    d.rect(138, y, 64, 7, 0xbdab87, paper);
    d.rect(139, y + 1, 62, 5, 0xd6be93, paper);
    if (minutes > 0) d.rect(139, y + 1, Math.round(minutes * 62 / 70), 5, color, paper);
    if (minutes !== null) d.text(211, y, minutes + " MIN", 0x514536, 1);
    y += 14;
  }
  if (chosen === "simples") {
    d.line(151, 98, 158, 104, 2, 0x426c58, paper);
    d.line(158, 104, 171, 90, 2, 0x426c58, paper);
  }
}

function storyboard(d, chosen) {
  d.poly([[294, 85], [427, 95], [429, 196], [286, 197]], 0x563e2f, shadow);
  d.poly([[282, 86], [425, 91], [419, 192], [278, 190]], 0x36443e, face);
  d.poly([[287, 89], [419, 93], [416, 188], [282, 186]], 0x789081, object);
  d.poly([[294, 96], [412, 98], [408, 161], [289, 159]], 0x20343a, wall);
  d.poly([[290, 143], [411, 131], [410, 154], [289, 158]], 0x946741, top);
  d.poly([[297, 145], [347, 140], [366, 144], [316, 150]], 0xcf9c5c, top);
  frameCorners(d, 297, 102, 101, 47, 0xd4ba83);
  d.text(299, 171, "VINHETA", 0xe3e4bf, 1);
  clip(d, 385, 96);
  if (chosen === "vinheta") {
    d.text(372, 171, "70 MIN", 0xe3e4bf, 1);
    d.line(306, 182, 398, 183, 2, 0xf3a072, paper);
  }
  pencil(d, 352, 219);
}

function hours(d, s) {
  timeline(d, s.plan);
  storyboard(d, s.plan);
  d.light(163, 101, 147, 0.21, 0xffd092);
}

function phoneShell(d, x, y, accent) {
  d.poly([[x + 13, y + 154], [x + 109, y + 153], [x + 136, y + 171],
    [x + 23, y + 181], [x + 2, y + 172]], 0x593c32, shadow);
  d.poly([[x + 8, y + 3], [x + 103, y + 3], [x + 113, y + 13], [x + 113, y + 165],
    [x + 104, y + 175], [x + 8, y + 175], [x + 2, y + 166], [x + 2, y + 12]], 0x24272b, object);
  d.poly([[x + 7, y], [x + 101, y], [x + 110, y + 10], [x + 110, y + 161],
    [x + 102, y + 171], [x + 8, y + 172], [x, y + 164], [x, y + 10]], accent, face);
  d.poly([[x + 8, y + 2], [x + 101, y + 2], [x + 108, y + 10], [x + 108, y + 163],
    [x + 101, y + 169], [x + 8, y + 169], [x + 2, y + 163], [x + 2, y + 10]], 0x152223, object);
  d.line(x + 8, y, x + 99, y, 1, 0xa19277, metal);
  d.line(x + 1, y + 17, x + 1, y + 123, 1, 0x74938b, metal);
  d.rect(x + 110, y + 34, 2, 18, accent, metal);
  d.rect(x + 110, y + 57, 2, 7, accent, metal);
  d.poly([[x + 8, y + 9], [x + 102, y + 9], [x + 104, y + 12], [x + 104, y + 158],
    [x + 101, y + 161], [x + 8, y + 161], [x + 6, y + 157], [x + 6, y + 13]], 0xe2e5d4, glass);
  d.rect(x + 49, y + 5, 12, 2, 0x465853, object);
  d.ellipse(x + 66, y + 6, 1, 1, 0x648b83, glass);
  d.rect(x + 44, y + 164, 24, 2, 0x5b736c, glass);
}

function screenHeader(d, x, y, microTitle) {
  d.rect(x + 7, y + 13, 96, 33, 0x284c4c, glass);
  d.rect(x + 7, y + 42, 96, 4, 0x3d6860, glass);
  d.text(x + 13, y + 19, "FEIRA DA ESCOLA", 0xc6e2c7, 1);
  d.text(x + 13, y + 29, microTitle, 0xf5e8bf, 1);
}

function screenAction(d, x, y, label, icon) {
  d.poly([[x + 14, y], [x + 99, y], [x + 98, y + 27], [x + 13, y + 27]], 0xc1cbad, glass);
  d.rect(x + 15, y + 1, 82, 23, 0xefe8cd, glass);
  d.rect(x + 20, y + 6, 12, 12, 0x648b73, glass);
  if (icon === "menu") {
    for (let row = 0; row < 3; row++) d.rect(x + 22, y + 8 + row * 3, 8, 1, 0xf5e4b7, glass);
  } else {
    d.rect(x + 22, y + 9, 8, 6, 0xf5e4b7, glass);
    d.rect(x + 23, y + 8, 1, 3, 0xf5e4b7, glass);
    d.rect(x + 28, y + 8, 1, 3, 0xf5e4b7, glass);
    d.rect(x + 23, y + 11, 6, 1, 0x648b73, glass);
  }
  d.text(x + 36, y + 10, label, 0x263e37, 1);
  d.line(x + 88, y + 9, x + 91, y + 12, 1, 0x668476, glass);
  d.line(x + 91, y + 12, x + 88, y + 15, 1, 0x668476, glass);
}

function routeTicks(d, x, y, step, total) {
  const start = x + 55 - (total - 1) * 8;
  for (let i = 0; i < total; i++) {
    if (i > 0) d.line(start + i * 16 - 16, y, start + i * 16, y, 1, 0xa1aa93, glass);
    d.ellipse(start + i * 16, y, 2, 2, i <= step ? 0x4c7761 : 0x899785, glass);
  }
}

function phone(d, x, y, version, step) {
  const total = version === "A" ? 3 : 2;
  const done = step >= total - 1;
  phoneShell(d, x, y, version === "A" ? 0x686e62 : 0x588981);
  screenHeader(d, x, y, done ? "HORARIO" : step === 0 ? "INICIO" : "MENU");

  if (done) {
    d.rect(x + 13, y + 53, 84, 75, 0xc8d7c3, glass);
    d.rect(x + 14, y + 54, 82, 71, 0xf1ebd0, glass);
    d.rect(x + 14, y + 54, 82, 5, 0x87ad92, glass);
    d.text(x + 25, y + 67, "TERCA", 0x263e37, 2);
    d.text(x + 28, y + 87, "14H", 0x253d37, 3);
    d.line(x + 24, y + 111, x + 86, y + 111, 1, 0xc6b888, glass);
    d.text(x + 27, y + 133, version === "A" ? "2 TOQUES" : "1 TOQUE", 0x345748, 1);
  } else {
    if (step === 0) {
      d.line(x + 14, y + 55, x + 95, y + 55, 1, 0xc2cbb0, glass);
      d.text(x + 17, y + 53, "CIENCIAS", 0x263e37, 1);
    }
    const showMenu = version === "A" && step === 0;
    screenAction(d, x, 104, showMenu ? "MENU" : "HORARIO", showMenu ? "menu" : "calendar");
    d.line(x + 14, y + 101, x + 97, y + 101, 1, 0xb2bfaa, glass);
  }
  routeTicks(d, x, y + 147, step, total);
  d.text(x + 25, y + 178, "VERSAO " + version, ivory, 1);
  d.light(x + 53, y + 88, 79, 0.13, 0xa9d7cc);
}

function app(d, s, time) {
  pencil(d, 13, 205);
  pencil(d, 388, 209);
  clip(d, 41, 146, 2);
  d.line(205, 201, 220, 211, 3, 0x263a3a, object);
  d.line(220, 211, 249, 213, 3, 0x263a3a, object);
  d.line(249, 213, 268, 204, 3, 0x263a3a, object);
  phone(d, 94, 41, "A", s.appA ?? 0);
  phone(d, 273, 41, "B", s.appB ?? 0);
  recordIndicator(d, 403, 42, s.appRecorded, time);
}

function evidence(d) {
  d.poly([[82, 87], [357, 78], [414, 100], [407, 205], [114, 213]], 0x593c2b, shadow);
  d.poly([[77, 102], [124, 80], [399, 79], [398, 205], [94, 205]], 0x867855, face);
  d.poly([[83, 95], [129, 72], [389, 73], [404, 189], [400, 198], [92, 201]], 0xb1a478, top);
  d.line(84, 94, 129, 72, 2, 0xd9c691, top);
  d.line(92, 200, 399, 197, 2, 0x6c6045, face);

  foldedSheet(d, 113, 76, 142, 102);
  clip(d, 122, 88);
  d.text(139, 97, "PONTE", ink, 2);
  d.text(125, 118, "PLANO ABERTO", 0x345748, 1);
  d.text(125, 134, "A CEDEU", 0x774730, 1);
  d.text(125, 149, "B FICOU FIRME", 0x345748, 1);

  foldedSheet(d, 254, 83, 111, 97);
  clip(d, 258, 95);
  d.text(274, 104, "APP", ink, 2);
  d.text(265, 124, "TERCA 14H", 0x345748, 2);
  d.text(265, 146, "A 2 TOQUES", 0x345748, 1);
  d.text(265, 158, "B 1 TOQUE", 0x345748, 1);
  d.poly([[166, 181], [297, 177], [300, 198], [169, 201]], 0x8d4c36, paper);
  d.line(169, 182, 296, 178, 1, 0xdb885e, paper);
  d.line(171, 198, 298, 195, 1, 0xdea274, paper);
  d.text(185, 184, "ENSAIO CONCLUIDO", 0xffddad, 1);

  d.ellipse(422, 185, 26, 7, 0x5c4233, shadow);
  d.rect(412, 169, 27, 12, 0x493c32, face);
  d.ellipse(425, 181, 14, 5, 0x694d3b, face);
  d.ellipse(425, 168, 14, 5, 0xb57e50, top);
  d.rect(420, 150, 10, 20, 0x7c5037, face);
  d.ellipse(425, 150, 8, 5, 0xc29060, top);
  d.light(167, 88, 151, 0.24, 0xffd292);
}

export function desenhar(d, s, visualTime = 0) {
  room(d);
  if (s.stage === "pauta") classroom(d);
  table(d);
  switch (s.stage) {
    case "ponte":
      bridge(d, s, visualTime);
      break;
    case "horas":
      hours(d, s);
      break;
    case "app":
      app(d, s, visualTime);
      break;
    case "fim":
      evidence(d);
      break;
    default:
      agenda(d);
  }
}
