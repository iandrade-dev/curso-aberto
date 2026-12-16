import {
  type Roteiros,
  quadro,
  faixa,
  escolher,
  numero,
  ligar,
  svg,
  bloco,
  repetir,
  painel,
  barras,
  cor,
} from './cena';
const [azul, laranja, verde, rosa, branco, marinho] = cor;
export const estudio: Roteiros = {
  'tube-referencia': (solo) => {
    const a = solo ? 48 : 80,
      b = solo ? 72 : 50;
    return {
      fundo: 'horta',
      historia:
        'Bento quer repetir a pauta mais vista. O vídeo da horta teve meses para acumular visitas. O do forno acabou de sair.',
      pedido: 'Compare a primeira semana de cada vídeo. Quantas visitas separam os dois?',
      ferramentas: [
        escolher('Período', 'Desde a estreia', 'Primeiros 7 dias'),
        numero('Diferença em visitas'),
      ],
      desenhar: (igual, n) => {
        const x = igual ? a : 240,
          y = igual ? b : 90;
        return quadro(
          barras([
            ['Horta', x / 2.4, String(x)],
            ['Forno', y / 2.4, String(y)],
          ]),
          igual ? 'Os dois têm 7 dias de exposição.' : 'Horta há 90 dias • Forno há 10 dias',
          !igual
            ? 'Use a mesma idade para os dois vídeos.'
            : n !== Math.abs(a - b)
              ? 'Subtraia a menor contagem da maior.'
              : (a > b ? 'Horta' : 'Forno') +
                ' lidera na primeira semana. Ainda precisamos testar se foi a pauta ou a capa.',
          !!igual && n === Math.abs(a - b),
        );
      },
    };
  },

  'tube-miniatura': (solo) => {
    const selo = solo ? 0 : 106;
    return {
      fundo: 'bancada',
      historia: solo
        ? 'A prévia da busca colocou um selo no outro canto.'
        : 'A capa mostra uma muda. No celular, a duração cobre parte do vaso.',
      pedido: 'Mova o vaso inteiro para a área livre. A folha também precisa aparecer.',
      ferramentas: [faixa('Posição horizontal', 0, 140, solo ? 12 : 110)],
      desenhar: (x) => {
        const ok = x <= 116 && (solo ? x >= 54 : x + 44 <= 106);
        return quadro(
          svg(
            bloco(0, 0, 160, 80, '#355986') +
              bloco(x + 21, 23, 3, 30, verde) +
              bloco(x, 17, 22, 14, verde) +
              bloco(x + 22, 10, 22, 14, verde) +
              bloco(x + 5, 47, 34, 26, laranja) +
              bloco(selo, 40, 54, 40, marinho) +
              '<text x="' +
              (selo + 5) +
              '" y="65" font-size="13" fill="white">' +
              (solo ? 'NOVO' : '12:30') +
              '</text>',
          ),
          'Muda de ' + x + ' a ' + (x + 44) + ' • Selo de ' + selo + ' a ' + (selo + 54),
          ok
            ? 'Mesmo em tamanho pequeno, o contorno ficou inteiro.'
            : x > 116
              ? 'A folha saiu da imagem de 160 pontos.'
              : 'Separe os dois intervalos para deixar o vaso visível.',
          ok,
        );
      },
    };
  },
  'tube-mixagem': (solo) => {
    const voz = solo ? -16 : -10;
    return {
      fundo: 'radio',
      historia:
        'Iara fala no meio da vinheta. A medida se perde na música. O editor separou a frase da introdução.',
      pedido: 'Nesta mixagem deixe a música 8 dB abaixo da voz só durante a frase.',
      ferramentas: [
        faixa('Música durante a frase', -30, -6, -8, ' dB'),
        ligar('Aplicar também na introdução'),
      ],
      desenhar: (m, t) => {
        const d = voz - m;
        return quadro(
          barras([
            ['Introdução', ((t ? m : -8) + 32) * 3, (t ? m : -8) + ' dB'],
            ['Voz', (voz + 32) * 3, voz + ' dB'],
            ['Música', (m + 32) * 3, m + ' dB'],
          ]),
          'Diferença entre voz e música de ' + d + ' dB',
          t
            ? 'A introdução mudou junto. Preserve o volume original.'
            : d === 8
              ? 'A frase ganhou espaço. Confira de ouvido antes de exportar.'
              : d < 8
                ? 'Baixe a música. Quanto mais negativo, menor o nível.'
                : 'Recupere um pouco da música até chegar à diferença combinada.',
          !t && d === 8,
        );
      },
    };
  },
  'tube-retencao': (solo) => {
    const v = solo ? [100, 92, 86, 52] : [100, 94, 61, 56];
    return {
      fundo: 'radio',
      historia:
        'Bento quer cortar a abertura. Antes de editar, encontre o trecho em que mais pessoas deixaram o vídeo.',
      pedido: 'Marque os dez segundos com maior queda e calcule quantas pessoas saíram.',
      ferramentas: [faixa('Início do trecho em dezenas de segundos', 0, 2, 0), numero('Pessoas que saíram')],
      desenhar: (i, n) => {
        const d = v[i] - v[i + 1],
          max = Math.max(...v.slice(1).map((x, j) => v[j] - x));
        return quadro(
          barras(v.map((x, j) => [j * 10 + ' s', x, String(x)])),
          v[i] + ' → ' + v[i + 1] + ' no trecho de ' + i * 10 + ' a ' + (i + 1) * 10 + ' s',
          d !== max
            ? 'Compare cada barra com a seguinte. Onde está o maior degrau?'
            : n !== d
              ? 'Desconte as pessoas que ficaram das que estavam no início do trecho.'
              : 'Reveja o trecho marcado. O gráfico localiza a perda, mas a causa ainda é uma hipótese.',
          d === max && n === d,
        );
      },
    };
  },
  'imperio-decupagem': (solo) => {
    const ordem = solo ? [2, 3, 1] : [1, 2, 3],
      nomes = solo ? ['Papel molhado', 'Papel seco', 'Gota cai'] : ['Copo vazio', 'Água cai', 'Copo cheio'];
    return {
      fundo: 'bancada',
      historia: solo
        ? 'O editor recebeu os planos do teste do papel fora de ordem.'
        : 'Sem a imagem da água caindo, parece que alguém trocou o copo.',
      pedido: 'Monte a sequência que prova a mudança. Mostre o estado inicial, a ação e o resultado.',
      ferramentas: ['Primeiro plano', 'Segundo plano', 'Último plano'].map((l) =>
        escolher(l, 'Vazio', ...nomes),
      ),
      desenhar: (...v) => {
        const erro = v.findIndex((n, i) => n !== ordem[i]);
        return quadro(
          svg(
            v
              .map((n, i) => {
                const x = i * 54,
                  f = ordem.indexOf(n);
                return (
                  bloco(x, 6, 50, 68, marinho) +
                  (n
                    ? bloco(x + 9, solo ? 56 : 27, 32, solo ? 6 : 35, branco) +
                      bloco(
                        x + 11,
                        solo ? 56 : 29,
                        28,
                        solo ? 5 : 30,
                        f === 2 ? azul : solo ? branco : marinho,
                      ) +
                      (f === 1 ? bloco(x + 23, 14, 5, 24, azul) : '')
                    : '')
                );
              })
              .join(''),
          ),
          v.map((n) => nomes[n - 1] || '…').join(' → '),
          erro < 0
            ? 'A montagem mostra o que causou a mudança.'
            : [
                'Mostre como estava antes da água.',
                'Que imagem conecta os dois estados?',
                'Feche com o efeito da água.',
              ][erro],
          erro < 0,
        );
      },
    };
  },
  'imperio-luz': (solo) => ({
    fundo: 'bancada',
    historia: solo
      ? 'Uma parede bloqueou o lado direito da bancada.'
      : 'De frente, o reflexo da janela esconde a gota sobre o vidro.',
    pedido: 'Desloque a luz até ver a borda da gota sem estourar o centro.',
    ferramentas: [faixa('Luz à esquerda ou à direita', -8, 8, 0)],
    desenhar: (x) => {
      const sombra = solo && x > 0,
        ok = !sombra && Math.abs(x) >= 5;
      return quadro(
        svg(
          bloco(45, 20, 70, 53, '#426691') +
            bloco(71, 32, 18, 27, ok ? branco : '#54779b') +
            bloco(66, 41, 28, 14, ok ? branco : '#54779b') +
            bloco(69, 43, 22, 10, azul) +
            bloco(74, 35, 12, 22, azul) +
            bloco(73 + x * 8, 3, 14, 10, laranja) +
            (sombra ? bloco(91, 0, 8, 74, marinho) : bloco(68 + x * 5, 22, 24, 48, '#ffffff99')),
        ),
        sombra ? 'A parede bloqueou a luz.' : ok ? 'Contorno separado do reflexo.' : 'Reflexo sobre a gota.',
        sombra
          ? 'Tente o lado livre.'
          : ok
            ? 'A luz lateral revelou a borda sem mudar a câmera.'
            : 'Observe a faixa clara no vidro enquanto afasta a luz do centro.',
        ok,
      );
    },
  }),
  'imperio-sincronia': (solo) => ({
    fundo: 'radio',
    historia: 'O áudio foi gravado em outro aparelho. A batida da claquete aparece como um pico na onda.',
    pedido: 'Desloque o som até o pico coincidir com o quadro em que a claquete fecha.',
    ferramentas: [faixa('Deslocamento do áudio', -8, 8, 0, ' quadros')],
    desenhar: (x) => {
      const a = (solo ? 14 : 6) + x;
      return quadro(
        svg(
          bloco(79, 2, 2, 76, laranja) +
            repetir(31, (i) => {
              const h = i === a + 5 ? 31 : 3 + ((i * 13) % 7);
              return bloco(4 + 5 * i, 42 - h, 3, 2 * h, azul);
            }),
        ),
        'Fechamento no quadro 10 • Som no ' + a,
        a === 10
          ? 'Os dois eventos coincidem. Confira outra palma no fim para detectar desvio.'
          : a < 10
            ? 'O som chegou antes. Atrase o áudio.'
            : 'A imagem chegou antes. Antecipe o áudio.',
        a === 10,
      );
    },
  }),
  'imperio-formato': (solo) => ({
    fundo: 'cinema',
    historia:
      'No corte vertical, a mão atravessa o quadro para alcançar o copo. A máscara escura mostra o que vai ficar de fora.',
    pedido: 'Enquadre a mão e o copo inteiros nos dois momentos do vídeo.',
    ferramentas: [faixa('Recorte no início', 0, 115, 0), faixa('Recorte no fim', 0, 115, 0)],
    desenhar: (a, b) => {
      const pos = solo ? [97, 36] : [32, 90],
        v = [a, b],
        erro = v.findIndex((x, i) => x > pos[i] || x + 45 < pos[i] + 36);
      return quadro(
        svg(
          v
            .map((x, i) => {
              const y = i * 40;
              return (
                bloco(0, y, 160, 38, '#486287') +
                bloco(pos[i], y + 13, 15, 10, laranja) +
                bloco(pos[i] + 24, y + 8, 12, 20, azul) +
                bloco(0, y, x, 38, '#091326de') +
                bloco(x + 45, y, 115 - x, 38, '#091326de')
              );
            })
            .join(''),
        ),
        'Início • objetos em ' + pos[0] + '–' + (pos[0] + 36) + ' | Fim • ' + pos[1] + '–' + (pos[1] + 36),
        erro < 0
          ? 'Salve essas posições como quadros-chave e confira o movimento entre elas.'
          : 'O recorte de 45 pontos corta a ação ' + (erro ? 'no fim.' : 'no início.'),
        erro < 0,
      );
    },
  }),
  'ia-contexto': (solo) => {
    const linhas = solo
      ? ['Nome real da cliente', 'Filtro por data', 'Esperava 2 sessões, vi 1', 'Exemplo fictício de domingo']
      : ['Passos até a reserva', 'Esperava 1 vaga, vi 0', 'Sessão fictícia com 2 vagas', 'E-mail pessoal'];
    return {
      historia: 'Nina quer ajuda para reproduzir um erro. O rascunho do pedido inclui dados de uma cliente.',
      pedido:
        'Envie à IA os passos, um exemplo inventado e a diferença entre esperado e observado. Retire dados pessoais.',
      ferramentas: linhas.map(ligar),
      desenhar: (...v) => {
        const risco = v[solo ? 0 : 3],
          itens = linhas.filter((_, i) => v[i]);
        return quadro(
          painel('Rascunho local', ...itens),
          itens.length + ' itens selecionados',
          risco
            ? 'Esse dado identifica alguém. Retire-o do relato.'
            : itens.length === 3
              ? 'O relato pode ser reproduzido sem identificar a cliente.'
              : 'Outra pessoa consegue repetir o erro e saber o que deveria acontecer?',
          !risco && itens.length === 3,
        );
      },
    };
  },
  'ia-diff': (solo) => ({
    historia: solo
      ? 'Agora a IA também trocou o destino da reserva.'
      : 'A IA corrigiu o horário e apagou a opção de cancelar na mesma proposta.',
    pedido: solo
      ? 'Publique só a troca de sala e preserve o endereço original.'
      : 'Atualize a sessão para 20h sem tirar o cancelamento.',
    ferramentas: (solo ? ['/reservar → /teste', 'Sala A → Sala B'] : ['18h → 20h', 'Remover Cancelar']).map(
      ligar,
    ),
    desenhar: (a, b) => {
      const ok = solo ? b && !a : a && !b;
      return quadro(
        painel(
          'Prévia da bilheteria',
          solo ? (b ? 'Sala B' : 'Sala A') : a ? '20h' : '18h',
          solo ? (a ? '/teste' : '/reservar') : b ? 'Reservar' : 'Reservar • Cancelar',
        ),
        'Alterações aplicadas • ' + (a + b),
        ok
          ? 'O pedido foi atendido e a função anterior continua disponível.'
          : (solo ? a : b)
            ? 'Desfaça o trecho que mudou outra função.'
            : 'Aplique um trecho e leia a prévia antes de aceitar o próximo.',
        !!ok,
      );
    },
  }),
  'ia-casos': (solo) => ({
    historia:
      'O código sugerido passou no teste com uma cadeira. Nina suspeita que a comparação do limite está errada.',
    pedido: 'Encontre um pedido em que a regra e o programa discordem. Depois corrija o operador.',
    ferramentas: [
      faixa('Cadeiras pedidas', 1, 9, 1),
      escolher('Aceitar quando pedido for', 'menor', 'menor ou igual'),
    ],
    desenhar: (n, igual) => {
      const limite = solo ? 7 : 4,
        previsto = n <= limite,
        real = igual ? previsto : n < limite;
      return quadro(
        painel(
          'Disponíveis • ' + limite,
          'Regra • ' + (previsto ? 'aceitar' : 'recusar'),
          'Programa • ' + (real ? 'aceitar' : 'recusar'),
        ),
        'Pedido de ' + n + ' cadeiras',
        n !== limite
          ? 'Teste exatamente o total disponível.'
          : !igual
            ? 'A última cadeira ficou vazia. Qual comparação inclui o limite?'
            : 'O último pedido válido passou. Inclua também um teste acima do limite.',
        n === limite && !!igual,
      );
    },
  }),
  'ia-reversao': (solo) => {
    const testes = solo ? ['✓ ✓', '✓ ×', '× ✓', '× ×'] : ['✓ ✓', '✓ ✓', '× ✓', '✓ ×'];
    return {
      historia: 'A publicação quebrou a bilheteria. Nina guardou o resultado de dois testes em cada versão.',
      pedido: 'Restaure a versão mais recente em que reservar e cancelar funcionavam.',
      ferramentas: [faixa('Versão para restaurar', 1, 4, 4), ligar('Executar os dois testes na cópia')],
      desenhar: (n, t) => {
        const alvo = testes.lastIndexOf('✓ ✓') + 1;
        return quadro(
          painel(
            'Versão • Reservar • Cancelar',
            ...testes.map((s, i) => (n === i + 1 ? '→ ' : '') + 'v' + (i + 1) + '　' + s),
          ),
          t ? 'Cópia v' + n + ' • ' + testes[n - 1] : 'Histórico • ✓ passou, × falhou',
          testes[n - 1].includes('×')
            ? 'Uma função ainda falha nessa versão.'
            : n < alvo
              ? 'Há uma versão mais recente com os dois resultados positivos.'
              : t
                ? 'Recuperação confirmada na cópia. Guarde a versão com defeito para investigar.'
                : 'Confira o comportamento da cópia antes da troca.',
          n === alvo && !!t,
        );
      },
    };
  },
};
