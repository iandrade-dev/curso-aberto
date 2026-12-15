// Palco original em pixels. A luz do projetor acompanha a sessão da praça.
export function praca(canvas: HTMLCanvasElement, t: number, filme: boolean) {
  const c = canvas.getContext('2d')!;
  const r = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  function disco(x: number, y: number, raio: number, cor: string) {
    for (let i = -raio; i <= raio; i++) {
      const d = Math.floor(Math.sqrt(raio * raio - i * i));
      r(x - d, y + i, 2 * d + 1, 1, cor);
    }
  }
  const sombra = '#091731',
    ceu = '#77c2ff',
    luz = '#ffd889',
    verde = '#59c7b5',
    rosa = '#ff907e';
  const grad = c.createLinearGradient(0, 0, 0, 94);
  grad.addColorStop(0, filme ? '#0e183c' : '#1a3169');
  grad.addColorStop(0.57, filme ? '#294683' : '#8666ac');
  grad.addColorStop(1, filme ? '#75487e' : '#ff9678');
  c.fillStyle = grad;
  c.fillRect(0, 0, 360, 144);
  for (let i = 0; i < 92; i++) {
    const x = (i * 139) % 360,
      y = (i * i * 87) % 53;
    r(x, y, 1, 1, Math.sin(i + t * 2) > 0.35 ? '#fff8ca' : '#95a9db');
  }
  disco(278, 27, 16, '#ffdfac21');
  disco(278, 27, 12, '#ffe8b52b');
  disco(278, 27, 9, '#ffedc4');
  for (let j = 0; j < 5; j++) {
    let x = ((j * 96 + t * 1.2) % 450) - 65,
      y = 30 + (j % 3) * 10;
    r(x, y, 64, 2, '#ffb7ba42');
    r(x + 14, y - 3, 25, 3, '#ffb7ba42');
  }
  for (let i = 0; i < 26; i++) {
    const x = i * 15,
      y = 56 + ((i * 29) % 23);
    r(x, y, 15, 45, '#373763');
    r(x + 4, y - 3, 4, 4, '#373763');
    for (let j = 0; j < 5; j++)
      r(x + 3 + (j % 2) * 6, y + 4 + Math.floor(j / 2) * 7, 3, 4, (i + j) % 3 ? '#524c78' : '#ffc18d');
  }
  r(0, 94, 360, 50, '#283960');
  for (let i = 0; i < 168; i++)
    r((i * 79) % 360, 98 + ((i * 31) % 46), 3 + (i % 8), 1, i % 2 ? '#41517a' : '#1a3055');
  for (const x of [4, 43, 303, 354]) {
    r(x - 4, 61, 8, 45, sombra);
    for (let j = 0; j < 6; j++) {
      const dx = x - 25 + j * 10,
        y = 45 + Math.abs(j - 3) * 7 + (x % 7);
      disco(dx, y, 19, '#0c2241');
      disco(dx, y - 5, 16, '#15405a');
      disco(dx, y - 9, 11, '#236376');
      for (let k = 0; k < 8; k++) r(dx - 10 + k * 3, y - 18 + ((k * 5) % 9), 3, 2, '#488686');
    }
  }
  for (let i = 0; i < 360; i++) {
    const y = 3 + 25 * Math.abs(Math.sin((i * Math.PI) / 180));
    r(i, y, 1, 1, sombra);
    if (i % 15 === 6) {
      r(i, y, 1, 4, sombra);
      disco(i, y + 5, 5, '#ffd47925');
      r(i - 1, y + 3, 3, 4, luz);
      r(i, y + 4, 1, 2, '#fff8d8');
    }
  }
  for (const x of [105, 247]) r(x, 45, 4, 64, sombra);
  r(103, 36, 150, 65, sombra);
  r(106, 39, 144, 58, filme ? '#9be7f7' : '#fac3a0');
  // Cartaz e projeção compartilham a mesma paisagem de montanhas.
  c.save();
  c.beginPath();
  c.rect(106, 39, 144, 58);
  c.clip();
  disco(209, 61, 14, '#fff3c7');
  for (let k = 0; k < 3; k++)
    for (let x = 106; x < 250; x++) {
      const y = 67 + k * 10 + Math.floor(8 * Math.sin((x + (filme ? t * 5 : 0) + k * 80) / 13));
      r(x, y, 1, 35, ['#9373a4', '#48518d', '#243362'][k]);
    }
  const bx = filme ? 100 + ((t * 18 + 57) % 160) : 149;
  for (let i = 0; i < 3; i++) {
    r(bx + i * 2, 55 - i, 16 - i * 4, 1, sombra);
    r(bx + i * 2, 56 + i, 16 - i * 4, 1, sombra);
  }
  r(bx + 1, 52, 3, 6, sombra);
  r(bx + 6, 52, 4, 1, sombra);
  r(bx + 8, 52, 2, 12, sombra);
  r(bx + 9, 54, 3, 1, '#fffbe1');
  c.restore();
  if (filme) {
    c.fillStyle = '#fff8c83d';
    c.beginPath();
    c.moveTo(285, 100);
    c.lineTo(106, 39);
    c.lineTo(106, 97);
    c.fill();
  }
  r(278, 100, 24, 6, sombra);
  r(283, 90, 17, 12, '#355178');
  r(280, 93, 4, 6, filme ? luz : ceu);
  for (const x of [288, 296]) {
    disco(x, 87, 5, sombra);
    disco(x, 87, 3, '#7285a8');
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 7; i++) {
      const x = 95 + i * 25 + j * 9,
        y = 105 + 18 * j;
      r(x, y + 8, 16, 3, sombra);
      r(x, y + 2, 2, 15, sombra);
      r(x + 14, y + 2, 2, 15, sombra);
      if (filme) {
        disco(x + 8, y - 1 + Math.round(Math.sin(t * 2 + i)), 5, sombra);
        r(x + 3, y + 2, 10, 9, '#313759');
      }
      r(x, y + 3, 16, 6, (i + j) % 2 ? '#924e63' : '#526399');
      r(x, y + 3, 16, 1, (i + j) % 2 ? rosa : ceu);
    }
  function pessoa(x: number, y: number, camisa: string, nina: boolean) {
    const salto = Math.round(Math.sin(t * 2 + x));
    r(x - 10, y, 22, 2, '#081331aa');
    r(x - 5, y - 7, 4, 7, sombra);
    r(x + 2, y - 7, 4, 7, sombra);
    r(x - 6, y - 18 + salto, 13, 12, camisa);
    r(x - 5, y - 29 + salto, 12, 12, '#f1ab80');
    r(x - 7, y - 31 + salto, 15, 6, '#311e38');
    r(x - 7, y - 26 + salto, 4, nina ? 12 : 6, '#311e38');
    r(x - 2, y - 23 + salto, 2, 2, sombra);
    r(x + 4, y - 23 + salto, 2, 2, sombra);
    if (nina) {
      r(x - 4, y - 24 + salto, 11, 1, ceu);
      r(x - 10, y - 15, 20, 10, '#5c759f');
      r(x - 2, y - 12, 4, 3, ceu);
    } else {
      r(x - 7, y - 31 + salto, 15, 3, rosa);
      r(x - 9, y - 29 + salto, 15, 2, rosa);
      r(x - 7, y - 18, 6, 10, sombra);
      r(x - 6, y - 17, 4, 7, ceu);
    }
  }
  pessoa(63, 125, ceu, true);
  pessoa(301, 128, verde, false);
  for (let i = 0; i < 13; i++) disco(9 + i * 30, 146 + (i % 3) * 3, 8 + (i % 4) * 3, '#0d2342');
}
