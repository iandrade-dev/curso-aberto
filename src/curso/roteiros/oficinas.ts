import { type Cenas, caso, campo, chave, escolha, faixa, fila, tela, normal, medidor } from './cena';
import { papel, svg, bloco, cor, repetir } from '../labs/cena';
import ondas from '../labs/ondas.json';
const [azul, laranja, verde, rosa, branco, marinho] = cor;
const barras = (valores: number[], limite = Math.max(...valores)) =>
  svg(
    valores
      .map((v, i) => {
        const w = 150 / valores.length,
          h = (60 * v) / limite;
        return bloco(5 + w * i, 72 - h, w - 4, h, i === valores.length - 1 ? laranja : azul);
      })
      .join('') + bloco(3, 73, 154, 2, branco),
  );
const fita = (inicio: number, fim: number, a: number, b: number, escala = 10) =>
  svg(
    bloco(5, 20, 150, 19, marinho) +
      bloco(5 + a * escala, 20, (b - a) * escala, 19, laranja) +
      bloco(5 + inicio * escala, 42, Math.max(0, fim - inicio) * escala, 18, azul) +
      repetir(151, (i) => (i % escala ? '' : bloco(5 + i, 12, 1, 5, branco))),
  );
const gota = (x: number, y: number, legenda = false, coberta = false, visivel = true) =>
  svg(
    bloco(0, 0, 160, 80, marinho) +
      bloco(16, 59, 128, 4, laranja) +
      bloco(17, 63, 125, 9, '#84423a') +
      (visivel
        ? bloco(x - 3, 4, 7, 9, azul) +
          bloco(x - 8, 2, 16, 5, branco) +
          bloco(x - 3, y, 6, 13, azul) +
          bloco(x - 6, y + 5, 12, 6, azul) +
          bloco(x - 3, y + 6, 2, 3, branco)
        : '') +
      (legenda ? bloco(26, 64, 108, 8, branco) : '') +
      (coberta ? bloco(35, 8, 90, 50, rosa) + bloco(43, 29, 74, 6, marinho) : ''),
  );
const sequencia = (passos: string, nome: string[], alvo: number[], conclusao: string, pistas: string[]) => {
  const montado = passos ? passos.split('|') : [];
  const erro = alvo.findIndex((n, i) => nome[n] !== montado[i]);
  return tela(
    montado.length ? montado.map((m, i) => i + 1 + ' · ' + m).join('\n') : 'Montagem vazia',
    erro < 0 && montado.length === alvo.length,
    montado.length > alvo.length || (erro >= 0 && erro < montado.length)
      ? 'Reveja a etapa ' +
          (erro < 0 ? alvo.length + 1 : erro + 1) +
          '. Use Desfazer para retirar a última peça. ' +
          (pistas[erro] || '')
      : pistas[erro],
    conclusao,
    medidor(erro < 0 ? alvo.length : erro, alvo.length),
  );
};
export const oficinas: Cenas = {
  'tube-prova': (s) =>
    caso(
      s
        ? 'Uma turma só tem uma folha e dois apoios. Mostre a dobra e as duas bases no mesmo plano, sem identificar os alunos.'
        : 'A professora quer ver como a ponte cede. Enquadre os dois apoios e registre a primeira carga que derruba a folha plana.',
      [
        escolha('Material', 'Folha plana', 'Sanfona'),
        faixa('Fichas', 0, 5),
        faixa('Zoom em %', 0, 70, 60),
        chave('Exibir nomes da turma'),
      ],
      (d, n, z, nomes) => {
        const dobra = d === 'Sanfona',
          queda = !dobra && +n >= 3,
          aberto = +z <= 20;
        return tela(
          d +
            ' · ' +
            n +
            ' fichas\n' +
            (queda ? 'A folha cedeu' : 'A folha está apoiada') +
            '\n' +
            (aberto ? 'Dois apoios visíveis' : 'Fora de quadro · extremidades') +
            '\nCréditos · ' +
            (nomes ? 'nomes visíveis' : 'somente equipe'),
          aberto && !nomes && (s ? dobra && +n === 0 : !dobra && +n === 3),
          nomes
            ? 'Retire os nomes. O experimento funciona mostrando apenas as mãos e os materiais.'
            : !aberto
              ? 'Reduza a ampliação até ver onde o papel encosta.'
              : s
                ? 'A turma precisa enxergar a dobra antes de colocar qualquer peso.'
                : 'Nesta simulação a primeira queda muda o desenho. Suba uma ficha por vez e volte uma se necessário.',
          'O quadro permite repetir o ensaio. As cargas desta cena são inventadas. Teste os limites do seu papel.',
          papel(+dobra, +n, queda, +z),
        );
      },
    ),
  'tube-nicho': (s) =>
    caso(
      s
        ? 'Bia só tem papel e dez minutos com adultos. Quantas perguntas ainda podem virar uma demonstração?'
        : 'Há quinze minutos disponíveis com crianças. Encontre as pautas que cabem nesse recorte e registre a quantidade.',
      [
        escolha('Público', 'Todos', 'Adultos', 'Crianças'),
        faixa('Tempo disponível', 5, 30, 30),
        campo('Quantidade de pautas viáveis'),
      ],
      (p, t, q) => {
        const banco: [string, string, number][] = [
          ['Ponte de papel', 'Crianças', 12],
          ['Dobra de carta', 'Adultos', 8],
          ['Barco de papel', 'Crianças', 15],
          ['Arquivo dobrável', 'Adultos', 25],
          ['Pipa', 'Crianças', 30],
        ];
        const lista = banco.filter(([, g, m]) => (p === 'Todos' || p === g) && m <= +t);
        return tela(
          'Pautas com papel\n' + lista.map(([a, , b]) => a + ' · ' + b + ' min').join('\n'),
          p === (s ? 'Adultos' : 'Crianças') && +t === (s ? 10 : 15) && +q === lista.length,
          p === 'Todos'
            ? 'Defina quem vai repetir a atividade.'
            : +t !== (s ? 10 : 15)
              ? 'Use o tempo disponível completo como teto.'
              : 'Conte as pautas que sobraram para esse grupo.',
          'Você transformou um assunto amplo numa fila de ideias testáveis. Ainda falta saber qual dúvida as pessoas têm.',
        );
      },
    ),
  'tube-auditoria': (s) => {
    const v = s ? [90, 75, 60, 600, 30] : [20, 60, 30, 200, 40],
      meio = [...v].sort((a, b) => a - b)[2];
    return caso(
      s
        ? 'Outra semana trouxe um pico maior. Encontre a mediana e calcule quantas vezes o pico vale esse valor.'
        : 'Ordene as visitas dos cinco vídeos, encontre o valor do meio e calcule a razão entre o pico e esse valor.',
      [chave('Ordenar do menor ao maior'), campo('Mediana'), campo('Pico dividido pela mediana')],
      (o, m, r) => {
        const valores = o ? [...v].sort((a, b) => a - b) : v;
        return tela(
          'Mesmo canal · sete dias por vídeo\n' +
            valores.join('   ') +
            '\nMédia · ' +
            v.reduce((a, b) => a + b) / 5,
          !!o && +m === meio && +r === Math.max(...v) / meio,
          !o
            ? 'Ordene as barras antes de procurar o centro.'
            : +m !== meio
              ? 'A média muda muito com o pico. Leia a terceira posição na fila ordenada.'
              : 'Divida a maior contagem pela terceira.',
          'O pico virou uma pergunta de pesquisa. Para atribuí-lo à pauta, investigue também distribuição, capa e época.',
          barras(valores),
        );
      },
    );
  },
  'tube-apuracao': (s) =>
    caso(
      s
        ? 'O teste de ontem usou um vão de 20 cm e quatro fichas. Reproduza a carga na folha dobrada sem trocar o papel.'
        : 'A folha plana cedeu com três fichas entre apoios de 15 cm. Isole o efeito da dobra na segunda tomada.',
      [
        faixa('Distância em cm', 10, 25, 12),
        faixa('Carga em fichas', 1, 5),
        escolha('Folha', 'Cartolina', 'Mesmo papel'),
      ],
      (d, n, p) =>
        tela(
          'Ensaio B · sanfona\n' + d + ' cm · ' + n + ' fichas\n' + p + ' · carga sustentada',
          +d === (s ? 20 : 15) && +n === (s ? 4 : 3) && p === 'Mesmo papel',
          p === 'Cartolina'
            ? 'Uma espessura nova introduz outra possível explicação.'
            : +d !== (s ? 20 : 15)
              ? 'Reproduza a distância do registro anterior.'
              : 'A carga também precisa coincidir.',
          'Nessas condições fictícias a sanfona sustentou o peso. O resultado não estabelece um limite universal.',
          papel(1, +n, false, 0, +d),
        ),
    ),
  'tube-embalagem': (s) =>
    caso(
      s
        ? 'A filmagem registra o efeito da distância entre os apoios. Prepare título e primeira imagem para essa pergunta.'
        : 'A gravação testa a dobra de uma folha. Mostre na capa e na abertura a mesma pergunta que o título promete.',
      [
        escolha('Título', 'Quanto custa?', 'A dobra ajuda?', 'O vão muda a queda?'),
        escolha('Capa', 'Moedas', 'Duas distâncias', 'Folha e sanfona'),
        escolha('Primeiro plano', 'Logo', 'Dobra', 'Régua'),
      ],
      (t, c, p) => {
        const titulo = s ? 'O vão muda a queda?' : 'A dobra ajuda?',
          capa = s ? 'Duas distâncias' : 'Folha e sanfona';
        return tela(
          'No feed · ' + t + '\nImagem · ' + c + '\nAo abrir · ' + p,
          t === titulo && c === capa && p === (s ? 'Régua' : 'Dobra'),
          t !== titulo
            ? 'A pergunta precisa ser respondida pela gravação disponível.'
            : c !== capa
              ? 'A pessoa que só viu a imagem esperaria o mesmo teste?'
              : 'Troque a vinheta pelo primeiro indício da variável que você mediu.',
          'Imagem, texto e começo apontam para a mesma dúvida. Agora vale testar a leitura em miniatura.',
          c === 'Moedas'
            ? barras([3, 6, 2])
            : papel(+(c === 'Folha e sanfona'), 2, false, 0, c === 'Duas distâncias' ? 20 : 15),
        );
      },
    ),
  'tube-roteiro': (s) => {
    const cenas = s
      ? [
          'Carga igual',
          'Dobra em detalhe',
          'Pergunta sobre o vão',
          'Régua nos apoios',
          'Resultado dos dois vãos',
        ]
      : ['O papel cede', 'A pergunta', 'Apenas a dobra muda', 'Inscreva-se', 'Duas pontes sob a mesma carga'];
    return caso(
      s
        ? 'O novo episódio investiga distância. Monte quatro planos. Mostre primeiro o que muda e depois o que ficou igual.'
        : 'Monte quatro planos. Abra com a imagem da falha, transforme-a em pergunta, mostre a mudança e termine com a evidência.',
      [fila('Acrescentar ao roteiro', ...cenas)],
      (log) =>
        sequencia(
          log,
          cenas,
          s ? [2, 3, 0, 4] : [0, 1, 2, 4],
          'A última imagem responde ao que a abertura fez o público perguntar.',
          s
            ? [
                'Apresente a pergunta sobre distância.',
                'Qual ferramenta revela o vão?',
                'Mostre a condição de controle.',
                'Entregue os dois resultados.',
              ]
            : [
                'Mostre algo que peça uma explicação.',
                'Dê nome à dúvida.',
                'Apresente a única mudança.',
                'Use um plano que permita conferir o resultado.',
              ],
        ),
    );
  },
  'tube-montagem': (s) => {
    const a = s ? 7 : 3,
      b = s ? 12 : 9;
    return caso(
      s
        ? 'O movimento mudou de lugar. Guarde um segundo antes e dois depois, sem levar as sobras.'
        : 'Mantenha a ação inteira com um segundo de margem em cada ponta. Corte o resto.',
      [faixa('Entrada em segundos', 0, 14), faixa('Saída em segundos', 1, 15, 15)],
      (i, f) =>
        tela(
          'Laranja · ação de ' +
            a +
            ' a ' +
            b +
            ' s\nAzul · trecho de ' +
            i +
            ' a ' +
            f +
            ' s\nDuração · ' +
            Math.max(0, +f - +i) +
            ' s',
          +i === a - 1 && +f === b + (s ? 2 : 1),
          +i >= +f
            ? 'A saída precisa vir depois da entrada.'
            : +i !== a - 1
              ? 'Recue um segundo em relação ao começo da ação.'
              : 'Confira a margem após o último movimento.',
          'A pessoa vê o gesto inteiro e tem tempo para ler o resultado.',
          fita(+i, +f, a, b),
        ),
    );
  },
  'tube-voz': (s) => {
    const alvo = s ? 4 : 8;
    return caso(
      s
        ? 'A segunda fala ficou separada da primeira por uma pausa longa. Encontre a emenda contínua.'
        : 'Os números estão se atropelando. Mova a segunda fala até o limite da primeira e ouça a emenda.',
      [faixa('Deslocamento em décimos de segundo', 0, 10, s ? 10 : 0)],
      (n) => {
        const onda = (x: number, y: number, d: number[], c: string) =>
          repetir(d.length, (i) => bloco(x + i * 2, y - d[i], 1, d[i] * 2, c));
        return tela(
          'Trecho 1 termina em ' + (6 + alvo) / 10 + ' s\nTrecho 2 começa em ' + (6 + +n) / 10 + ' s',
          +n === alvo,
          +n < alvo
            ? 'As formas de onda ainda se sobrepõem no tempo.'
            : 'A faixa escura entre elas é silêncio. Reduza o atraso.',
          'O instante de saída coincide com a entrada da outra fala. Na gravação real, escute também respiração e ritmo.',
          svg(
            onda(6, 24, ondas[s ? 2 : 0], azul) +
              onda(36 + +n * 5, 55, ondas[s ? 3 : 1], laranja) +
              bloco(36 + alvo * 5, 5, 1, 66, branco),
          ),
        );
      },
    );
  },
  'tube-publicacao': (s) =>
    caso(
      s
        ? 'Agora apenas a professora convidada pode assistir. Ela vai revisar a legenda, sem permissão para editar o canal.'
        : 'Envie o corte para a equipe por link, sem aparecer na pesquisa. Confira a reprodução fora da conta antes da estreia.',
      [
        escolha('Visibilidade', 'Público', 'Privado', 'Não listado'),
        chave('Convidar a professora pelo e-mail'),
        chave('Testar com o perfil de destino'),
      ],
      (v, p, t) => {
        const acesso = v !== 'Privado' || !!p;
        return tela(
          'Pesquisa · ' +
            (v === 'Público' ? 'pode aparecer' : 'fora da listagem comum') +
            '\nQuem recebe o link · ' +
            (v === 'Privado' ? 'só convidados' : 'pode repassar') +
            '\nTeste · ' +
            (!t ? 'pendente' : acesso ? 'reproduziu' : 'acesso negado'),
          !!t && v === (s ? 'Privado' : 'Não listado') && !!p === s,
          v === 'Público'
            ? 'O vídeo poderia aparecer nas recomendações.'
            : s && v !== 'Privado'
              ? 'Um link não listado ainda pode circular.'
              : !!p !== s
                ? 'Confira se o convite individual foi pedido.'
                : !acesso
                  ? 'O perfil precisa de acesso.'
                  : 'Simule a abertura pela pessoa que vai revisar.',
          'O teste de acesso foi realizado no papel do destinatário. A permissão de assistir não dá acesso à edição do canal.',
        );
      },
    ),
  'tube-analytics': (s) => {
    const linhas = s
      ? [
          [800, 32],
          [200, 20],
        ]
      : [
          [200, 20],
          [800, 32],
        ];
    return caso(
      s
        ? 'A origem com mais impressões mudou. Calcule a taxa da Busca e a taxa geral sem fazer média simples.'
        : 'Os dois públicos receberam quantidades diferentes de impressões. Leia a taxa da Busca e calcule a taxa do vídeo inteiro.',
      [
        escolha('Origem em destaque', 'Página inicial', 'Busca'),
        campo('CTR da Busca em %'),
        campo('CTR total em %'),
      ],
      (o, b, t) => {
        const linha = linhas[+(o === 'Busca')];
        return tela(
          'Impressões → cliques atribuídos\nPágina inicial · ' +
            linhas[0].join(' → ') +
            '\nBusca · ' +
            linhas[1].join(' → ') +
            '\nTotal · 1.000 → 52\nFoco · ' +
            linha.join(' → '),
          o === 'Busca' &&
            Number(b.replace(',', '.')) === (linha[1] * 100) / linha[0] &&
            Number(t.replace(',', '.')) === 5.2,
          o !== 'Busca'
            ? 'Isole a Busca para ler seu denominador.'
            : +b !== (linha[1] * 100) / linha[0]
              ? 'Use os cliques dessa origem divididos pelas impressões dela e multiplique por 100.'
              : 'Para o vídeo todo, use os dois totais. Cada impressão tem o mesmo peso.',
          'A taxa geral foi 5,2% nas duas distribuições. As origens explicam por que a leitura por segmento muda.',
          barras(linhas.map((x) => x[0])),
        );
      },
    );
  },
  'tube-escala': (s) =>
    caso(
      s
        ? 'A tradução chega mais tarde. A frase “Fold the paper” precisa cobrir a fala de 5 a 8 segundos.'
        : 'A revisão encontrou uma palavra errada. Legende a fala “Dobre o papel” entre 2 e 5 segundos.',
      [
        campo('Texto da legenda', s ? 'Fold the tape' : 'Dobre o pano'),
        faixa('Entrada', 0, 9, 1),
        faixa('Saída', 1, 10, 7),
      ],
      (t, a, b) => {
        const i = s ? 5 : 2,
          f = s ? 8 : 5,
          correto = normal(t).replace(/[.!]$/, '') === (s ? 'fold the paper' : 'dobre o papel');
        return tela(
          '1\n00:00:0' + a + ',000 --> 00:00:' + b.padStart(2, '0') + ',000\n' + t,
          correto && +a === i && +b === f,
          !correto
            ? 'Compare o objeto citado na fala com a última palavra da legenda.'
            : 'Alinhe o trecho azul à faixa de voz laranja.',
          'A unidade de legenda está sincronizada. No laboratório extra você pode exportar um arquivo SRT completo.',
          fita(+a, +b, i, f, 15),
        );
      },
    ),
  'tube-escala-conta': (s) => {
    const horas = s ? 32 : 18,
      fixo = s ? 6 : 3,
      edicao = s ? 4 : 3;
    return caso(
      s
        ? 'A equipe ganhou horas e a edição ficou mais longa. Calcule quantos episódios inteiros cabem e o tempo que sobra.'
        : 'Proteja as horas de revisão. Descubra o máximo de episódios completos e a folga da semana.',
      [faixa('Episódios', 0, 7), campo('Horas restantes')],
      (n, r) => {
        const custo = edicao + 2,
          sobra = horas - fixo - custo * +n;
        return tela(
          'Semana · ' +
            horas +
            ' h\nRevisão coletiva · ' +
            fixo +
            ' h\nPor episódio · 2 h de pauta + ' +
            edicao +
            ' h de edição\nComprometido · ' +
            (horas - sobra) +
            ' h',
          sobra >= 0 && sobra < custo && !!r.trim() && +r === sobra,
          sobra < 0
            ? 'O trabalho passou do limite semanal.'
            : sobra >= custo
              ? 'Ainda cabe outra pauta completa.'
              : 'Desconte do total todas as horas comprometidas, inclusive a revisão.',
          'O limite de produção inclui a checagem final. Uma fração de episódio fica para a próxima semana.',
          medidor(horas - sobra, horas),
        );
      },
    );
  },
  'tube-direitos': (s) =>
    caso(
      s
        ? 'A versão patrocinada precisa de música que permita uso comercial e de declaração da relação paga.'
        : 'O piloto será exibido só na escola. Use a autorização escolar da autora e registre o código do documento.',
      [
        escolha('Trilha', 'Sem licença', 'Tema de Ana', 'Tema de Gil'),
        campo('Código da autorização'),
        chave('Declarar promoção paga'),
      ],
      (m, c, p) =>
        tela(
          'Arquivo de autorizações\nAna · E12 · só escola\nGil · C31 · escola e campanha comercial\n\nEntrega · ' +
            m +
            ' / ' +
            (c || 'pendente') +
            '\nPromoção · ' +
            (p ? 'sim' : 'não'),
          m === (s ? 'Tema de Gil' : 'Tema de Ana') &&
            c.trim().toUpperCase() === (s ? 'C31' : 'E12') &&
            !!p === s,
          m === 'Sem licença'
            ? 'Crédito sozinho não documenta permissão.'
            : m !== (s ? 'Tema de Gil' : 'Tema de Ana')
              ? 'Leia o alcance autorizado para este uso.'
              : !!p !== s
                ? 'A relação comercial depende deste episódio. Confira o pedido.'
                : 'Associe a faixa ao documento correspondente.',
          'O registro liga o uso previsto à autorização. Os documentos e códigos são fictícios. A declaração comercial é uma verificação separada.',
        ),
    ),
  'tube-publicar-ou-nao': (s) =>
    caso(
      s
        ? 'A equipe usou IA apenas para organizar ideias. O episódio mostra gravação própria e tem patrocínio. Marque só as declarações pertinentes.'
        : 'A edição inclui uma enchente realista inventada numa praça real, sem patrocínio. Prepare a declaração e mostre que a equipe apurou o relato.',
      [
        chave('Declarar cena realista alterada ou sintética'),
        chave('Declarar relação comercial'),
        chave('Anexar registro da apuração própria'),
      ],
      (a, b, c) =>
        tela(
          'Revisão da equipe\nCena sintética relevante · ' +
            (a ? 'sim' : 'não') +
            '\nRelação paga · ' +
            (b ? 'sim' : 'não') +
            '\nApuração · ' +
            (c ? 'documentada' : 'ausente'),
          !!a !== s && !!b === s && !!c,
          !c
            ? 'A revisão interna precisa identificar a contribuição da equipe.'
            : !!a === s
              ? 'Distinga ajuda na escrita de uma cena realista que retrata algo que não ocorreu.'
              : 'Verifique se há relação comercial neste episódio.',
          'O registro editorial está pronto. Nenhuma dessas marcações garante aprovação para monetização.',
        ),
    ),
  'tube-projeto': (s) => {
    const p = s
      ? ['Reeditar a abertura', 'Medir a saída no trecho', 'Localizar perda em 12 s', 'Trocar capa']
      : ['Excluir o vídeo', 'Manter a abertura', 'Rever a capa', 'Medir cliques por impressão'];
    return caso(
      s
        ? 'Os cliques ficaram estáveis. O gráfico despenca antes da primeira prova. Monte um ciclo de investigação, alteração e medida.'
        : 'A taxa de cliques caiu na mesma origem e a retenção inicial ficou estável. Preserve a parte estável, mude uma peça e escolha como medir.',
      [fila('Plano do próximo episódio', ...p)],
      (log) =>
        sequencia(
          log,
          p,
          s ? [2, 0, 1] : [1, 2, 3],
          'Bia tem uma intervenção isolada e um sinal para acompanhar. Registre também o que faria abandonar essa hipótese.',
          [
            'Comece pelo que os dados permitem localizar ou preservar.',
            'Altere a peça ligada ao problema observado.',
            'Qual medida é sensível à alteração?',
          ],
        ),
    );
  },
  'imperio-da-referencia-a-pauta': (s) => {
    const dados = s
      ? ['Queda de 20 cm · 5 marcas', 'Queda de 40 cm · 9 marcas', 'Óleo de 40 cm · 2 marcas']
      : ['Papel seco · 3 marcas', 'Vidro seco · 8 marcas', 'Vidro molhado · 11 marcas'];
    return caso(
      s
        ? 'Bia quer investigar a altura usando só água. Escolha dois registros, do mais baixo ao mais alto, e calcule o aumento.'
        : 'Bia tem três registros de respingos de água à mesma altura. Investigue a troca de papel por vidro mantendo a superfície seca. Quantas marcas a mais?',
      [
        escolha('Primeiro plano', 'Sem plano', ...dados),
        escolha('Segundo plano', 'Sem plano', ...dados),
        campo('Diferença em marcas'),
      ],
      (a, b, n) =>
        tela(
          'Arquivo da câmera\n' + dados.join('\n') + '\n\nPauta\n' + a + ' → ' + b,
          a === dados[0] && b === dados[1] && +n === (s ? 4 : 5),
          a !== dados[0]
            ? 'Comece com a condição de partida.'
            : b !== dados[1]
              ? 'Troque uma variável. O terceiro registro muda também ' + (s ? 'o líquido.' : 'a umidade.')
              : 'Subtraia a contagem inicial da final.',
          'A pauta já indica o que filmar. Repita o teste antes de generalizar o achado.',
          barras(s ? [5, 9, 2] : [3, 8, 11]),
        ),
    );
  },
  'imperio-direcao-de-cena': (s) => {
    const x = s ? 110 : 45,
      y = s ? 42 : 28;
    return caso(
      'O corte interrompeu a queda. Alinhe a gota ao eixo do plano anterior e avance ' +
        (s ? 8 : 5) +
        ' pixels na vertical. O eixo Y cresce para baixo.',
      [faixa('Eixo X', 20, 140, 80), faixa('Altura Y', 14, 46)],
      (a, b) =>
        tela(
          'Fim do plano 1 · (' +
            x +
            ', ' +
            (y - (s ? 8 : 5)) +
            ')\nInício do plano 2 · (' +
            a +
            ', ' +
            b +
            ')',
          +a === x && +b === y,
          +a !== x
            ? 'A câmera está fixa. Um salto lateral sugere outra gota.'
            : 'Some o deslocamento ao Y anterior.',
          'O olho consegue seguir a queda através do corte.',
          gota(+a, +b).replace('</svg>', bloco(x - 1, 14, 2, y - 10, branco) + '</svg>'),
        ),
    );
  },
  'imperio-edicao-em-camadas': (s) =>
    caso(
      s
        ? 'Na abertura, mostre o título sobre o fundo, sem gota nem legenda.'
        : 'Na demonstração, deixe a gota visível com legenda. A cartela rosa é opaca.',
      [chave('V3 · cartela'), chave('V2 · gota'), chave('V1 · legenda')],
      (c, g, l) =>
        tela(
          'Monitor · de cima para baixo\n' +
            [c ? 'Cartela' : '—', g ? 'Gota' : '—', l ? 'Legenda' : '—'].join('\n'),
          s ? !!c && !g && !l : !c && !!g && !!l,
          c && g
            ? 'A cartela tampa a gota. Desligue a faixa que sobra.'
            : s
              ? 'Isole a cartela no monitor.'
              : 'Ative imagem e texto e retire a cobertura.',
          'As faixas permanecem editáveis. Confira também os quadros vizinhos.',
          gota(80, 37, !!l, !!c, !!g),
        ),
    ),
  'imperio-pronto-para-publicar': (s) => {
    const w = s ? 1280 : 1080,
      h = s ? 720 : 1920;
    return caso(
      'Exporte com largura de ' +
        w +
        ' px em ' +
        (s ? '16 por 9 para a TV.' : '9 por 16 para o celular.') +
        ' Coloque a legenda fora dos 15% inferiores reservados aos controles.',
      [
        campo('Altura em pixels'),
        faixa('Base da legenda em % da altura', 60, 100, 97),
        chave('Reproduzir o arquivo exportado'),
      ],
      (a, b, p) => {
        const altura = Math.min(72, Math.max(10, (40 * (+a || 0)) / w));
        return tela(
          w +
            ' × ' +
            (a || '?') +
            ' px\n' +
            (p
              ? +b > 85
                ? 'Controles sobre a legenda'
                : +a === h
                  ? 'Imagem inteira'
                  : 'Formato incorreto'
              : 'Prévia do projeto'),
          +a === h && +b <= 85 && !!p,
          +a !== h
            ? 'Divida a largura pelo primeiro número da proporção e multiplique pelo segundo.'
            : +b > 85
              ? 'A faixa rosa começa em 85%.'
              : 'Confira o arquivo fora do editor.',
          'A legenda cabe na área livre deste player. Outros aplicativos podem cobrir áreas diferentes.',
          svg(
            bloco(60, 3, 40, altura, azul) +
              bloco(60, 3 + 0.85 * altura, 40, 0.15 * altura, rosa) +
              bloco(63, 1 + (altura * +b) / 100, 34, 2, branco),
          ),
        );
      },
    );
  },
  'imperio-audiencia-sem-planilha-fantasia': (s) => {
    const v = s ? [200, 180, 160, 80] : [100, 90, 40, 35];
    return caso(
      'As barras contam espectadores da mesma turma a cada cinco segundos. Localize a maior queda em números absolutos e calcule qual porcentagem do grupo inicial chegou ao fim.',
      [faixa('Início do intervalo (s)', 0, 10), campo('Porcentagem final')],
      (a, b) =>
        tela(
          v.map((n, i) => 5 * i + ' s · ' + n).join('\n') + '\nJanela de ' + a + ' a ' + (+a + 5) + ' s',
          +a === (s ? 10 : 5) && +b === (s ? 40 : 35),
          +a !== (s ? 10 : 5)
            ? 'Subtraia cada par de barras vizinhas. Selecione o início do maior degrau.'
            : 'Divida a última contagem pela primeira e multiplique por cem.',
          'Volte ao trecho destacado. Os números localizam a saída, a explicação ainda precisa de teste.',
          barras(v),
        ),
    );
  },
  'imperio-piloto-uma-prova': (s) => {
    const p = s
      ? ['Mostrar as marcas', 'Repetir com vidro seco', 'Preparar papel seco', 'Aumentar a altura']
      : ['Mostrar resultado', 'Fixar a régua', 'Trocar de líquido', 'Soltar a gota'];
    return caso(
      s
        ? 'Monte um teste de superfícies. Comece no papel, mantenha o líquido e termine com a evidência.'
        : 'Monte três planos para que alguém consiga repetir o teste de altura, da preparação à marca.',
      [fila('Storyboard', ...p)],
      (log) =>
        sequencia(
          log,
          p,
          s ? [2, 1, 0] : [1, 3, 0],
          'Agora exiba sem som e peça ao colega para reconstruir o procedimento.',
          [
            'Qual é a condição inicial?',
            'Grave o gesto sem acrescentar variáveis.',
            'Mostre a consequência.',
          ],
        ),
    );
  },
  'ia-ambiente': (s) => {
    const porta = s ? 5173 : 3000,
      arq = s ? 'src/Feira.tsx' : 'public/index.html';
    return caso(
      'A IA disse que atualizou o horário da feira. Abra a prévia local correta e descubra qual arquivo contém o texto visível.',
      [
        chave('Iniciar servidor'),
        campo('Porta local'),
        escolha('Inspecionar', 'README.md', 'public/index.html', 'src/Feira.tsx'),
      ],
      (p, n, a) =>
        tela(
          (p ? 'Servidor em localhost:' + porta : 'Processo parado') +
            '\n' +
            (p && +n === porta ? 'Prévia · Feira às 16h · origem ' + arq : 'Sem conexão') +
            '\n' +
            a +
            ' → ' +
            (a === arq ? 'Feira às 16h' : 'Sem horário'),
          !!p && +n === porta && a === arq,
          !p
            ? 'O endereço só responde enquanto o processo roda.'
            : +n !== porta
              ? 'Leia o número depois de localhost.'
              : 'Siga a origem indicada na prévia.',
          'Você localizou a mudança no ambiente de trabalho. Falta testar o endereço público antes de anunciar.',
        ),
    );
  },
  'ia-memoria': (s) =>
    caso(
      s
        ? 'A equipe mudou para pnpm. Só este lote exige uma foto. Guarde as duas regras que o próximo agente deve seguir.'
        : 'O projeto usa npm e toda tela precisa de teste por teclado. Só hoje a feira abre às 16h. Guarde as regras permanentes.',
      [
        chave('Usar npm'),
        chave('Usar pnpm'),
        chave('Testar navegação por teclado'),
        chave(s ? 'Anexar a foto deste lote' : 'Abrir às 16h hoje'),
      ],
      (a, b, c, d) =>
        tela(
          'AGENTS.md\n' +
            [a && 'npm', b && 'pnpm', c && 'Conferir teclado', d && 'Exceção do dia']
              .filter(Boolean)
              .join('\n') +
            (s ? '\n\nPadrão vigente · teclado obrigatório' : ''),
          !!c && !d && (s ? !!b && !a : !!a && !b),
          d
            ? 'Uma tarefa com prazo pode virar orientação errada amanhã.'
            : a && b
              ? 'Dois gerenciadores deixam instruções conflitantes.'
              : 'Inclua como trabalhar e o que conferir em cada tela.',
          'Uma sessão nova recebe instruções aplicáveis sem herdar os detalhes do lote.',
        ),
    ),
  'ia-instrumentos': (s) => {
    const p = s
      ? ['Ler relatório', 'Abrir roteiro de acessibilidade', 'Executar navegador', 'Declarar que passou']
      : ['Executar testes', 'Publicar', 'Ler saída', 'Consultar roteiro de testes'];
    return caso(
      'Organize o trabalho para ' +
        (s ? 'examinar o foco da página' : 'validar a reserva') +
        '. Primeiro obtenha o procedimento, depois uma evidência que você possa interpretar.',
      [fila('Ações do agente', ...p)],
      (log) =>
        sequencia(
          log,
          p,
          s ? [1, 2, 0] : [3, 0, 2],
          'O procedimento orientou o uso da ferramenta. Leia as falhas antes de decidir se a entrega está pronta.',
          [
            'Qual item ensina o procedimento?',
            'Uma instrução sozinha não produz medições.',
            'Encontre o resultado da execução.',
          ],
        ),
    );
  },
  'ia-metricas': (s) => {
    const v = s ? [500, 900, 400] : [2900, 2300, 8000];
    return caso(
      'Na mesma máquina, investigue ' +
        (s ? 'a espera até o primeiro byte' : 'quando aparece o maior conteúdo visível') +
        '. Escolha o indicador, ordene mentalmente as três leituras e informe a mediana.',
      [escolha('Indicador', 'CLS', 'LCP', 'TTFB'), campo('Mediana em ms')],
      (a, n) =>
        tela(
          'Rodadas em ms\n' +
            v.join(' · ') +
            '\n' +
            a +
            ' → ' +
            (a === 'CLS'
              ? 'deslocamento visual, sem unidade'
              : a === 'LCP'
                ? 'conteúdo principal'
                : 'primeiro byte'),
          a === (s ? 'TTFB' : 'LCP') && +n === (s ? 500 : 2900),
          a !== (s ? 'TTFB' : 'LCP')
            ? 'Leia o significado do indicador no monitor.'
            : 'Ordene do menor ao maior e use o número do meio.',
          'A mediana reduz a influência de uma leitura extrema. Guarde também os três valores brutos.',
          barras(v),
        ),
    );
  },
  'ia-guardrails': (s) => {
    const limite = s ? 100 : 140;
    return caso(
      'A celebração atrasou o clique. Preserve o máximo de partículas em grupos de dez dentro de ' +
        limite +
        ' ms e mantenha a confirmação legível com movimento reduzido.',
      [
        faixa('Grupos de dez', 0, 10, 10),
        chave('Manter mensagem estática'),
        chave('Testar com movimento reduzido'),
      ],
      (a, b, c) => {
        const ms = 60 + 20 * +a;
        return tela(
          'Modelo de treino · 60 ms + 20 por grupo\nNormal · ' +
            ms +
            ' ms\nReduzido · ' +
            (c ? (b ? 'Reserva feita' : 'Tela vazia') : 'sem teste'),
          ms === limite && !!b && !!c,
          ms > limite
            ? 'Reduza o trabalho por clique.'
            : ms < limite
              ? 'Ainda cabe mais um grupo no orçamento.'
              : 'Desligue o movimento no teste. O que confirma a reserva?',
          'A mensagem sobrevive sem animação e a versão normal cabe no orçamento simulado.',
          svg(
            repetir(c ? 0 : +a * 10, (i) => bloco((i * 23) % 156, (i * 17) % 52, 3, 4, cor[i % 4])) +
              (b ? bloco(30, 62, 100, 9, verde) : ''),
          ),
        );
      },
    );
  },
  'ia-entrega': (s) => {
    const hash = s ? 'd81' : 'b32';
    return caso(
      'A correção está no commit ' +
        hash +
        '. Escolha o destino que roda esse código, valide o primeiro clique e prepare o relato sem expor credenciais.',
      [
        escolha('Destino', 'Local', s ? 'Prévia' : 'Produção', s ? 'Produção' : 'Prévia'),
        chave('Testar Onde retirar'),
        campo('Número da mesa observada'),
        chave('Incluir token de acesso'),
      ],
      (a, b, n, t) => {
        const ok = a === 'Prévia';
        return tela(
          a +
            ' · ' +
            (ok ? hash : 'a10') +
            '\n' +
            (b ? (ok ? 'Retirada · mesa ' + (s ? 7 : 2) : 'Cadastro') : 'Aguardando clique') +
            '\n' +
            (t ? 'Segredo no relato' : 'Sem credenciais'),
          ok && !!b && +n === (s ? 7 : 2) && !t,
          t
            ? 'Remova a credencial do relato.'
            : !ok
              ? 'Verifique o identificador da versão no destino.'
              : 'Observe a mesa depois do clique.',
          'Relate a versão e o comportamento observado. A produção ainda precisa receber e validar a mudança.',
        );
      },
    );
  },
};
