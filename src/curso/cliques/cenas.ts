import bancada from './bancada.png?url';
import bilhete from './bilhete.png?url';
import horta from './horta.png?url';
import cinema from './cinema.png?url';
import radio from './radio.png?url';
import type { Cena } from './cidade';
import {
  caso,
  copiar,
  encerrar,
  fracao,
  lote,
  medido,
  nomes,
  num,
  origens,
  pct,
  ponte,
  relatorios,
  somar,
  taxa,
  torre,
  type Progresso,
} from './modelo';

type Tela = {
  titulo: string;
  fala: string;
  palco?: Cena;
  imagem?: string;
  descricao: string;
  dados: string;
  acoes: string;
  passo: string;
  exemplo?: string;
};
const botao = (id: string, texto: string, atributos = '') =>
  `<button type="button" data-acao="${id}" ${atributos}>${texto}</button>`;
const avancar = (texto: string) => botao('seguir', texto, 'class="principal"');
const par = (a: string, b: string) => `<div class="ct-par">${a}${b}</div>`;
const linha = (titulo: string, texto: string) => `<div>${titulo}<strong>${texto}</strong></div>`;
const dado = (titulo: string, valor: string) =>
  `<div class="ct-dado"><span>${titulo}</span><strong>${valor}</strong></div>`;

function inicio(): Tela {
  return {
    titulo: 'Antes de refazer a foto',
    fala: 'Você que edita meus vídeos, me ajuda? Já vou desmontar a torre de jornal pra liberar a mesa.',
    imagem: bancada,
    descricao:
      'Na mesa iluminada, uma ponte de papel e uma torre de jornal. A câmera está pronta para outra foto da torre.',
    dados: par(linha('Ponte de papel', '140 visualizações'), linha('Torre de jornal', '200 visualizações')),
    passo: 'Oficina da Bia · Primeira semana de cada vídeo',
    exemplo:
      'O vídeo da torre teve mais visualizações, mas a taxa de cliques caiu de 5,5% pra 2,9%. Será que refaço a foto da capa?',
    acoes: avancar('Investigar as 200 visualizações →'),
  };
}

function caminhos(p: Progresso): Tela {
  const { separou } = p;
  return {
    palco: { tipo: 'caminhos', dentro: medido.visualizacoes, fora: torre.externas, separar: separou },
    descricao: separou
      ? 'Só o caminho da miniatura aparece destacado. Os acessos pelo site da escola continuam no total do vídeo.'
      : 'Dois caminhos chegam ao vídeo da torre. O primeiro passa pela capa no YouTube. O segundo começa em um link da escola.',
    titulo: separou ? 'De onde vêm os 2,9%?' : 'Dá pra ver o vídeo sem clicar na capa?',
    fala: separou
      ? 'O YouTube registrou 4.000 exibições da capa da torre. Cada uma é uma impressão. Em 115 delas, alguém abriu o vídeo. Essa proporção é a taxa de cliques, ou CTR.'
      : 'Sim. A escola publicou um link direto. Quem entrou por ali viu o vídeo sem precisar escolher a capa no YouTube. Toque nos monitores para seguir cada caminho.',
    dados: par(linha('Capa no YouTube', '115 visualizações'), linha('Link da escola', '85 visualizações')),
    passo: separou
      ? 'Só as 115 da capa entram no cálculo da taxa'
      : 'Visualizações da torre · 115 + 85 = 200',
    exemplo: separou ? '115 ÷ 4.000 × 100 = 2,875%. A Bia vê o valor arredondado, 2,9%.' : undefined,
    acoes: separou
      ? avancar('Ver a capa a cada 100 impressões →')
      : botao('separar', 'Isolar quem abriu pela capa', 'class="principal"'),
  };
}

function comparar(p: Progresso): Tela {
  const filme = p.filme === 'ponte' ? ponte : torre;
  const { navegacao: n, pesquisa: b } = filme.origens;
  const mostrar = (id: 'ponte' | 'torre', nome: string) =>
    botao(id, nome, `aria-pressed="${p.filme === id}"`);
  return {
    titulo: p.conheceuPonte ? 'A taxa de cada lugar se manteve.' : 'Uma capa, dois lugares',
    fala: p.conheceuPonte
      ? 'Nos dois vídeos, a cada 100 impressões, 9 viraram visualizações na navegação e 2 na pesquisa. Olhe agora quantas impressões cada lugar recebeu.'
      : 'A capa aparece na navegação, como na página inicial, e nos resultados de pesquisa. Cada tela mostra 100 impressões. Cada ▶ marca uma visualização, em média. A barra azul mostra a parcela das impressões de cada lugar.',
    palco: {
      tipo: 'amostras',
      esquerda: taxa(n),
      direita: taxa(b),
      filme: p.filme,
      parte: n.impressoes / somar(filme).impressoes,
    },
    descricao: `${filme.nome}. A cada 100 impressões, ${taxa(n)} visualizações na navegação e ${taxa(b)} na pesquisa.`,
    dados: par(
      ...(origens.map((o) => linha(nomes[o] + ' · ' + pct(filme.origens[o]), fracao(filme.origens[o]))) as [
        string,
        string,
      ]),
    ),
    passo: filme.nome + ' · Visualizações da capa ÷ impressões',
    exemplo: p.conheceuPonte
      ? 'Na ponte, metade das impressões veio da pesquisa. Na torre, foram 3.500 de 4.000. Será que isso basta pra explicar a queda?'
      : undefined,
    acoes:
      par(mostrar('torre', 'Torre · 2,9%'), mostrar('ponte', 'Ponte · 5,5%')) +
      (p.conheceuPonte
        ? avancar('Testar sem trocar a foto →')
        : '<p class="ct-pista">Abra a Ponte. Quantos sinais de play mudam?</p>'),
  };
}

function laboratorio(p: Progresso, anterior: number): Tela {
  const ensaio = copiar(torre, p.nav);
  const igual = p.nav === ensaio.blocos / 2;
  const n = ensaio.navegacao,
    b = ensaio.pesquisa;
  const original = n.impressoes === torre.origens.navegacao.impressoes;
  const pista = igual
    ? 'A foto é a mesma. Metade das impressões em cada lugar dá 180 + 40 = 220. Isso explica os 5,5% sem dizer se outra foto ajudaria.'
    : original
      ? 'O total fica em 4.000. O que acontece com a média se a navegação ganhar espaço?'
      : `A cada ${lote} impressões que passam da pesquisa para a navegação, saem ${b.deCadaLote} visualizações e entram ${n.deCadaLote}. A foto continua igual. Tente chegar aos 5,5% da ponte.`;
  return {
    titulo: p.responder ? 'Qual número vai no histórico?' : 'Será que dá pra voltar a 5,5%?',
    fala: p.responder
      ? 'Bia quer guardar o resultado real da torre para comparar com a próxima publicação. Qual foi a quantidade de visualizações pela capa?'
      : 'Mova a barra. Cada bloco colorido vale 500 impressões. A cada 100, a navegação rende 9 visualizações e a pesquisa, 2. As linhas claras mostram quantas vieram de cada lugar.',
    palco: {
      tipo: 'mistura',
      nav: p.nav,
      anterior,
      total: ensaio.blocos,
      porLote: [n.deCadaLote, b.deCadaLote],
    },
    descricao: `Na simulação, ${fracao(n)} na navegação e ${fracao(b)} na pesquisa. ${ensaio.visualizacoes} visualizações pela capa.`,
    dados:
      dado('Medido', fracao(medido) + ' · ' + pct(medido, 1)) +
      dado('Simulação', fracao(ensaio) + ' · ' + pct(ensaio, 1)),
    passo: 'Torre de jornal · Visualizações pela capa',
    acoes: p.responder
      ? par(botao('bia-115', 'Anexar 115'), botao('bia-220', 'Anexar 220'))
      : `<p class="ct-pista">${pista}</p>` +
        (igual
          ? avancar('Preparar o bilhete da Bia →')
          : par(botao('real', 'Como foi'), botao('metade', 'Metade em cada'))),
  };
}

const fotos = { horta, cinema, radio };
const propostas = {
  horta:
    'Bia guardou a câmera. Chegaram dois pedidos de revisão. Na horta, a taxa geral subiu. Compare os dois vídeos em cada origem e sinalize qualquer queda.',
  cinema:
    'A mesma alta apareceu nos curtas da praça. Será que a mesma explicação serve? Procure uma queda dentro de cada origem.',
  radio: 'Na rádio, também foram de 6% para 7%. Qual origem merece uma investigação desta vez?',
};
const conclusoes = {
  horta:
    'Na pesquisa, as visualizações dobraram, mas as impressões triplicaram. A taxa caiu de 12% para 8%. Vale conferir o que as pessoas buscaram.',
  cinema:
    'A navegação ficou em 4% e a pesquisa em 8%. Com mais impressões na pesquisa, a taxa total subiu sem melhora em nenhuma origem.',
  radio:
    'Na navegação a taxa caiu de 12% para 8%. Antes de trocar a capa, confira em quais páginas os dois vídeos apareceram.',
};

function avaliacao(p: Progresso): Tela {
  const id = caso(p);
  const { A, B, serie } = relatorios[id];
  const origem = p.porOrigem;
  const a = A.origens[origem],
    b = B.origens[origem];
  const feito = p.acertou[p.etapa - 4];
  const abas = origens.map((o) => botao(o, nomes[o], `aria-pressed="${o === origem}"`)) as [string, string];
  const chamada = `<div class="ct-caso"><img width="120" height="68" src="${fotos[id]}" alt=""><span>${serie}<strong>${pct(somar(A))} → ${pct(somar(B))} no total</strong></span></div>`;
  const decidir =
    botao('marcar-' + origem, 'Marcar queda em ' + nomes[origem].toLowerCase()) +
    botao('marcar-nenhuma', 'Nenhuma das duas taxas caiu');
  return {
    titulo: feito
      ? 'O que a média escondeu'
      : id === 'horta'
        ? 'Melhorou em todo lugar?'
        : id === 'cinema'
          ? 'Mesma alta, mesma causa?'
          : 'Última revisão da rádio',
    fala: feito ? conclusoes[id] : propostas[id],
    palco: { tipo: 'amostras', esquerda: taxa(a), direita: taxa(b), tema: id },
    descricao: `${nomes[origem]}. ${A.nome}: ${pct(a)}. ${B.nome}: ${pct(b)}. Cada tela representa 100 impressões.`,
    dados: par(linha(A.nome + ' · ' + pct(a), fracao(a)), linha(B.nome + ' · ' + pct(b), fracao(b))),
    passo: nomes[origem] + ' · Visualizações pela capa ÷ impressões',
    acoes:
      chamada +
      par(...abas) +
      (feito
        ? avancar(
            p.etapa === 4
              ? 'Abrir o caso do cinema →'
              : encerrar(p)
                ? 'Voltar ao estúdio da Bia →'
                : 'Abrir o caso da rádio →',
          )
        : !p.abriuPesquisa
          ? '<p class="ct-pista">Compare também a pesquisa. Depois, marque a origem em que a taxa caiu, se houver.</p>'
          : decidir),
  };
}

function final(salvo: boolean): Tela {
  return {
    titulo: salvo ? 'Da bancada pra cidade' : '“Ainda bem que a gente conferiu.”',
    fala: salvo
      ? 'Olha o fim do nosso vídeo! As duas maquetes juntas. Quando for revisar o seu canal, abra o caderno e use o bilhete pra comparar os vídeos.'
      : 'Guardei a câmera. Agora entendi por que a média caiu mesmo com as taxas de cada lugar estáveis. Pode deixar um bilhete pra próxima edição?',
    imagem: salvo ? undefined : bilhete,
    palco: salvo ? { tipo: 'estreia' } : undefined,
    descricao: salvo
      ? 'O vídeo está pronto. A ponte e a torre de papel se erguem junto à baía, e um avião de papel cruza a cidade.'
      : 'A câmera saiu da bancada. Um bilhete ficou entre as maquetes.',
    dados: par(linha('Torre · medido', '115 · 2,9%'), linha('Meio a meio', '220 · 5,5%')),
    passo: 'Mesmas 4.000 impressões',
    acoes: `<label for="ct-nota">Bilhete para a próxima edição</label><textarea id="ct-nota" rows="4" maxlength="850"></textarea><div class="ct-comandos">${botao('copiar', 'Copiar') + botao('baixar', 'Baixar bilhete')}${botao('salvar', 'Concluir aula', 'class="principal"')}</div>`,
  };
}
export const notaInicial =
  'Torre de jornal · 7 dias. Foram 115 visualizações de 4.000 impressões (2,9%). A pesquisa ganhou peso. As taxas por origem ficaram iguais às da ponte. Antes de trocar uma capa, compare as mesmas origens e o mesmo período.';
export function montarTela(p: Progresso, prev: number, salvo = false) {
  switch (p.etapa) {
    case 0:
      return inicio();
    case 1:
      return caminhos(p);
    case 2:
      return comparar(p);
    case 3:
      return laboratorio(p, prev);
    case 7:
      return final(salvo);
    default:
      return avaliacao(p);
  }
}
