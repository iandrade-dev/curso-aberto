// Todos os fragmentos visuais vêm do roteiro. Os campos do aluno só fornecem números.
export type Controle = {
  nome: string;
  opcoes?: string[];
  links?: string[];
  min?: number;
  max?: number;
  inicio: number;
  unidade?: string;
  campo?: boolean;
};
export const faixa = (nome: string, min: number, max: number, inicio: number, unidade = ''): Controle => ({
  nome,
  min,
  max,
  inicio,
  unidade,
});
export const escolher = (nome: string, ...opcoes: string[]): Controle => ({ nome, opcoes, inicio: 0 });
export const numero = (nome: string): Controle => ({ nome, inicio: NaN, campo: true });
export const ligar = (nome: string): Controle => ({ nome, inicio: 0 });
export type Cena = {
  historia: string;
  pedido: string;
  ferramentas: Controle[];
  desenhar: (...valores: number[]) => { imagem: string; resumo: string; dica: string; pronto: boolean };
  fundo?: 'horta' | 'bancada' | 'cinema' | 'radio';
};
export type Roteiros = Record<string, (solo: boolean) => Cena>;
export const quadro = (imagem: string, resumo: string, dica: string, pronto = false) => ({
  imagem,
  resumo,
  dica,
  pronto,
});
export const cor = ['#79c7ff', '#ffba76', '#73e2c1', '#ff8492', '#fff1ce', '#12254a'];
export const repetir = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('');
export const bloco = (x: number, y: number, w: number, h: number, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
export const svg = (conteudo: string) =>
  `<svg aria-hidden="true" viewBox="0 0 160 80" shape-rendering="crispEdges">${conteudo}</svg>`;
export const entrar = (s: string, classe = 'cair') => `<g class="${classe}">${s}</g>`;
export const painel = (...linhas: string[]) =>
  `<div class="visor">${linhas.map((l) => '<div>' + l + '</div>').join('')}</div>`;
export const barras = (linhas: [string, number, string][]) =>
  painel(
    ...linhas.map(
      ([nome, n, valor], i) =>
        `<div class="medida">${nome}<b>${valor}</b></div><i style="width:${n}%;background:${cor[i]}"></i>`,
    ),
  );
const estudio =
  bloco(0, 0, 160, 80, '#18294bd9') +
  bloco(0, 62, 160, 18, '#98605a') +
  bloco(0, 61, 160, 3, '#f9b578') +
  repetir(9, (i) => bloco((i * 23) % 160, 66 + (i % 3) * 5, 14, 1, '#ad7561')) +
  bloco(16, 67, 128, 3, '#532f48') +
  [6, 145].map((x) => bloco(x, 8, 9, 52, '#233656') + bloco(x, 8, 2, 52, '#3d6082')).join('') +
  repetir(16, (i) => bloco(5 + i * 10, 3, 3, 2, i % 3 ? '#f6bd6b' : '#ffecb3'));
export const papel = (dobra: number, carga: number, queda: boolean, zoom = 0, distancia = 15) =>
  svg(
    estudio +
      `<g transform="translate(80 39) scale(${1 + zoom / 100}) translate(-80 -39)">` +
      [26 - (distancia - 15) * 2, 113 + (distancia - 15) * 2]
        .map(
          (x) =>
            bloco(x, 45, 21, 25, '#673b61') +
            bloco(x, 45, 18, 22, '#d16b58') +
            bloco(x, 45, 21, 4, cor[1]) +
            bloco(x + 3, 52, 2, 13, '#ed9662') +
            repetir(
              3,
              (j) => bloco(x, 50 + j * 6, 20, 1, '#813951') + bloco(x + 11, 51 + j * 6, 8, 4, cor[4]),
            ),
        )
        .join('') +
      bloco(26, 70, 108, 6, cor[1]) +
      repetir(31, (i) => bloco(35 + i * 3, 70, 1, i % 5 ? 2 : 4, '#743655')) +
      entrar(
        (queda
          ? '<path d="M29 43 H46 L74 63 H86 L114 43 H131" fill="none" stroke="#fff9dc" stroke-width="3"/>'
          : bloco(29, dobra ? 39 : 42, 102, dobra ? 6 : 3, cor[4]) +
            (dobra ? repetir(17, (i) => bloco(29 + i * 6, 40, 3, 5, '#92b9dc')) : '')) +
          repetir(carga, (i) => {
            const y = (queda ? 57 : dobra ? 33 : 36) - 6 * i;
            return bloco(72, y, 16, 6, '#882f54') + bloco(72, y, 16, 4, cor[3]) + bloco(74, y, 10, 1, cor[4]);
          }),
        queda ? 'ceder' : 'cair',
      ) +
      '</g>',
  );
