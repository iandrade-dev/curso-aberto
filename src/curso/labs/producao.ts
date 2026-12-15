import {
  type Roteiros,
  faixa,
  escolher,
  ligar,
  numero,
  quadro,
  bloco,
  cor,
  entrar,
  svg,
  repetir,
} from './cena';

// A marca de registro, a bolinha e a cartela ocupam camadas independentes.
function estante(azul: number, x = 80, marca = 50, legenda = 0, rotulo = 'LUZ', alto = false) {
  const y = alto ? 24 : 43;
  const luz = azul ? '#699aff' : '#ffefb9';
  return svg(
    bloco(12, 8, 136, 65, '#172347') +
      bloco(15, 11, 130, 58, '#2f406b') +
      `<path fill="${luz}" opacity=".52" d="M66 14h28l46 51H20z"/>` +
      bloco(60, 6, 40, 7, '#19203b') +
      bloco(65, 12, 30, 4, luz) +
      bloco(17, 64, 126, 5, '#ac625b') +
      bloco(x - 15, y + 11, 30, 3, '#323861') +
      `<circle cx="${x}" cy="${y}" r="12" fill="${azul ? '#543976' : '#ed715d'}"/><circle cx="${x - 2}" cy="${y - 2}" r="10" fill="${azul ? '#8d63ad' : '#ffab78'}"/>` +
      bloco(x - 6, y - 7, 5, 4, luz) +
      (marca ? `<path d="M${marca} 47l-7 11h14z" fill="#74f0d2"/>` : '') +
      (legenda
        ? bloco(37, legenda - 8, 86, 16, cor[5]) +
          `<text x="80" y="${legenda + 3}" text-anchor="middle" fill="#fff" font-size="9" font-family="monospace">${rotulo}</text>`
        : ''),
  );
}
export const producao: Roteiros = {
  'imperio-da-referencia-a-pauta': (solo) => {
    const x = solo ? 110 : 80;
    return {
      historia: solo
        ? 'A equipe da Oficina da Gota refez o plano com luz azul. A bolinha estava na marca 110. Falta o par com luz branca.'
        : 'Na Oficina da Gota, uma bolinha laranja ficou roxa no vídeo. O pessoal acha que a gente trocou de bolinha. Vamos filmar um teste que qualquer um possa repetir?',
      pedido: solo
        ? 'Refaça o segundo plano sem mudar a posição.'
        : 'Troque a luz e mantenha a bolinha no lugar.',
      ferramentas: [
        escolher('Lâmpada', ...(solo ? ['Azul', 'Branca'] : ['Branca', 'Azul'])),
        faixa('Posição da bolinha', 40, 120, solo ? 60 : 80),
      ],
      desenhar: (troca, p) => {
        const azul = solo ? 1 - troca : troca;
        return quadro(
          estante(azul, p, x),
          `Referência · marca ${x}  /  Agora · ${p}\nLuz ${azul ? 'azul · bolinha escura' : 'branca · bolinha clara'}`,
          p !== x
            ? 'Você mudou o ângulo da luz sobre a bolinha. Alinhe o centro dela com o triângulo.'
            : !troca
              ? 'A posição está certa. Observe a cor da bolinha quando mudar a lâmpada.'
              : 'Agora só a luz mudou. A gravação permite perguntar como a iluminação afeta a cor que vemos.',
          p === x && !!troca,
        );
      },
    };
  },
  'imperio-direcao-de-cena': (solo) => {
    const dir = solo ? 'direita' : 'esquerda';
    return {
      historia: solo
        ? 'O segundo corte é visto do outro lado da mesa. Na tomada anterior, o triângulo aparecia à direita, com uma pequena folga.'
        : 'A professora parou o vídeo e perguntou se tínhamos usado duas mesas. Na troca de câmera, o triângulo verde mudou de lado. O primeiro quadro ficou guardado no canto.',
      pedido: `Mantenha a marca à ${dir} da bolinha, sem encostar.`,
      ferramentas: [faixa('Posição da marca', 26, 134, solo ? 40 : 120)],
      desenhar: (p) => {
        const d = (p - 80) * (solo ? 1 : -1);
        return quadro(
          estante(0, 80, p) + '<div class="anterior">' + estante(0, 80, solo ? 118 : 42) + '</div>',
          `Plano anterior · à ${dir}\nDetalhe · ${Math.abs(p - 80) <= 19 ? 'objetos sobrepostos' : p > 80 ? 'à direita' : 'à esquerda'}`,
          d > 19
            ? 'O olhar encontra os dois objetos na mesma ordem. Essa continuidade orienta quem acompanha o corte.'
            : Math.abs(p - 80) <= 19
              ? 'As silhuetas se misturam. Separe a ponta verde da bolinha.'
              : 'Compare os lados antes e depois do corte. Deslize a marca pelo quadro.',
          d > 19,
        );
      },
    };
  },
  'imperio-edicao-em-camadas': (solo) => {
    const y = solo ? 24 : 43;
    return {
      historia: solo
        ? 'No plano seguinte, a bolinha pulou. A legenda ficou onde ela estava a salvo no quadro anterior.'
        : 'A professora pediu legenda para passar o vídeo sem som. Justo aos 15 segundos, o texto esconde a mudança de cor que a turma veio ver. Desligue a faixa para espiar o que ficou por baixo.',
      pedido: 'Deixe a cor e a legenda visíveis juntas.',
      ferramentas: [faixa('Altura do texto', 16, 65, y), ligar('Ocultar faixa de texto')],
      desenhar: (p, off) => {
        const limpa = Math.abs(p - y) > 20;
        return quadro(
          estante(1, 80, 0, off ? 0 : p, 'LUZ AZUL', solo),
          `${solo ? '00:18' : '00:15'} · ${off ? 'só imagem' : limpa ? 'texto e bolinha separados' : 'legenda sobre a bolinha'}`,
          off
            ? 'Achamos a camada. Ligue o texto de novo e mude a altura dele.'
            : limpa
              ? 'Dá para ler e acompanhar a mudança de cor ao mesmo tempo. Confira também os quadros em que o objeto se move.'
              : 'A faixa escura encobre a prova. Deslize a legenda até sobrar espaço.',
          limpa && !off,
        );
      },
    };
  },
  'imperio-pronto-para-publicar': (solo) => {
    const nova = solo ? 1 : 2;
    return {
      historia: solo
        ? 'A cópia mais recente veio de um projeto antigo. Os nomes dos arquivos ficaram fora de ordem. Precisamos enviar o plano do salto.'
        : 'A bolinha aparece no editor, mas sumiu na cópia que a escola recebeu. Exportar é gerar um arquivo independente. A troca no editor não atualiza o anexo.',
      pedido: 'Confira o vídeo fora do editor e anexe a cópia legível.',
      ferramentas: [
        escolher('Reproduzir', 'Editor', 'v01.mp4', 'v02.mp4'),
        escolher('Anexo da mensagem', 'Nenhum', 'v01.mp4', 'v02.mp4'),
      ],
      desenhar: (v, a) => {
        const bom = !v || v === nova;
        return quadro(
          estante(1, 80, 0, bom ? (solo ? 56 : 18) : solo ? 24 : 43, 'LUZ AZUL', solo) +
            (a ? '<span class="anexo">Anexo · v0' + a + '.mp4</span>' : ''),
          `${['Editor', 'v01.mp4', 'v02.mp4'][v]} · ${bom ? 'bolinha visível' : 'texto sobre a bolinha'}\nAnexo · ${['nenhum', 'v01.mp4', 'v02.mp4'][a]}`,
          !v
            ? 'Abra uma das cópias no ponto da troca.'
            : !bom
              ? 'Essa cópia ainda tem a sobreposição. Compare a outra.'
              : a !== v
                ? 'O quadro está limpo. Confira se o anexo é o arquivo que você abriu.'
                : 'A escola verá o mesmo quadro que você conferiu. Reproduza sempre o arquivo que vai sair da sua máquina.',
          v === nova && a === v,
        );
      },
    };
  },
  'imperio-audiencia-sem-planilha-fantasia': (solo) => {
    const a = solo ? [200, 130] : [900, 360],
      b = solo ? [800, 400] : [600, 300];
    return {
      historia: solo
        ? 'A mostra enviou duas novas sessões. A sala maior teve mais gente no fim. Queremos saber se também reteve uma parcela maior.'
        : 'A equipe quer abrir com luz branca porque 360 pessoas chegaram à troca, contra 300 na azul. Só que as salas começaram com tamanhos diferentes.',
      pedido: 'Calcule quantos em cada 100 viram a troca.',
      ferramentas: [numero('Branca · por 100'), numero('Azul · por 100')],
      fundo: 'cinema',
      desenhar: (x, y) => {
        const p = (a[1] * 100) / a[0],
          q = (b[1] * 100) / b[0];
        return quadro(
          svg(
            bloco(2, 5, 156, 70, cor[5]) +
              [p, q]
                .map((n, i) =>
                  repetir(100, (k) => {
                    const x = 10 + 76 * i + (k % 10) * 7,
                      y = 10 + Math.floor(k / 10) * 6;
                    return (
                      '<g class="cadeira" style="animation-delay:' +
                      Math.floor(k / 10) * 50 +
                      'ms">' +
                      bloco(x, y, 5, 4, k < n ? (i ? cor[0] : cor[4]) : '#395379') +
                      bloco(x + 1, y - 1, 3, 1, k < n ? cor[1] : '#395379') +
                      '</g>'
                    );
                  }),
                )
                .join(''),
          ),
          `Branca · ${a[1]} de ${a[0]} / Azul · ${b[1]} de ${b[0]}\nCada sala tem 100 assentos na escala do desenho. Os acesos representam quem chegou à troca.`,
          x !== p
            ? 'Na branca, divida quem chegou pela quantidade inicial e multiplique por 100.'
            : y !== q
              ? 'Repita com o total inicial da própria sala azul.'
              : `A ${p > q ? 'branca' : 'azul'} reteve uma fração maior (${Math.max(p, q)}%). Essa comparação sozinha não explica o motivo.`,
          x === p && y === q,
        );
      },
    };
  },
  'imperio-piloto-uma-prova': (solo) => ({
    historia: solo
      ? 'Agora a equipe quer testar só a trilha sonora. O vídeo de referência começa com luz azul e dura 24 segundos.'
      : 'Temos uma vaga na mostra. Para descobrir se o primeiro plano faz diferença, vamos montar duas versões do mesmo vídeo de 24 segundos.',
    pedido: solo
      ? 'Mude o som sem alterar a imagem nem a duração.'
      : 'Mude só a luz dos primeiros três segundos.',
    ferramentas: [
      escolher('Abertura', 'Branca', 'Azul'),
      ligar('Adicionar música aos 12 s'),
      faixa('Duração total', 18, 24, solo ? 22 : 24, ' s'),
    ],
    desenhar: (azul, som, t) => {
      const bom = !!azul && !!som === solo && t === 24;
      const faixaTempo = (y: number, a: number, m: number, n: number) =>
        bloco(8, y, 18, 9, a ? cor[0] : cor[4]) +
        bloco(26, y, (n - 3) * 6, 9, cor[2]) +
        repetir(n * 2, (i) =>
          bloco(8 + i * 3, y + 14 - (m && i >= 24 ? i % 5 : 1), 2, 2 + (m && i >= 24 ? i % 5 : 1), cor[1]),
        );
      return quadro(
        svg(
          bloco(4, 14, 152, 52, cor[5]) +
            faixaTempo(20, +solo, 0, 24) +
            entrar(faixaTempo(43, azul, som, t), 'entrar'),
        ),
        `A · ${solo ? 'azul' : 'branca'} + voz · 24 s\nB · ${azul ? 'azul' : 'branca'} + voz${som ? ' e música' : ''} · ${t} s`,
        t !== 24
          ? 'As faixas terminam em instantes diferentes. Iguale a duração.'
          : !azul
            ? solo
              ? 'A primeira faixa também mudou de cor. Restaure a abertura original.'
              : 'Compare o bloco claro no início das duas faixas. Troque o plano de B.'
            : !bom
              ? solo
                ? 'Adicione a trilha em B.'
                : 'A onda laranja também mudou. Retire a música extra.'
              : 'As duas versões isolam uma mudança. Compare a parcela que chegou aos 15 segundos em públicos equivalentes.',
        bom,
      );
    },
  }),
};
