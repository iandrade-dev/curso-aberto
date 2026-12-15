// Bia usa o mesmo tamanho de retrato da Nina. Os dois falam em momentos diferentes.
export function bia(canvas: HTMLCanvasElement, t: number) {
  const ctx = canvas.getContext('2d')!;
  const cores: Record<string, string> = {
    h: '#542d45',
    l: '#b34f44',
    c: '#ef9055',
    p: '#d38a64',
    s: '#984555',
    o: '#301f3b',
    a: '#fcc166',
    w: '#fff3d2',
    v: '#b64a42',
  };
  const linhas = [
    '   hhh  hh    ',
    '  hllhhhhhhh  ',
    ' hclhllclllhh ',
    ' hlhllccccclh ',
    '  hllppppplhh ',
    ' hhppssppssh  ',
    ' hlppwwppwwh  ',
    ' hlppwoppwoh  ',
    ' happpppppph  ',
    ' hhpsppsspph  ',
    '  hhpppppph   ',
    '   haassahh   ',
    '  vaaawwaavv  ',
    '  vawwwwwaav  ',
  ];
  if (t % 4.2 > 4) {
    linhas[6] = ' hlpppppppph  ';
    linhas[7] = ' hlppooppooh  ';
  }
  if (t < 2.8 && Math.cos(17 * t) < 0) linhas[9] = ' hhpsppwwpph  ';
  ctx.clearRect(0, 0, 14, 14);
  linhas.forEach((linha, y) =>
    [...linha].forEach((k, x) => {
      if (cores[k]) {
        ctx.fillStyle = cores[k];
        ctx.fillRect(x, y, 1, 1);
      }
    }),
  );
}
