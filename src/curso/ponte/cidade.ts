// Unidades de desenho em pixels da cena. A pista cruza o canal entre x=142 e 290.
export type Viagem = { x: number; volta: boolean; status: number; queda: number };
export type Cidade = {
  ponte: number;
  energia: boolean;
  tela: string;
  festa: boolean;
  viagem?: Viagem;
  chuva: boolean;
};
export function criarCidade(canvas: HTMLCanvasElement) {
  const c = canvas.getContext('2d')!;
  c.imageSmoothingEnabled = false;
  const escuro = '#0a1534',
    sombra = '#171d47',
    aço = '#374777',
    mar = '#1f3767',
    luz = '#ffda83',
    branco = '#fff3cb',
    rosa = '#ff706d',
    azul = '#78e4ef',
    menta = '#7bf7c5';
  const { round: R, sin: S, cos: C, PI } = Math;
  const r = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(R(x), R(y), R(w), R(h));
  };
  function linha(x: number, y: number, a: number, b: number, cor: string, w = 1) {
    const d = Math.max(1, Math.ceil(Math.max(Math.abs(a - x), Math.abs(b - y))));
    for (let i = 0; i <= d; i++) r(x + ((a - x) * i) / d, y + ((b - y) * i) / d, w, w, cor);
  }
  function disco(x: number, y: number, d: number, cor: string) {
    for (let i = -d; i <= d; i++) {
      const u = Math.floor(Math.sqrt(d * d - i * i));
      r(x - u, y + i, 2 * u + 1, 1, cor);
    }
  }
  function halo(x: number, y: number, d: number, cor: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, d);
    g.addColorStop(0, cor);
    g.addColorStop(1, cor.slice(0, 7) + '00');
    c.fillStyle = g;
    c.fillRect(x - d, y - d, 2 * d, 2 * d);
  }
  function grad(y: number, h: number, cores: string[]) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    cores.forEach((v, i) => g.addColorStop(i / (cores.length - 1), v));
    c.fillStyle = g;
    c.fillRect(0, y, 432, h);
  }
  // Letras do letreiro e do monitor, desenhadas em uma grade de 3 por 5.
  const fonte: Record<string, string> = {
    C: '74447',
    I: '72227',
    N: '57775',
    E: '74647',
    M: '77555',
    A: '25755',
    '0': '75557',
    '1': '26227',
    '2': '71747',
    '3': '71717',
    '4': '55711',
    '9': '75717',
    H: '55755',
    '!': '22202',
    '?': '71202',
    '5': '74717',
    O: '25552',
  };
  function tipo(s: string, x: number, y: number, cor: string, k = 1) {
    for (let j = 0; j < s.length; j++)
      for (let l = 0; l < 5; l++)
        for (let b = 0; b < 3; b++)
          if (Number(fonte[s[j]]?.[l]) & (4 >> b)) r(x + (j * 4 + b) * k, y + l * k, k, k, cor);
  }
  function arvore(x: number, y: number, k: number) {
    r(x - 1, y - 23, 3, 23, escuro);
    linha(x, y - 6, x + 7, y - 17, escuro, 2);
    for (const [dx, dy, d] of [
      [-6, -14, 6],
      [6, -15, 7],
      [0, -23, 8],
      [1, -16, 6],
    ]) {
      disco(x + dx, y + dy, d + k, escuro);
      disco(x + dx - 1, y + dy - 2, d + k - 1, '#174263');
      disco(x + dx - 2, y + dy - 4, d + k - 3, '#207174');
      r(x + dx - 4, y + dy - 7, 4, 2, '#39a78c');
    }
  }
  function poste(x: number, y: number) {
    r(x - 1, y - 25, 3, 25, escuro);
    r(x - 2, y - 4, 5, 4, sombra);
    r(x - 3, y - 29, 7, 8, escuro);
    r(x - 4, y - 30, 9, 2, escuro);
    r(x - 1, y - 32, 3, 2, escuro);
    r(x - 2, y - 28, 5, 5, luz);
    r(x - 1, y - 28, 2, 4, branco);
    halo(x, y - 26, 14, '#ff9a446e');
  }
  function janelas(x: number, y: number, w: number, h: number, i: number, t: number) {
    for (let a = 0; a < w - 4; a += 5)
      for (let b = 0; b < h - 4; b += 7) {
        const n = (i * 7 + a * 11 + b * 3) % 13;
        r(
          x + a + 2,
          y + b + 3,
          2,
          3,
          n < 4 ? '#ef927e' : n === 4 ? luz : n === 6 && S(t + i) > 0 ? '#80ccf0' : '#525883',
        );
      }
  }
  function pessoa(x: number, y: number, cor: string, t: number) {
    r(x - 2, y - 3, 2, 3, escuro);
    r(x + 1, y - 3, 2, 3, escuro);
    r(x - 2, y - 8, 5, 6, cor);
    r(x - 2, y - 12, 5, 5, '#ffbf89');
    r(x - 3, y - 13, 6, 2, escuro);
    r(x - 3, y - 12, 2, 4, escuro);
    r(x + 1, y - 10, 1, 1, escuro);
    r(x + 3, y - 7 + S(t * 5), 1, 3, '#ffbf89');
  }
  function janela(x: number, y: number, w: number, h: number, on: boolean) {
    r(x - 2, y - 2, w + 4, h + 4, escuro);
    r(x, y, w, h, on ? '#f18466' : mar);
    r(x, y + 2, w, h - 2, on ? luz : aço);
    r(x + w / 2, y, 1, h, sombra);
    r(x, y + 4, w, 1, sombra);
    r(x - 3, y + h, w + 6, 2, aço);
  }
  function casa(t: number, tela: string) {
    r(14, 68, 96, 50, sombra);
    r(19, 71, 85, 46, '#3a6091');
    for (let i = 0; i < 7; i++) r(19, 73 + i * 6, 85, 1, '#304c80');
    r(24, 45, 9, 23, escuro);
    r(22, 43, 13, 4, aço);
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.28 + i / 4) % 1;
      disco(28 + p * 8 + S(p * 6) * 2, 40 - p * 23, 1 + Math.floor(p * 3), '#e2ceff48');
    }
    r(75, 38, 2, 22, sombra);
    linha(68, 36, 83, 42, escuro);
    linha(70, 41, 82, 36, escuro);
    for (let i = 0; i < 16; i++) {
      r(26 - i, 53 + i, 70 + 2 * i, 2, escuro);
      r(28 - i, 53 + i, 66 + 2 * i, 1, i % 4 === 0 ? '#70bee3' : '#3278ae');
      for (let j = 0; j < 8; j++) r(30 + j * 8 - (i % 4), 53 + i, 1, 1, '#235388');
    }
    r(10, 69, 103, 4, escuro);
    r(12, 69, 99, 1, azul);
    {
      r(25, 76, 58, 34, escuro);
      r(27, 78, 54, 28, '#83c6ed');
      r(29, 80, 50, 24, mar);
      r(29, 80, 50, 3, '#548bb8');
      for (let i = 0; i < 3; i++) r(31 + i * 3, 81, 2, 1, branco);
      if (tela === '404') {
        tipo('404', 43, 87, rosa, 2);
        r(36, 100, 36, 1, rosa);
      } else if (tela === '200') {
        tipo('200', 43, 87, menta, 2);
        r(36, 100, 36, 1, menta);
      } else if (tela === '!') {
        tipo('!', 51, 86, rosa, 3);
      } else {
        r(34, 88, 19, 2, azul);
        r(34, 93, 37, 2, '#6996be');
        r(34, 98, 24, 2, '#6996be');
        if (S(t * 5) > 0) r(60, 97, 2, 4, luz);
      }
      r(50, 109, 9, 4, escuro);
      r(42, 112, 25, 2, escuro);
    }
    {
      janela(90, 79, 9, 13, true);
      r(88, 100, 13, 17, escuro);
      r(91, 102, 7, 14, mar);
      r(95, 110, 1, 1, luz);
    }
    r(12, 115, 98, 4, escuro);
    r(25, 115, 56, 2, aço);
    r(21, 117, 64, 2, mar);
    for (let i = 0; i < 13; i++) r(16 + i * 7, 71, 2, 2, i % 2 ? luz : branco);
  }
  function cinema(t: number, on: boolean, festa: boolean) {
    const led = on ? rosa : aço,
      lamp = on ? luz : mar;
    r(328, 57, 91, 61, escuro);
    r(331, 58, 84, 59, on ? '#873855' : '#303056');
    r(340, 49, 66, 42, escuro);
    r(343, 50, 60, 40, on ? '#cb5562' : aço);
    for (const x of [332, 338, 405, 411]) {
      r(x, 59, 3, 56, sombra);
      r(x, 59, 1, 56, led);
    }
    r(346, 47, 54, 20, escuro);
    r(348, 48, 50, 17, sombra);
    tipo('CINEMA', 350, 52, on ? '#ffbd91' : '#607297', 2);
    for (let i = 0; i < 6; i++) r(349 + i * 9, 46, 3, 1, lamp);
    r(326, 69, 94, 21, escuro);
    r(327, 70, 92, 18, led);
    r(329, 73, 88, 12, on ? '#ffefbe' : '#394471');
    for (let i = 0; i < 23; i++)
      for (const y of [70, 86])
        r(329 + 4 * i, y, 2, 2, on && (i + Math.floor(t * 5)) % 3 !== 0 ? branco : sombra);
    if (on) {
      tipo('19H', 362, 74, '#803348', 2);
      for (const x of [340, 399]) {
        r(x, 78, 7, 2, rosa);
        r(x + 2, 76, 3, 6, rosa);
      }
    }
    for (const x of [343, 391]) {
      r(x, 92, 12, 18, escuro);
      r(x + 1, 93, 10, 16, on ? '#b35a63' : mar);
      disco(x + 6, 98, 3, lamp);
      r(x + 3, 104, 6, 1, lamp);
    }
    for (const x of [360, 374]) janela(x, 94, 12, 20, on);
    r(328, 115, 90, 4, sombra);
    r(356, 115, 34, 2, led);
    r(351, 117, 44, 2, led);
    if (on) {
      halo(374, 73, 42, '#ff92452b');
      halo(370, 109, 20, '#ffbf4e3a');
    }
    if (festa)
      for (let i = 0; i < 6; i++) pessoa(336 + i * 12, 120 - (i % 2) * 2, [rosa, azul, menta][i % 3], t + i);
  }
  function folha(x: number, y: number, cor: string) {
    r(x - 9, y - 6, 19, 13, escuro);
    r(x - 8, y - 5, 17, 11, cor);
    for (let j = 0; j < 5; j++) {
      r(x - 8 + j * 2, y - 5 + j, 2, 1, sombra);
      r(x + 7 - j * 2, y - 5 + j, 2, 1, sombra);
    }
    r(x, y, 2, 1, sombra);
    halo(x, y, 17, cor + '44');
  }
  return (m: Cidade, t: number) => {
    grad(
      0,
      127,
      m.chuva
        ? ['#0b1637', '#28356a', '#635480', '#ae7585']
        : ['#101841', '#443c87', '#a95a97', '#f78979', '#ffc27d'],
    );
    for (let i = 0; i < 85; i++) {
      const x = (i * 137) % 432,
        y = (i * 83) % 62;
      r(x, y, 1, 1, S(i + t * 2) > 0.4 ? branco : '#938bc3');
      if (i % 13 === 0) {
        r(x - 1, y, 3, 1, branco);
        r(x, y - 1, 1, 3, branco);
      }
    }
    halo(277, 36, 43, '#ffe2a55c');
    disco(277, 36, 16, '#ffc899');
    disco(277, 35, 15, '#fff0c1');
    disco(271, 32, 3, '#ffdfa9');
    disco(280, 43, 2, '#ffdfa9');
    for (let i = 0; i < 12; i++) {
      const x = ((t * (1 + (i % 3) * 0.4) + i * 83) % 535) - 80,
        y = 22 + ((i * 17) % 52);
      for (let j = 0; j < 7; j++)
        r(
          x + j * 6,
          y - ((j * (i + 7)) % 4) * 2,
          19,
          2 + ((j * (i + 7)) % 4) * 2,
          '#b788c8' + (m.chuva ? '42' : '55'),
        );
      r(x - 9, y + 2, 68, 1, '#ffb4a472');
    }
    for (let k = 0; k < 2; k++)
      for (let x = 0; x < 432; x++) {
        let y = 82 + k * 10 + 8 * S(x / 22 + k) + 4 * S(x / 8) + 2 * S(x / 5);
        r(x, y, 1, 125 - y, k ? '#494878' : '#865885');
      }
    for (let i = 0; i < 26; i++) {
      const x = i * 17 - 5,
        y = 77 + ((i * 53) % 29);
      r(x, y, 17, 125 - y, '#303460');
      r(x + 4, y - 3, 8, 4, '#303460');
      janelas(x, y, 16, 122 - y, i, t);
    }
    for (const x of [124, 302]) {
      r(x, 62, 12, 62, mar);
      r(x + 3, 55, 6, 9, mar);
      r(x + 5, 41, 2, 16, sombra);
      r(x + 5, 40, 2, 2, S(t * 3) > 0 ? rosa : luz);
      janelas(x, 62, 11, 60, x, t);
    }
    for (let i = 0; i < 3; i++) {
      const x = 425 - ((t * 10 + i * 9) % 460),
        y = 39 + i * 4 + 3 * S(t + i);
      linha(x - 3, y + S(t * 4 + i) * 2, x, y + 1, escuro);
      linha(x, y + 1, x + 3, y + S(t * 4 + i) * 2, escuro);
    }
    grad(122, 62, ['#ab6582', '#3b538e', '#182f60', '#101e40']);
    for (let i = 0; i < 150; i++) {
      const x = (i * 71) % 432,
        y = 123 + ((i * 41) % 60);
      r(
        x + S(t * 2 + i) * 4,
        y,
        1 + (i % 9),
        1,
        x > 257 && x < 297 ? '#ffcb86a8' : i % 2 ? '#ffaaa05c' : '#80c6ff5e',
      );
    }
    for (const [x, w] of [
      [0, 147],
      [285, 147],
    ]) {
      r(x, 119, w, 30, escuro);
      r(x, 119, w, 4, '#6e6682');
      r(x, 124, w, 3, aço);
      for (let j = 0; j < 9; j++) {
        r(x + j * 17, 128, 14, 6, mar);
        r(x + j * 17 - 7, 136, 14, 6, '#252953');
        r(x + j * 17, 150, 12, 4, '#151c3d');
      }
    }
    for (const x of [6, 114, 317, 425]) arvore(x, 119, 4);
    casa(t, m.tela);
    cinema(t, m.energia, m.festa);
    arvore(0, 124, 6);
    arvore(428, 124, 6);
    for (const x of [135, 297]) poste(x, 120);
    for (const sign of [-1, 1]) {
      const pivot = 216 + sign * 72;
      const ponto = (i: number) => [pivot - sign * i * C(m.ponte * 0.91), 119 - i * S(m.ponte * 0.91)];
      for (let i = 0; i < 72; i++) {
        const [x, y] = ponto(i);
        r(x, y, 2, 7, escuro);
        r(x, y, 2, 2, '#9b8798');
        r(x, y + 3, 2, 1, '#4e547c');
        r(x, y - 8, 2, 1, escuro);
        if (i % 8 === 0) {
          r(x, y - 8, 2, 9, escuro);
          r(x, y - 8, 2, 2, luz);
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = ((t * 5 + 155 * i) % 510) - 44,
        y = 158 + i * 8 + S(t * 2 + i);
      r(x, y, 24, 3, escuro);
      r(x + 3, y + 3, 17, 2, escuro);
      r(x + 6, y - 5, 11, 5, mar);
      r(x + 8, y - 4, 5, 3, luz);
      r(x + 8, y - 9, 2, 4, escuro);
      r(x - 9, y + 5, 28, 1, '#78c2d36b');
    }
    if (m.ponte > 0.05) {
      const y = 149 - 13 * m.ponte + S(t * 2),
        x = 216;
      r(x - 21, y, 42, 6, escuro);
      r(x - 16, y + 5, 32, 3, escuro);
      r(x - 14, y - 10, 28, 10, '#c85e66');
      r(x - 10, y - 14, 17, 5, escuro);
      for (let j = 0; j < 5; j++) r(x - 12 + j * 5, y - 8, 3, 4, luz);
      r(x - 15, y - 11, 30, 2, branco);
      r(x + 2, y - 21, 2, 8, escuro);
      r(x + 2, y - 21, 8, 4, rosa);
      r(x - 21, y + 9, 42, 1, '#ffce8a70');
    }
    pessoa(117, 121, azul, t);
    pessoa(314, 121, rosa, t + 2);
    if (m.chuva)
      for (let i = 0; i < 110; i++) {
        const y = (t * 90 + i * 37) % 184,
          x = (i * 53 - y * 0.23 + 432) % 432;
        linha(x, y, x - 1, y + 4, '#afccff80');
      }
    if (m.festa)
      for (let j = 0; j < 3; j++) {
        const p = (t * 0.44 + j * 0.37) % 1,
          x = 140 + j * 72,
          y = 24 + (j % 2) * 15;
        for (let i = 0; i < 21; i++)
          if (p < 0.85)
            r(
              x + C((i * PI * 2) / 21) * 23 * p,
              y + S((i * PI * 2) / 21) * 23 * p + 15 * p * p,
              2,
              2,
              [azul, luz, rosa][j],
            );
      }
    if (m.viagem) {
      const { x, volta, status, queda } = m.viagem;
      const y = 110 + S(t * 14) * 2 + queda;
      if (queda < 62) folha(x, y, volta ? (status === 404 ? rosa : menta) : luz);
      if (queda >= 42)
        for (let i = 0; i < 10; i++)
          r(x + S(i * 6.8) * (queda - 42), 163 + (S(i * 5) * (queda - 42)) / 3, 2, 2, azul);
    }
  };
}
