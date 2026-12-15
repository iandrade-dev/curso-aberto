import {
  type Roteiros,
  quadro,
  faixa,
  escolher,
  ligar,
  numero,
  bloco,
  entrar,
  cor,
  svg,
  painel,
  repetir,
} from './cena';
const feira = (n: number, atraso: number) =>
  svg(
    bloco(13, 26, 3, 51, '#a95343') +
      bloco(144, 26, 3, 51, '#a95343') +
      bloco(13, 29, 134, 1, cor[4]) +
      repetir(n, (i) => {
        const x = Math.floor(16 + (i * 128) / n);
        return `<g class="cair" style="animation-delay:${atraso * 100 + i * 24}ms;animation-fill-mode:backwards"><path fill="${cor[(i + 1) % 5]}" d="M${x} 30h10l-5 11z"/></g>`;
      }) +
      [26, 68, 110]
        .map(
          (x, i) =>
            bloco(x, 59, 30, 16, '#86445f') +
            bloco(x + 3, 54, 24, 12, cor[1]) +
            repetir(6, (j) => bloco(x - 3 + j * 6, 49, 6, 9, j % 2 ? cor[i] : cor[4])),
        )
        .join(''),
  );
export const ia: Roteiros = {
  'ia-ambiente': (solo) => {
    const alvo = solo ? 13 : 12;
    const nomes = ['Agenda', 'Meus turnos', 'Minha escala'];
    return {
      historia: solo
        ? 'O tablet da biblioteca continua mostrando “Meus turnos”. A nova versão, v13, diz “Minha escala”. O endereço público já recebeu a mudança?'
        : 'A IA diz que terminou. Na prévia, que é uma cópia de teste, eu vejo “Meus turnos”. A Lia abre o site pelo celular e continua vendo “Agenda”.',
      pedido: 'Abra o endereço da Lia e registre qual versão está no ar.',
      fundo: 'horta',
      ferramentas: [escolher('Endereço', 'Prévia', 'Site público'), numero('Versão pública, só o número')],
      desenhar: (site, v) => {
        const build = alvo - site;
        return quadro(
          painel(
            site ? 'feira.example' : 'teste.feira.example',
            '<b>v' + build + ' · ' + nomes[build - 11] + '</b>',
            'Inscrição　 ·　 Ajuda',
          ),
          `${site ? 'Celular da Lia' : 'Prévia da equipe'} · v${build} · ${nomes[build - 11]}`,
          !site
            ? 'A prévia mostra o trabalho da equipe. Mude para o endereço usado pelos voluntários.'
            : v !== build
              ? 'Leia o número depois do v no cabeçalho da feira.'
              : `Lia ainda recebe a v${build}. Antes de pedir outra edição à IA, confira se a v${alvo} foi publicada no endereço certo.`,
          !!site && v === build,
        );
      },
    };
  },
  'ia-memoria': (solo) => {
    const fonte = solo ? 'salas.json' : 'escalas.json',
      fixo = solo ? 'Sala 2' : 'Terça, 14h',
      novo = solo ? 'Auditório' : 'Quarta, 9h';
    return {
      historia: solo
        ? 'A palestra saiu da sala 2. A recepção quer que o próximo agente sempre confira o mapa com zoom de 200%.'
        : 'Lia quase pegou o ônibus no dia errado. O agente repetiu o horário de terça que alguém anotou no guia da equipe. Vamos ensinar onde consultar a escala e como testar o link com teclado.',
      pedido: 'Monte o guia e simule uma troca na agenda.',
      ferramentas: [
        escolher('Origem do dado', fixo, 'Ler ' + fonte),
        ligar(solo ? 'Conferir com zoom de 200%' : 'Conferir com teclado'),
        ligar('Avançar para a semana seguinte'),
      ],
      desenhar: (ler, teste, semana) => {
        const atual = semana ? novo : fixo,
          res = ler ? atual : fixo;
        return quadro(
          painel(
            'Guia · ' + (ler ? 'ler ' + fonte : fixo),
            fonte + ' · ' + atual,
            'Agente · <b>' + res + '</b>',
          ),
          `Quadro oficial · ${atual}\nResposta do agente · ${res} · ${teste ? 'com verificação' : 'sem teste'}`,
          !semana
            ? 'Avance uma semana para descobrir se a instrução resiste a uma mudança.'
            : !ler
              ? 'A resposta ficou presa à semana anterior. Aponte o guia para a fonte atualizada.'
              : !teste
                ? 'O dado mudou junto com a fonte. Falta guardar a forma de conferir a tela.'
                : 'O guia ensina onde consultar e como testar. A informação que muda fica no arquivo mantido pela equipe.',
          !!(semana && ler && teste),
        );
      },
    };
  },
  'ia-instrumentos': (solo) => ({
    historia: solo
      ? 'A IA criou um link para a retirada de cestas. A equipe precisa saber em qual mesa o pedido 08 está esperando.'
      : 'O agente escreveu “testado com teclado”. Vamos repetir o teste no menu da feira. Tab desloca o foco, o contorno que mostra qual link vai abrir. Enter abre o destino.',
    pedido: solo ? 'Encontre a mesa do pedido 08.' : 'Descubra a hora do próximo turno.',
    ferramentas: [
      {
        nome: 'Menu da feira',
        inicio: 0,
        links: solo ? ['Retirada', 'Eventos', 'Inscrição'] : ['Inscrição', 'Meus turnos', 'Ajuda'],
      },
      numero(solo ? 'Mesa' : 'Hora inteira'),
    ],
    desenhar: (link, n) => {
      const res = solo
        ? ['Menu da feira', 'Pedido 08 · mesa 3', 'Oficinas', 'Nova inscrição']
        : ['Menu da feira', 'Nova inscrição', 'Terça · 14h', 'Fale conosco'];
      const certo = link === (solo ? 1 : 2),
        valor = solo ? 3 : 14;
      return quadro(
        painel('feira.example', '<b>' + res[link] + '</b>'),
        res[link],
        !link
          ? 'Com teclado, use Tab e Enter no menu abaixo. No celular, toque no link para ver o destino.'
          : !certo
            ? 'Esse link abriu outra seção. Volte ao menu e tente o próximo.'
            : n !== valor
              ? 'O destino abriu. Registre o número que apareceu na tela.'
              : 'Você verificou o destino e registrou o resultado. No relatório, diga também se usou teclado ou toque.',
        certo && n === valor,
      );
    },
  }),
  'ia-metricas': (solo) => ({
    historia: solo
      ? 'A equipe comprimiu a imagem do mapa. A recepção quer conferir se a troca economizou tempo. Use valores negativos se a nova versão tiver piorado.'
      : 'O mapa da feira demora a aparecer. A primeira resposta do servidor chega em 0,4 s nas duas versões. O que importa para Lia é quando o mapa fica visível. Aqui ele é o maior elemento da página, medido pelo LCP.',
    pedido: 'Quantos segundos a versão B economizou?',
    ferramentas: [
      escolher('Medição de B', 'Wi-Fi · já carregada', '4G · primeira visita'),
      numero('Ganho em segundos'),
    ],
    desenhar: (frio, n) => {
      const a = solo ? [16, 18, 19] : [32, 34, 36],
        b = frio ? (solo ? [20, 21, 22] : [22, 23, 24]) : [6, 8, 9];
      const lista = (v: number[]) => v.map((t) => (t / 10).toFixed(1).replace('.', ',')).join(' / ');
      const ganho = (a[1] - b[1]) / 10;
      return quadro(
        '<div class="corrida">' +
          [a[1], b[1]]
            .map(
              (tempo, i) =>
                `<div><b>${i ? 'B' : 'A'}</b><div class="mapinha" style="--espera:${tempo / 10}s">${svg(bloco(0, 0, 160, 80, '#369b94') + bloco(30, 0, 8, 80, cor[4]) + bloco(0, 34, 160, 8, cor[4]) + bloco(104, 0, 9, 80, cor[4]) + repetir(6, (k) => bloco(46 + (k % 3) * 18, 5 + Math.floor(k / 3) * 46, 13, 20, cor[1])) + bloco(100, 29, 17, 17, cor[3]))}</div><span>${(tempo / 10).toLocaleString('pt-BR')} s</span></div>`,
            )
            .join('') +
          '</div>',
        `LCP em segundos · três visitas por versão\nA · ${lista(a)}\nB · ${lista(b)}`,
        !frio
          ? 'A é uma primeira visita em 4G. Reproduza a mesma condição em B antes de comparar.'
          : n !== ganho
            ? 'Use a mediana, o valor do meio de cada lista ordenada. Subtraia a mediana de B da de A.'
            : `Segundo a mediana, o conteúdo apareceu ${Math.abs(ganho).toLocaleString('pt-BR')} s ${ganho > 0 ? 'antes' : 'depois'}. Registre também a rede e a condição de primeira visita.`,
        !!frio && n === ganho,
      );
    },
  }),
  'ia-guardrails': (solo) => {
    const n = solo ? 8 : 12,
      t = solo ? 3 : 1;
    return {
      historia: solo
        ? 'A barraca menor usa oito bandeiras. Na gravação aprovada a primeira aparece aos 300 milissegundos. A IA reutilizou os ajustes da entrada principal.'
        : 'A IA acelerou o banner da feira cortando o enfeite. A equipe aprovou doze bandeirinhas e a primeira começava a cair depois de 100 milissegundos. Vamos preservar as duas coisas.',
      pedido: 'Reconstrua a faixa e o instante de entrada.',
      fundo: 'horta',
      ferramentas: [
        faixa('Bandeirinhas', 4, 12, solo ? 12 : 4),
        faixa('Atraso em décimos de segundo', 0, 8, solo ? 1 : 7),
      ],
      desenhar: (q, a) =>
        quadro(
          feira(q, a),
          `Faixa com ${q} bandeirinhas · início em ${a * 100} ms`,
          q !== n
            ? 'Confira quantas bandeirinhas aparecem sobre as barracas.'
            : a !== t
              ? 'A quantidade está certa. Cada décimo corresponde a 100 milissegundos.'
              : 'O teste agora tem dois critérios observáveis. Compare o primeiro quadro e a faixa completa antes de aceitar a otimização.',
          q === n && a === t,
        ),
    };
  },
  'ia-entrega': (solo) => {
    const alvo = solo ? 13 : 12,
      perfil = solo ? 'Recepção' : 'Voluntário',
      acao = solo ? 'Retirada → mesa 3' : 'Meus turnos → terça, 14h';
    return {
      historia: solo
        ? 'A recepção vai testar a retirada na v13. O pedido 08 deve indicar a mesa 3. A versão estável é a v12.'
        : 'O próximo turno vai testar a v12 com acesso de voluntário. Se “Meus turnos” deixar de abrir a terça às 14h, a equipe precisa saber como voltar à v11.',
      pedido: 'Prepare uma nota que outra pessoa consiga seguir.',
      ferramentas: [
        escolher('Acesso', 'Público', 'Voluntário', 'Recepção'),
        ligar('Incluir caminho e resultado'),
        numero('Voltar para a versão'),
      ],
      desenhar: (p, passos, v) => {
        const acesso = ['Público', 'Voluntário', 'Recepção'][p];
        const nota = `Prévia v${alvo} · ${acesso}\n${passos ? acao : 'Sem instruções'}\n${Number.isInteger(v) ? 'Se falhar, restaurar v' + v : 'Sem plano de retorno'}`;
        return quadro(
          '<div class="recibo">' + nota.split('\n').join('<br>') + '</div>',
          nota,
          acesso !== perfil
            ? 'A pessoa precisa do mesmo acesso usado no teste.'
            : !passos
              ? 'Inclua qual link abrir e o que deve aparecer.'
              : v !== alvo - 1
                ? 'Qual era a última versão estável?'
                : 'A equipe já pode reproduzir o teste e desfazer a mudança. Guarde a nota com a entrega.',
          acesso === perfil && !!passos && v === alvo - 1,
        );
      },
    };
  },
};
