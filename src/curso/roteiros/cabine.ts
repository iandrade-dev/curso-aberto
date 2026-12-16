import { caso, campo, escolha, normal, tela } from './cena';
import { desenhar } from '../praca/arte';

const celular = 'Celular',
  pc = 'GitHub',
  usb = 'Pendrive';
const primeiro = '16h10 · a24',
  segundo = '16h40 · f81';
const horario = (solo: boolean, versao: string) =>
  versao === primeiro ? (solo ? '17h' : '18h') : solo ? '20h' : '19h';

export function repositorio(solo: boolean) {
  const dono = solo ? 'bia' : 'nina',
    projeto = solo ? 'cine-jardim' : 'cine-praca';
  const alvo = solo ? primeiro : segundo;
  return caso(
    solo
      ? 'Bia quer saber o que dizia o cartaz antes da correção. Encontre a primeira versão e envie o endereço do projeto dela.'
      : 'A sessão mudou das 18h para as 19h. Abra os objetos da bancada e encontre a versão corrigida para o Davi.',
    [
      { ...escolha('Escolha uma fonte', celular, pc, usb), valor: '' },
      { ...escolha('Histórico · abra uma versão', primeiro, segundo), valor: '' },
      campo(
        solo ? 'Mensagem para Bia · link do projeto' : 'Mensagem para Davi · link do projeto',
        solo ? '' : 'github.com/',
      ),
    ],
    (fonte, versao, url) => {
      if (!fonte) return tela('Cabine de projeção · simulação', false, 'Abra uma das cópias na bancada.', '');
      if (fonte !== pc)
        return tela(
          (fonte === usb ? 'copia.zip · index.html e cartaz.jpg' : 'Mensagem · cartaz.jpg') +
            '\nEm projeção · ' +
            horario(solo, primeiro),
          false,
          fonte === usb
            ? 'Este ZIP tem os arquivos de um único momento. Procure onde ficaram registradas as mudanças.'
            : 'A foto mostra um horário. Para saber se ele mudou, procure os dois registros do projeto.',
          '',
        );
      const link = normal(url)
        .replace(/^https?:\/\//, '')
        .replace(/\/$/, '');
      const certo = versao === alvo;
      return tela(
        'Perfil · ' +
          dono +
          '\nProjeto · ' +
          projeto +
          (versao ? '\nEm projeção · ' + horario(solo, versao) : '\n2 versões salvas'),
        certo && link === 'github.com/' + dono + '/' + projeto,
        !versao
          ? 'O repositório guarda os arquivos e o histórico. Abra um dos registros, chamados commits, para projetar o cartaz.'
          : !certo
            ? solo
              ? 'Esse é o novo horário. Volte ao registro anterior à correção.'
              : 'Este foi o primeiro horário. Abra a correção e veja o que muda na tela.'
            : link === 'github.com/' + dono
              ? 'Esse é só o perfil. Acrescente uma barra e o nome do projeto.'
              : 'Monte o link com github.com/ seguido do perfil, uma barra e o nome do projeto.',
        (solo ? 'Bia recuperou o horário original' : 'Davi viu o horário corrigido') +
          ' de ' +
          horario(solo, versao) +
          '. O link abre o projeto inteiro, onde dá para consultar os dois commits.',
      );
    },
  );
}

// A projeção e o texto acessível usam a mesma versão do cartaz.
export function projetar(
  canvas: HTMLCanvasElement,
  solo: boolean,
  fonte: string,
  versao: string,
  ok: boolean,
) {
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
  const texto = (s: string, y: number, tamanho: number, cor: string) => {
    ctx.fillStyle = cor;
    ctx.textAlign = 'center';
    ctx.font = 'bold ' + tamanho + 'px monospace';
    ctx.fillText(s, 144, y);
  };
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
  b(89, 34, 91, 32, noite);
  b(90, 35, 89, 2, coral);
  const cartaz = fonte === pc ? versao : fonte ? primeiro : '';
  ctx.save();
  ctx.translate(-9, 0);
  texto(solo ? 'CINE JARDIM' : 'CINE PRAÇA', 47, 9, luz);
  texto(cartaz ? horario(solo, cartaz) : fonte ? '2 COMMITS' : '?h', 61, cartaz ? 15 : 12, ok ? verde : gelo);
  ctx.restore();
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
