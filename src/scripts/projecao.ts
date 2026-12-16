import { praca } from './cinema-cena';

// A posição do pacote e o que aparece em cada tela vêm da ação do aluno.
export type Quadro = {
  tipo: string;
  rotulos: string[];
  valores: string[];
  origem?: number;
  destino?: number;
  volta?: boolean;
  aceso?: boolean;
  cor?: string;
};
export function projetor() {
  const fundo = document.createElement('canvas');
  fundo.width = 360;
  fundo.height = 144;
  return (canvas: HTMLCanvasElement, q: Quadro, t: number, idade: number) => {
    const c = canvas.getContext('2d')!;
    const tinta = '#071631',
      azul = '#72c6ff',
      luz = '#ffe3a4',
      verde = '#72e4bd',
      rosa = '#ff9480',
      papel = '#fff2d7';
    function r(x: number, y: number, w: number, h: number, cor: string) {
      c.fillStyle = cor;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    }
    function letra(s: string, x: number, y: number, tam: number, cor = papel, max = 90) {
      c.textAlign = 'center';
      c.font = 'bold ' + tam + 'px monospace';
      c.fillStyle = cor;
      c.fillText(s, Math.round(x), Math.round(y), max);
    }
    praca(fundo, t, true);
    c.imageSmoothingEnabled = false;
    c.drawImage(fundo, 0, 0);
    const p = Math.min(idade / 1.25, 1);
    if (q.tipo === 'cartaz') {
      const cor = q.cor || luz;
      r(106, 39, 144, 58, q.aceso ? '#0a1830' : papel);
      letra(q.valores[0], 178, 58 - 5 * (1 - p) ** 3, 12, q.aceso ? cor : tinta, 139);
      letra(q.valores[1], 178, 73, 9, q.aceso ? papel : tinta);
      letra(q.valores[2] || '', 178, 88, 8, q.aceso ? verde : tinta, 136);
      return;
    }
    if (q.tipo === 'filme') {
      r(0, 35, 360, 79, tinta);
      for (let i = -1; i < 32; i++)
        for (const y of [38, 105]) r(i * 12 + (Math.round(24 * p) % 12), y, 7, 5, papel);
      q.valores.forEach((v, j) => {
        const x = 10 + 115 * j,
          ativo = q.destino === j;
        r(x, 47, 109, 54, ativo ? luz : '#405880');
        r(x + 2, 49, 105, 50, ativo ? '#1d4273' : '#16294c');
        letra(q.rotulos[j], x + 54, 62, 9, ativo ? luz : azul);
        letra(v, x + 54, 86, 16, ativo ? papel : azul);
      });
      return;
    }
    r(0, 118, 360, 26, '#61415c');
    r(0, 118, 360, 4, '#b07467');
    const pos = q.valores.length === 3 ? [57, 180, 303] : [66, 294];
    for (let j = 0; q.tipo !== "local" && j < pos.length - 1; j++) {
      const x = pos[j] + 45;
      r(x, 85, pos[j + 1] - pos[j] - 90, 6, tinta);
      for (let k = x; k < pos[j + 1] - 45; k += 8) r(k, 87, 4, 2, azul);
    }
    q.valores.forEach((valor, j) => {
      const x = pos[j],
        fone = q.rotulos[j].includes('Celular'),
        w = fone ? 34 : 52;
      const entrada = (q.volta ? q.origem : q.destino) === j && q.origem !== undefined && p < 1;
      const v = entrada ? '…' : valor;
      const falha = /404|parado|offline|sem |erro|vazio|ausente/i.test(v);
      if (!fone) {
        r(x - 8, 109, 16, 11, '#7391af');
        r(x - 24, 119, 48, 4, tinta);
      }
      r(x - w, fone ? 29 : 49, w * 2, fone ? 96 : 64, tinta);
      r(x - w + 4, fone ? 36 : 53, w * 2 - 8, fone ? 81 : 55, '#193865');
      r(x - w + 4, fone ? 36 : 53, w * 2 - 8, 15, '#315580');
      letra(q.rotulos[j], x, fone ? 47 : 64, 10, papel, w * 2 - 12);
      if (!falha && v !== '—' && !entrada) {
        if (fone) {
          r(x - 23, 53, 46, 36, '#10234a');
          r(x - 17, 59, 34, 4, luz);
          r(x - 17, 67, 22, 2, azul);
          for (let k = 0; k < 8; k++) r(x - 20 + k * 5, 79 + Math.sin(t * 3 + k) * 3, 4, 6, verde);
        } else if (q.tipo === 'git' || q.rotulos[j] === 'GitHub' || q.rotulos[j] === 'Commit') {
          r(x - 21, 77, 42, 2, azul);
          for (let k = -1; k <= 1; k++) {
            r(x + k * 18 - 4, 74, 8, 8, tinta);
            r(x + k * 18 - 2, 76, 4, 4, k === 1 ? verde : luz);
          }
        } else if (q.rotulos[j] === 'Servidor' || q.rotulos[j] === 'Vercel') {
          for (let k = 0; k < 3; k++) {
            r(x - 16, 70 + k * 6, 32, 5, tinta);
            r(x - 13, 71 + k * 6, 4, 3, Math.floor(t * 3) % 3 === k ? luz : verde);
            r(x - 4, 72 + k * 6, 15, 1, azul);
          }
        } else if (q.rotulos[j] === 'Navegador') {
          r(x - 15, 70, 30, 17, tinta);
          r(x - 13, 72, 26, 3, azul);
          r(x - 10, 78, 20, 2, papel);
          r(x - 10, 82, 12, 1, papel);
        } else {
          r(x - 10, 72, 20, 12, '#db8b5c');
          r(x - 10, 70, 9, 4, luz);
          r(x - 11, 76, 22, 9, luz);
        }
      } else if (falha) letra('!', x, 83, 14, rosa);
      letra(v, x, 99, 10, falha ? rosa : verde, w * 2 - 12);
      r(x + w - 12, fone ? 119 : 109, 5, 2, falha ? rosa : verde);
    });
    if (q.origem !== undefined && q.destino !== undefined && p < 1) {
      const a = pos[q.origem],
        b = pos[q.destino],
        u = q.volta ? 1 - Math.abs(2 * p - 1) : p;
      const x = a + (b - a) * u + (a === b ? Math.sin(p * Math.PI * 2) * 33 : 0),
        y = 74 - 47 * Math.sin(Math.PI * (a === b ? p : u));
      r(x - 10, y - 7, 21, 15, tinta);
      r(x - 8, y - 5, 17, 11, q.volta && p > 0.5 ? verde : luz);
      r(x - 6, y - 3, 12, 2, tinta);
      r(x - 6, y + 1, 7, 2, tinta);
    }
  };
}
