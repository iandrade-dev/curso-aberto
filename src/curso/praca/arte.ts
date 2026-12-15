import { biblioteca } from './bastidores';
// A rua e o saguão têm a mesma escala. A posição das pessoas vem da atividade.
export type Plano = {
  lugar: 'rua' | 'sala' | 'cabine' | 'biblioteca';
  cor?: string;
  alvo: number;
  luz: boolean;
  lugares: number;
  faixa: string;
  som?: boolean;
};
export function desenhar(canvas: HTMLCanvasElement, plano: Plano, t: number, x: number, andando: boolean) {
  const c = canvas.getContext('2d')!;
  if (plano.lugar === 'biblioteca') return biblioteca(c, plano, t);
  const b = (x: number, y: number, w: number, h: number, k: string) => {
    c.fillStyle = k;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const letra = (txt: string, x: number, y: number, tam = 7, cor = claro) => {
    c.fillStyle = cor;
    c.textAlign = 'center';
    c.font = 'bold ' + tam + 'px monospace';
    c.fillText(txt, x, y, 96);
  };
  const escuro = '#0e1936',
    azul = '#284377',
    luz = '#ffbf72',
    claro = '#fff2c2',
    rosa = '#e55564',
    verde = '#50cbb7';
  const rua = plano.lugar === 'rua';
  const grad = c.createLinearGradient(0, 0, 0, 99);
  grad.addColorStop(0, '#142458');
  grad.addColorStop(0.74, rua ? '#80659a' : '#633e67');
  grad.addColorStop(1, '#ef946a');
  c.fillStyle = grad;
  c.fillRect(0, 0, 288, 126);
  for (let i = 0; i < 21; i++) {
    const y = 13 + ((i * 37) % 42);
    b(i * 15, y, 14, 68, '#203767');
    for (let j = 0; j < 12; j++)
      b(
        i * 15 + 2 + 4 * (j % 3),
        y + 3 + 5 * Math.floor(j / 3),
        2,
        3,
        (i * 17 + j) % 5 ? '#486197' : '#ffb488',
      );
  }
  function pessoa(px: number, py: number, cor: string, passo: number, chuva = false) {
    b(px - 6, py + 1, 14, 2, '#0c183888');
    b(px - 3 - passo, py - 4, 3, 6, escuro);
    b(px + 1 + passo, py - 4, 3, 6, escuro);
    b(px - 4, py - 10, 9, 7, cor);
    b(px - 2, py - 10, 2, 7, '#ffffff44');
    b(px - 3, py - 16, 7, 7, '#f3aa78');
    b(px - 4, py - 17, 8, 3, escuro);
    b(px - 4, py - 15, 3, 5, escuro);
    b(px + 2, py - 13, 1, 1, escuro);
    if (chuva) {
      b(px + 5, py - 22, 1, 16, escuro);
      b(px - 10, py - 21, 23, 3, luz);
      b(px - 7, py - 24, 17, 4, luz);
      b(px - 3, py - 25, 9, 5, claro);
    }
  }
  if (rua) {
    b(0, 85, 288, 41, '#263557');
    b(0, 88, 288, 4, '#415780');
    b(0, 112, 288, 2, '#6c6781');
    for (let i = 0; i < 60; i++)
      b((i * 47) % 288, 94 + ((i * 13) % 32), 4 + (i % 13), 1, i % 4 ? '#41567c' : '#c5908e');
    for (const [i, centro] of [41, 144, 247].entries()) {
      const y = i === 1 ? 34 : 45;
      b(centro - 34, y, 68, 89 - y, i === 1 ? '#b34a5d' : '#275271');
      b(centro - 35, y - 4, 70, 5, escuro);
      b(centro - 30, y + 4, 60, 13, escuro);
      letra(['PRAÇA', 'SALÃO', 'RAMPA'][i], centro, y + 13, 8);
      b(centro - 12, 66, 24, 23, escuro);
      b(centro - 9, 68, 18, 21, Math.abs(x - centro) < 7 ? claro : '#477293');
      b(centro, 68, 1, 21, escuro);
      for (let j = 0; j < 12; j++) {
        b(centro - 36 + j * 6, 61, 6, 6, j % 2 ? claro : i === 1 ? rosa : verde);
        b(centro - 35 + j * 6, 67, 4, 1, escuro);
      }
      for (let j = 0; j < 5; j++) b(centro - 12 + j, 93 + j * 3, 23 - j * 3, 1, '#ffcc8566');
    }
    for (let i = 0; i < 96; i++) {
      const y = (i * 71 + t * 85) % 121;
      b((i * 37 - y / 4 + 288) % 288, y, 1, 3, '#96d5ff80');
    }
    pessoa(x, 104, plano.som ? verde : rosa, andando ? Math.round(Math.sin(t * 19) * 2) : 0, true);
    if (plano.som) {
      b(x - 22, 91, 13, 13, escuro);
      b(x - 20, 93, 9, 9, azul);
      b(x - 18, 95, 5, 5, escuro);
      b(x - 22, 104, 17, 2, luz);
      b(x - 20, 106, 3, 2, escuro);
      b(x - 12, 106, 3, 2, escuro);
    }
  } else {
    const cabine = plano.lugar === 'cabine';
    b(0, 5, 288, 121, escuro);
    b(11, 10, 266, 89, azul);
    for (let j = 0; j < 4; j++) b(0, 96 + j * 8, 288, 8, ['#a1595e', '#7c4661', '#482e50', '#34233f'][j]);
    for (let j = 0; j < 24; j++)
      b(5 + j * 12, 12 + 8 * Math.sin((j * Math.PI) / 23), 4, 4, (j + Math.floor(t * 2)) % 4 ? luz : claro);
    b(74, 29, 140, 57, '#111632');
    b(78, 33, 132, 48, plano.luz ? claro : '#314c7a');
    letra(plano.faixa, 144, 60, 11, plano.luz ? escuro : claro);
    for (let i = 0; i < 6; i++) {
      const w = 6 + (5 - i) * 2;
      for (const px of [i * 10, 288 - i * 10 - w]) b(px, 26, w, 69, i % 2 ? '#a13959' : '#dd5363');
    }
    if (cabine) {
      b(55, 77, 178, 36, '#632f50');
      b(55, 77, 178, 4, luz);
      for (let i = 0; i < 9; i++) b(60 + 19 * i, 85, 14, 23, '#ad4a58');
      b(101, 64, 31, 13, '#152448');
      b(104, 67, 25, 7, verde);
      pessoa(x, 112, verde, andando ? Math.round(Math.sin(t * 19) * 2) : 0);
    } else {
      for (let i = 0; i < 12; i++) {
        const px = 35 + (i % 6) * 43,
          py = 91 + Math.floor(i / 6) * 23;
        if (i < plano.lugares) pessoa(px, py + 3, [verde, luz, rosa][i % 3], 0);
        b(px - 11, py - 3, 22, 14, escuro);
        b(px - 9, py - 4, 18, 12, i < plano.lugares ? '#9b4059' : '#d8615c');
        b(px - 8, py - 4, 16, 2, '#ffa275');
      }
    }
  }
}
