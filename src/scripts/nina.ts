export function retrato(canvas: HTMLCanvasElement, tempo: number) {
  const ctx = canvas.getContext('2d')!;
  const cores: Record<string, string> = {
    h: '#291e39',
    c: '#61425c',
    p: '#eba17f',
    s: '#bd6867',
    a: '#6cb8ff',
    b: '#eaf1fb',
    v: '#265d96',
  };
  const pixels = [
    '     hhhhh    ',
    '   hhcccchhh  ',
    '  hhccchhhhhh ',
    '  hchhhppphhh ',
    '  hhppppppphh ',
    '  hhbbbpbbbhh ',
    '  hpbhbpbhbhh ',
    '  hpppppppphh ',
    '  hhpspppsphh ',
    '  hhhppssphhh ',
    ' hhhhhppphhhhh',
    '  hhvaasaavhh ',
    '   vaabbbaav  ',
    '  vaaabbbaaav ',
  ];
  if (tempo % 4.3 > 4.1) pixels[6] = '  hpbbbpbbbhh ';
  if (tempo < 2.3 && Math.sin(tempo * 19) > 0) pixels[9] = '  hhhpphhphhh ';
  pixels.forEach((row, y) =>
    [...row].forEach((key, x) => {
      if (cores[key]) {
        ctx.fillStyle = cores[key];
        ctx.fillRect(x, y, 1, 1);
      }
    }),
  );
}
