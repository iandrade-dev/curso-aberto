import { caso, escolha, tela } from './cena';
import { desenhar } from '../praca/arte';

const celular = 'Celular',
  pc = 'GitHub',
  usb = 'Pendrive';
const primeiro = '16h10 · Primeira versão',
  segundo = '16h40 · Correção';
export const versaoOriginal = (versao: string) => versao === primeiro;
export const horario = (versao: string) => (!versao ? '2 versões' : versaoOriginal(versao) ? '17h' : '20h');
const linkProjeto = 'github.com/bia/cine-jardim';
const linkPerfil = 'github.com/bia';

export function repositorio(solo: boolean) {
  if (!solo) return caso('Como guardar duas versões do mesmo cartaz', [], () => tela('', false, '', ''));
  return caso(
    'Bia quer rever o cartaz do Cine Jardim antes da correção. Encontre a primeira versão no histórico e envie o link do projeto.',
    [
      { ...escolha('Escolha uma fonte', celular, pc, usb), valor: '' },
      { ...escolha('Histórico · abra uma versão', segundo, primeiro), valor: '' },
      { ...escolha('Qual link abre o projeto de Bia?', linkPerfil, linkProjeto), valor: '' },
    ],
    (fonte, versao, url) => {
      if (!fonte) return tela('Cabine de projeção · simulação', false, 'Abra uma das cópias na bancada.', '');
      if (fonte !== pc)
        return tela(
          (fonte === usb ? 'copia.zip · index.html e cartaz.jpg' : 'Mensagem · cartaz.jpg') +
            '\nEm projeção · 17h',
          false,
          fonte === usb
            ? 'Este ZIP tem os arquivos de um único momento. Procure onde ficaram registradas as mudanças.'
            : 'A foto mostra um horário. Só o histórico permite conferir em que ordem os cartazes foram salvos.',
          '',
        );
      return tela(
        'Perfil · bia\nProjeto · cine-jardim' +
          (versao ? '\nEm projeção · ' + horario(versao) : '\n2 versões salvas'),
        versao === primeiro && url === linkProjeto,
        !versao
          ? 'Aqui estão os dois commits de Bia. Qual deles guarda o cartaz anterior à mudança?'
          : versao !== primeiro
            ? 'A sessão das 20h já inclui a correção. Abra o registro anterior para ver como o cartaz estava.'
            : url === linkPerfil
              ? 'Esse link abre o perfil de Bia. Procure o endereço que também inclui o nome do projeto.'
              : 'A primeira versão anunciava a sessão das 17h. Qual endereço permite consultar as duas versões?',
        'Bia encontrou o cartaz das 17h. O link abre o repositório, onde ela também pode consultar a correção das 20h.',
      );
    },
  );
}

export function letreiro(nome: string) {
  const placa = document.createElement('div');
  placa.className = 'letreiro';
  const titulo = document.createElement('strong');
  titulo.textContent = nome;
  const hora = document.createElement('span');
  placa.append(titulo, hora);
  return { placa, hora };
}

export function praticar(painel: HTMLElement, fala: HTMLElement, avancar: HTMLButtonElement) {
  const palco = document.createElement('div');
  palco.className = 'demonstracao';
  const fundo = document.createElement('canvas');
  fundo.width = 288;
  fundo.height = 87;
  fundo.setAttribute('aria-hidden', 'true');

  const { placa, hora } = letreiro('Cine Praça');
  palco.append(fundo, placa);
  const comandos = document.createElement('div');
  comandos.className = 'bancada';
  painel.append(palco, comandos);
  avancar.textContent = 'Começar o desafio final →';
  avancar.hidden = true;
  const passos = [
    'Sou a Nina. Cuido do site do cinema. Este é o cartaz que guardei hoje. A sessão passou das 18h para as 19h. Vamos trocar só o horário.',
    'O nome ficou igual e a hora mudou. Agora temos uma nova versão do cartaz. Vou guardar essa mudança com o Git, que registra a história do projeto.',
    'Esse registro se chama commit. Agora há dois no histórico. Às 16h10 guardei o primeiro cartaz. Às 16h40 registrei a correção. Abra o primeiro e veja a hora da sessão.',
    'Voltamos a ver as 18h. O horário do registro é quando salvei a mudança. O horário no cartaz é o da sessão. Abra a correção para voltar às 19h.',
    'O projeto com os arquivos e o histórico é um repositório. Coloquei uma cópia no GitHub, um site onde o Davi pode abrir o projeto. Toque no computador para ver o endereço.',
    'No GitHub, nina é meu perfil. Esse endereço reúne meus projetos. Para abrir o do cinema, acrescente o nome dele ao link.',
    'Agora o link leva direto ao projeto cine-praca. Davi pode abrir o histórico e rever as duas versões. Você pode experimentar os horários de novo ou passar ao desafio.',
  ];

  function mostrar(n: number, foco = true) {
    painel.dataset.passo = String(n);
    const bancada = n === 4;
    palco.className = bancada ? 'mesa-pixel' : 'demonstracao';
    fundo.height = bancada ? 156 : 87;
    projetar(fundo, bancada ? pc : '');
    palco.replaceChildren(fundo, placa);
    comandos.hidden = bancada;
    fala.textContent = passos[n];
    hora.textContent = n === 0 || n === 3 ? '18h' : '19h';
    const legenda = document.createElement('strong');
    legenda.textContent = [
      'Cartaz original',
      'Alteração ainda sem registro',
      'Histórico do cartaz',
      'Histórico do cartaz',
      'Dois registros guardados',
      'Perfil da Nina',
      'Endereço do projeto',
    ][n];
    comandos.replaceChildren(legenda);
    function acao(rotulo: string, destino: number, selecionada?: boolean) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = rotulo;
      if (selecionada !== undefined) b.setAttribute('aria-pressed', String(selecionada));
      b.onclick = () => mostrar(destino);
      comandos.append(b);
      return b;
    }
    let alvo: HTMLButtonElement;
    if (n === 0) alvo = acao('Mudar a sessão para 19h', 1);
    else if (n === 1) alvo = acao('Registrar a mudança no Git', 2);
    else if (n === 4) {
      const objetos = document.createElement('div');
      objetos.className = 'controle';
      const opcoes = document.createElement('div');
      opcoes.className = 'escolhas';
      objetos.append(opcoes);
      palco.append(objetos);
      const foto = acao(celular, 4),
        computador = acao(pc, 5),
        arquivo = acao(usb, 4);
      opcoes.append(foto, computador, arquivo);
      computador.className = 'sugerido';
      for (const [b, dica] of [
        [foto, 'O celular tem só a foto das 18h.'],
        [arquivo, 'Este pendrive tem um ZIP com os arquivos de uma versão.'],
      ] as const) {
        b.onclick = () => {
          projetar(fundo, b.textContent!);
          hora.textContent = '18h';
          fala.textContent =
            dica + ' O computador abre o repositório no GitHub, com o histórico das duas versões.';
        };
      }
      alvo = computador;
    } else if (n === 2 || n === 3) {
      const anterior = acao(primeiro, 3, n === 3);
      const atual = acao(segundo, n === 2 ? 2 : 4, n !== 3);
      alvo = n === 2 ? anterior : atual;
      alvo.classList.add('sugerido');
    } else {
      const link = document.createElement('div');
      link.className = 'endereco-exemplo';
      link.textContent = 'github.com/nina';
      comandos.append(link);
      if (n === 5) alvo = acao('Acrescentar /cine-praca', 6);
      else {
        const nome = document.createElement('mark');
        nome.textContent = '/cine-praca';
        link.append(nome);
        acao('Rever o histórico', 2);
        avancar.hidden = false;
        comandos.append(avancar);
        alvo = avancar;
      }
    }
    if (foco) alvo.focus({ preventScroll: true });
  }
  mostrar(0, false);
}

export function projetar(canvas: HTMLCanvasElement, fonte: string) {
  const ctx = canvas.getContext('2d')!;
  const b = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  const noite = '#0a1830',
    luz = '#ffe3a2',
    azul = '#6cb8ff',
    gelo = '#eaf1fb',
    coral = '#ff846c',
    verde = '#5be0c2';
  ctx.clearRect(0, 0, 288, 156);
  desenhar(canvas, { lugar: 'cabine', faixa: '', luz: false, lugares: 0, alvo: 0 }, 0, 0, false);
  b(63, 23, 162, 64, noite);
  for (const lado of [0, 1]) {
    for (let i = 0; i < 7; i++) {
      const x = lado ? 284 - i * 8 : i * 8;
      b(x, 21, 4, 64, i % 2 ? '#f46e72' : '#912e54');
      b(x, 53, 4, 4, '#ffa568');
    }
  }
  for (let i = 0; i < 10; i++)
    b(
      66,
      26 + i * 5,
      156,
      5,
      [
        '#263e76',
        '#324d91',
        '#475397',
        '#68589a',
        '#985c99',
        '#c87188',
        '#ed8279',
        '#ffa673',
        '#ffbe74',
        '#fed686',
      ][i],
    );
  for (let i = 0; i < 24; i++) b(69 + i * 6, 28 + ((i * 17) % 22), 1, 1, gelo);
  for (let i = 0; i < 9; i++) b(186 - Math.min(i, 2) * 2, 44 + 2 * i, 12 + 4 * Math.min(i, 2), 2, luz);
  for (let i = 0; i < 26; i++) {
    const h = 4 + ((i * 11) % 16);
    b(66 + i * 6, 76 - h, 6, h, '#293967');
    b(68 + i * 6, 78 - h, 2, 2, i % 3 ? azul : luz);
  }
  if (canvas.height === 87) return;
  b(0, 88, 288, 70, '#311f40');
  b(0, 87, 288, 3, luz);
  b(0, 90, 288, 40, '#713b57');
  for (let i = 0; i < 44; i++) b((i * 47) % 288, 92 + ((i * 17) % 36), 14, 1, '#914c5b');
  for (const [i, item] of [celular, pc, usb].entries()) {
    const x = 48 + 96 * i;
    b(x - 30, 119, 60, 5, '#402348');
    if (fonte === item) {
      b(x - 31, 124, 62, 2, verde);
      b(x - 6, 70, 12, 3, luz);
      b(x - 4, 73, 8, 3, luz);
      b(x - 2, 76, 4, 2, luz);
    }
  }
  b(35, 80, 26, 40, noite);
  b(37, 82, 22, 36, azul);
  b(39, 85, 18, 28, noite);
  b(41, 88, 14, 19, coral);
  b(43, 91, 10, 3, luz);
  b(43, 100, 7, 4, gelo);
  b(46, 115, 4, 2, noite);
  b(114, 80, 60, 34, noite);
  b(117, 83, 54, 28, azul);
  b(119, 85, 50, 24, '#152650');
  b(128, 90, 2, 15, gelo);
  for (let i = 0; i < 2; i++) {
    const y = 89 + i * 11;
    b(126, y, 6, 6, i ? verde : coral);
    b(136, y, 22 + i * 6, 2, gelo);
    b(136, y + 4, 15, 1, azul);
  }
  b(139, 114, 10, 4, azul);
  b(122, 118, 44, 3, gelo);
  b(214, 95, 51, 21, noite);
  b(216, 97, 14, 17, gelo);
  b(218, 100, 5, 4, '#536889');
  b(218, 108, 5, 4, '#536889');
  b(229, 94, 36, 22, noite);
  b(231, 96, 32, 18, verde);
  b(231, 96, 32, 3, gelo);
  b(231, 111, 32, 3, '#30869b');
  b(253, 102, 6, 6, noite);
}
