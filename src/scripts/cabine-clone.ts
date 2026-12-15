import { praca } from './cinema-cena';

const passos = [
  [
    'VS Code',
    'Abrir o editor',
    'Aqui você escreve e salva os arquivos. A pasta do cinema ainda está no GitHub.',
  ],
  ['Git', 'Ver o histórico', 'O Git registra versões. Cada ponto na linha representa um registro.'],
  [
    'Node.js',
    'Ligar o servidor de exemplo',
    'O Node.js executa o programa que vai entregar o cartaz ao navegador na aula do servidor local.',
  ],
  [
    'Terminal',
    'Executar no exemplo',
    'git version 2.x\nv24.x\nOs números na sua máquina podem ser diferentes.',
  ],
  ['GitHub · nina / cinema-na-praca', 'Code ▾', 'Local → HTTPS'],
  [
    'GitHub · Code → HTTPS',
    'Copiar no exemplo',
    'Endereço da Nina copiado na simulação. Na sua conta, use o botão ao lado da URL.',
  ],
  ['VS Code · Paleta de comandos', 'Git: Clone', 'Cole a URL que copiou do seu repositório.'],
  [
    'VS Code · Destino',
    'Clonar em Documentos',
    'A cópia chegou ao computador. O projeto original continua no GitHub.',
  ],
  [
    'VS Code · cinema-na-praca',
    'Abrir README.md',
    '# cinema-na-praca\nVocê abriu a apresentação na cópia local.',
  ],
  [
    'Terminal · cinema-na-praca',
    'Executar git status',
    'On branch main\nworking tree clean\nNenhuma alteração pendente.',
  ],
];
export function painel(etapa: number) {
  const [nome, acao] = passos[etapa] || passos[9];
  return `<canvas width="240" height="125" data-maquina aria-hidden="true"></canvas><div class="web-computador"><small>Simulação · ${nome}</small><div data-saida aria-live="polite"></div><button type="button" class="sec" data-acao="ensaiar">${acao}</button></div>`;
}
export function ensaio(raiz: HTMLElement, n: number, ativo: boolean) {
  const etapa = Math.min(n, 9);
  const projeto = 'https://github.com/nina/cinema-na-praca.git';
  const inicio = [
    'Editor fechado',
    'Projeto → histórico',
    'Programa → navegador',
    'git --version\nnode --version',
    'README.md',
    projeto,
    'Digite o nome do comando',
    'Documentos /',
    '▸ cinema-na-praca',
    'git status',
  ];
  const [, acao, resultado] = passos[etapa];
  raiz.querySelector('[data-saida]')!.textContent = ativo
    ? resultado + (etapa === 4 || etapa === 6 ? '\n' + projeto : '')
    : inicio[etapa];
  raiz.querySelector('[data-acao="ensaiar"]')!.textContent = ativo ? 'Repetir do início' : acao;
}
export function criarCabine() {
  const fundo = document.createElement('canvas');
  fundo.width = 360;
  fundo.height = 144;
  return (canvas: HTMLCanvasElement, n: number, t: number, ativo: boolean) => {
    const c = canvas.getContext('2d')!;
    c.imageSmoothingEnabled = false;
    praca(fundo, t, true);
    c.drawImage(fundo, 0, 0, 240, 96);
    const tinta = '#091933',
      azul = '#73bfff',
      luz = '#ffe2a0',
      verde = '#61d7b9',
      rosa = '#ff9583';
    function r(x: number, y: number, w: number, h: number, cor: string) {
      c.fillStyle = cor;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    }
    function folha(x: number, y: number) {
      r(x, y, 15, 19, tinta);
      r(x + 1, y + 1, 13, 17, '#fff2cf');
      for (let j = 0; j < 3; j++) r(x + 3, y + 4 + j * 4, 9 - j, 2, '#536c98');
    }
    function pasta(x: number, y: number) {
      r(x, y, 12, 4, luz);
      r(x, y + 3, 28, 16, '#dd8056');
      r(x - 1, y + 7, 30, 12, '#f7b55b');
      r(x - 1, y + 7, 30, 2, luz);
    }
    function monitor(x: number, label: string) {
      r(x + 35, 88, 12, 12, '#526a8c');
      r(x + 24, 99, 34, 3, tinta);
      r(x, 32, 82, 60, tinta);
      r(x + 3, 35, 76, 52, '#193760');
      r(x + 3, 35, 76, 12, '#34547c');
      c.font = 'bold 8px monospace';
      c.fillStyle = '#fff3de';
      c.fillText(label, x + 8, 44);
      r(x + 72, 89, 4, 1, verde);
    }
    r(0, 95, 240, 30, '#684659');
    r(0, 95, 240, 3, '#be7861');
    r(0, 115, 240, 10, '#35283f');
    for (let k = 0; k < 3; k++) for (let j = 0; j < 12; j++) r(95 + j * 4, 104 + k * 3, 3, 2, '#ad9db2');
    const p = Math.min(t / 1.4, 1),
      flutua = Math.round(1.5 * Math.sin(t * 3));
    monitor(9, 'GitHub');
    monitor(149, 'Computador');
    pasta(35, 56 + flutua);
    if (n < 4) {
      if (!ativo) {
        r(164, 60, 46, 3, azul);
        r(164, 68, Math.round(18 + 8 * Math.sin(t * 2)), 2, verde);
      } else if (n === 0) {
        r(155, 49, 17, 36, tinta);
        for (let j = 0; j < 4; j++)
          r(177, 53 + 7 * j, Math.round(p * (37 - j * 4)), 3, [rosa, verde, azul, luz][j]);
      } else if (n === 1) {
        r(162, 66, Math.round(55 * p), 2, azul);
        for (let j = 0; j < 3; j++) if (p >= j / 3) r(161 + j * 25, 63, 8, 8, verde);
      } else if (n === 2) {
        r(160, 54, 17, 26, tinta);
        r(201, 54, 18, 26, azul);
        r(177 + ((t * 20) % 22), 65, 4, 4, luz);
      } else
        for (let j = 0; j < 4; j++)
          r(162, 54 + j * 7, Math.round(p * (j % 2 ? 27 : 44)), 3, j % 2 ? verde : azul);
    } else {
      const copia = n > 7 || (n === 7 && ativo);
      if (copia && (n > 7 || p === 1)) pasta(176, 55);
      if (n === 7 && ativo && p < 1) folha(43 + 140 * p, 52 - 25 * Math.sin(Math.PI * p));
      if (n === 8 && ativo) folha(183, 49);
      if (n === 9 && ativo) for (let k = 0; k < 4; k++) r(202 + k * 3, 66 - k * 3, 4, 4, verde);
      if (!copia) {
        const x = n >= 6 ? 162 : 21;
        r(x, 76, 56, 6, tinta);
        r(x + 2, 78, Math.round(51 * (ativo ? p : 0.25)), 2, verde);
        if (n === 5 && ativo) folha(61, 51 + flutua);
      }
    }
  };
}
