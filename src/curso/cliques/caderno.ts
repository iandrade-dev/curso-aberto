import { pct, medido, somar, ponte } from './modelo';

// Mesmos episódios e mesmo recorte da prática. Texto autoral, sem material de terceiros.
export const caderno = {
  objective:
    'A torre teve 200 visualizações, contra 140 da ponte. Mas a taxa de cliques caiu. Vale refazer a capa? Leia os primeiros sete dias de cada vídeo. Os dados são fictícios.',
  sections: [
    {
      title: 'Por que 200 dividido por 4.000 dá a resposta errada?',
      text: 'Uma impressão é uma exibição da miniatura que o YouTube registrou. A taxa de cliques das impressões (CTR) conta as visualizações que vieram dessas exibições. Uma visita pelo link no site da escola conta como visualização, mas não veio de uma impressão no YouTube.\n\nNeste exemplo só há três caminhos. No relatório real, confira o campo de visualizações de impressões. Subtrair o tráfego externo do total não resolve todos os casos.',
      example:
        'Torre de jornal: 85 das 200 vieram da escola. Foram 115 visualizações a partir de 4.000 impressões: ' +
        pct(medido) +
        '.\nPonte de papel: 30 das 140 foram externas. Foram 110 visualizações a partir de 2.000 impressões: ' +
        pct(somar(ponte)) +
        '.',
    },
    {
      title: 'Duas taxas ficaram iguais. A média caiu.',
      text: 'Na navegação, como na página inicial, cada vídeo teve 9 visualizações por 100 impressões. Na pesquisa, cada um teve 2 por 100. A diferença está em quantas vezes a capa apareceu em cada lugar.',
      example:
        'Ponte: 90 de 1.000 na navegação e 20 de 1.000 na pesquisa.\nTorre: 45 de 500 na navegação e 70 de 3.500 na pesquisa.\n\nEm vez de tirar a média simples dos dois percentuais, some as visualizações de impressões e divida pela soma das impressões. Na Torre, a pesquisa responde por 7 de cada 8 impressões. A taxa de 2% pesa mais.',
    },
    {
      title: 'Experimente mudar só a distribuição',
      text: 'Imagine 2.000 impressões da Torre na navegação e 2.000 na pesquisa. Se as taxas se mantivessem, seriam 180 + 40 = 220 visualizações de impressões. A taxa seria 5,5%, a mesma da Ponte. O vídeo continuaria com as 115 que registramos. A conta de 220 é uma hipótese, não uma previsão.',
      example:
        'A mudança na distribuição explica a diferença entre os totais neste recorte. Ela não mostra por que o público chegou por outros caminhos, nem prova que trocar a capa ajudaria.',
    },
    {
      title: 'Quando a taxa sobe e esconde uma queda',
      text: 'Duas receitas da feira tiveram 1.000 impressões cada. A primeira teve 70 visualizações de impressões (7%) e a segunda, 75 (7,5%). Na página inicial, a primeira teve 30 de 600 e a segunda, 15 de 400. O que aconteceu ali?',
      example:
        'Na página inicial, a taxa caiu de 5% para 3,75%. Na pesquisa, ficou em 10% nos dois vídeos: 40 de 400 e 60 de 600. O vídeo que recebeu mais impressões da pesquisa teve uma taxa total maior, apesar da queda na página inicial.',
    },
    {
      title: 'Confira no seu canal',
      text: 'No computador, abra YouTube Studio → Conteúdo → escolha o vídeo → Analytics → Alcance. Anote as impressões e as visualizações de impressões. Separe as origens do tráfego. Compare o mesmo período desde a publicação, o mesmo formato e as mesmas origens. Se a amostra for pequena ou o relatório não mostrar a divisão necessária, registre o que falta em vez de concluir pela média.',
      url: 'https://support.google.com/youtube/answer/9314355?hl=pt-BR',
      acao: 'Como consultar a guia Alcance',
    },
  ],
  practice: {
    prompt:
      'Escolha dois vídeos. Em qual origem a taxa mudou? Selecione uma verificação que outra pessoa consiga repetir com os mesmos dados.',
    template:
      'Vídeos e períodos:\nOrigem: visualizações de impressões ÷ impressões\nO que mudou em cada origem:\nO que o total esconde:\nO que ainda preciso conferir:\nPróxima verificação e arquivo esperado:',
  },
  takeaway:
    'Antes de refazer uma capa, confira se caiu a taxa dentro de uma origem ou se uma origem de taxa menor ganhou mais espaço.',
  sources: [
    {
      label: 'YouTube: impressões de miniaturas',
      url: 'https://support.google.com/youtube/answer/9314486?hl=pt-BR',
      note: 'Quando uma exibição conta e quais acessos ficam de fora.',
    },
    {
      label: 'YouTube: perguntas sobre a CTR',
      url: 'https://support.google.com/youtube/answer/7628154?hl=pt-BR',
      note: 'Por que as origens e o tamanho da amostra importam.',
    },
    {
      label: 'YouTube: alcance dos vídeos',
      url: 'https://support.google.com/youtube/answer/9314355?hl=pt-BR',
      note: 'Onde encontrar os relatórios de tráfego.',
    },
  ],
};
