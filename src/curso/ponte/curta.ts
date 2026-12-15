// A projeção usa o mesmo céu da cidade. O avião dobra as asas ao fazer a curva.
export function curta(canvas: HTMLCanvasElement, t: number) {
  const c = canvas.getContext('2d')!;
  const r = (x: number, y: number, w: number, h: number, cor: string) => {
    c.fillStyle = cor;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const cor = c.createLinearGradient(0, 0, 0, 144);
  cor.addColorStop(0, '#171442');
  cor.addColorStop(0.55, '#874686');
  cor.addColorStop(1, '#ff994b');
  c.fillStyle = cor;
  c.fillRect(0, 0, 360, 144);
  for (let i = 0; i < 100; i++)
    r((i * 37) % 360, (i * 53) % 95, 1, 1, Math.sin(t + i) > 0.7 ? '#fff7bf' : '#bb9dcd');
  for (let i = -23; i <= 23; i++) {
    const d = Math.floor(Math.sqrt(529 - i * i));
    r(242 - d, 48 + i, 2 * d + 1, 1, '#ffe4a1');
  }
  for (let k = 0; k < 3; k++)
    for (let x = 0; x < 360; x++) {
      const a = x + t * (k + 1) * 13,
        y = 91 + 18 * k + 9 * Math.sin(a / 35 + k) + 7 * Math.sin(a / 13) + 3 * Math.sin(a / 5);
      r(x, y, 1, 75, ['#724b80', '#393968', '#101e43'][k]);
    }
  const ponto = (v: number) => [180 + 145 * Math.sin(v * 0.75), 68 + 29 * Math.sin(v * 1.5)];
  for (let i = 1; i < 39; i++) {
    const [x, y] = ponto(t - i * 0.048);
    r(x, y, i < 10 ? 2 : 1, 1, i < 18 ? '#ffdf88' : '#fdbe8655');
  }
  const [x, y] = ponto(t),
    dx = Math.cos(t * 0.75),
    dy = Math.cos(t * 1.5);
  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.rotate(Math.atan2(44 * dy, 109 * dx));
  c.scale(1, Math.max(0.24, Math.abs(dx)));
  for (let i = 0; i < 30; i++) {
    const h = Math.round((30 - i) * 0.38);
    r(i - 13, -h, 1, h + 1, '#fff5d6');
    r(i - 13, 1, 1, h, '#8ad2ff');
    if (i > 4) r(i - 13, -h * 0.3, 1, Math.ceil(h * 0.36), '#bdaada');
  }
  c.restore();
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 13; i++) {
      const x = 16 + i * 28 + j * 12,
        y = 137 + j * 9 + 2 * Math.sin(t + i);
      r(x - 9, y - 4, 19, 12, '#080f2b');
      r(x - 6, y - 10, 13, 10, '#080f2b');
      r(x - 5, y - 11, 10, 1, '#96688e');
    }
}
