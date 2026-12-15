import ondas from './ondas.json';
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
  papel,
  painel,
  barras,
  repetir,
} from './cena';

function etiquetas(agua: number, zoom: number, borra: number) {
  return svg(
    `<g transform="translate(80 40) scale(${1 + zoom / 100}) translate(-80 -40)">` +
      [27, 91]
        .map(
          (x, i) =>
            bloco(x, 23, 42, 40, '#753c46') +
            bloco(x, 23, 39, 36, '#b65b41') +
            bloco(x - 3, 20, 48, 7, '#ec9654') +
            bloco(x + 2, 32, 38, 20, cor[4]) +
            repetir(5, (j) =>
              bloco(
                x + 7 + j * 6,
                37 + (j % 3),
                4,
                agua && i === borra ? 13 + j * 2 : 7,
                agua && i === borra ? '#7597c8' : '#22406b',
              ),
            ) +
            (agua ? repetir(5, (j) => entrar(bloco(x + 3 + j * 9, 14 + j * 6, 3, 4, cor[0]))) : ''),
        )
        .join('') +
      '</g>',
  );
}
const titulo = (t: string) => '<b>' + t + '</b>';
export const video: Roteiros = {
  'tube-nicho': (solo) => ({
    historia: solo
      ? 'Agora as placas da horta vieram com duas tintas novas. Depois da chuva, queremos saber qual placa ainda dá para ler.'
      : 'Iara e Bento filmam dicas para quem cultiva temperos. As etiquetas se apagam quando chove. Em vez de gravar “tudo sobre jardinagem”, vamos descobrir qual tinta resiste à mesma quantidade de água.',
    pedido: 'Enquadre as duas etiquetas, molhe e registre qual borrou.',
    fundo: 'horta',
    ferramentas: [
      faixa('Aproximação', 0, 100, 80, '%'),
      ligar('Borrifar nas duas'),
      escolher('Etiqueta borrada', 'Examinar', 'Esquerda', 'Direita'),
    ],
    desenhar: (z, a, r) => {
      const lado = solo ? 1 : 0;
      return quadro(
        etiquetas(a, z, lado),
        z > 31
          ? 'Parte das etiquetas ficou de fora.'
          : a
            ? `A tinta à ${solo ? 'direita' : 'esquerda'} escorreu. A outra ficou nítida.`
            : 'Duas etiquetas secas e legíveis.',
        z > 31
          ? 'Afaste a câmera até caberem as duas etiquetas.'
          : !a
            ? 'Com as duas no quadro, simule a chuva.'
            : !r
              ? 'Procure os riscos que escorreram para fora da etiqueta.'
              : r !== lado + 1
                ? 'A tinta desse lado manteve o contorno. Confira o outro vaso.'
                : 'Pronto, temos uma pergunta que cabe num vídeo e uma cena que a responde. Dá para repetir o formato com outros materiais.',
        z <= 31 && !!a && r === lado + 1,
      );
    },
  }),
  'tube-auditoria': (solo) => {
    const piloto = solo ? 10 : 12;
    return {
      historia: solo
        ? 'O vídeo do carimbo teve 10 mil visitas em 30 dias. É um vídeo longo. Descubra quantas vezes ele alcançou a audiência típica da série.'
        : 'Bento comemora 12 mil visualizações em sete dias. Parece um pico. Só dá para saber o tamanho dele comparando vídeos do mesmo formato e da mesma idade.',
      pedido: 'Compare o piloto com o valor central da série.',
      ferramentas: [
        escolher('Formato', 'Longo', 'Curto'),
        escolher('Janela', '30 dias', '7 dias'),
        numero('Quantas vezes a mediana?'),
      ],
      desenhar: (curto, sete, n) => {
        const v = curto ? (sete ? 4 : 8) : sete ? 3 : 5;
        const par = curto === +!solo && sete === +!solo;
        return quadro(
          barras([
            ['Piloto', piloto * 8, piloto + ' mil'],
            ['Série · mediana', v * 8, v + ' mil'],
          ]),
          `Piloto · ${solo ? 'longo · 30' : 'curto · 7'} dias\nSérie · ${v - 1}, ${v} e ${v + 1} mil visualizações`,
          !par
            ? 'Confira o formato e o tempo desde a publicação. Use os mesmos dois filtros do piloto.'
            : n !== piloto / v
              ? 'A mediana é o número do meio dos três em ordem. Divida o total do piloto por ele, ambos em milhares.'
              : `Foram ${n} vezes a mediana. Você mediu a diferença. Agora investigue o que pode explicá-la antes de copiar o formato.`,
          par && n === piloto / v && !!n,
        );
      },
    };
  },
  'tube-apuracao': (solo) => {
    const carga = solo ? 5 : 3;
    return {
      historia: solo
        ? 'A professora repetiu com cinco fichas. A sanfona ficou em pé sobre o vão de 15 cm. Grave a comparação que falta.'
        : 'A folha plana cedeu com três fichas entre dois livros separados por 15 cm. A professora quer saber se dobrar a folha ajuda. Refaça o teste com o mesmo papel.',
      pedido: `Teste a folha ${solo ? 'plana' : 'dobrada'} nas mesmas condições.`,
      ferramentas: [
        escolher('Papel', 'Plano', 'Sanfona'),
        faixa('Fichas iguais', 0, 6, 0),
        faixa('Distância entre livros', 10, 20, solo ? 18 : 15, ' cm'),
      ],
      desenhar: (d, n, v) => {
        const cai = !d && n >= 3 && v === 15;
        return quadro(
          papel(d, n, cai, 0, v),
          `${n} fichas · ${v} cm · ${v !== 15 ? 'fora do ensaio' : cai ? 'cedeu' : 'de pé'}`,
          v !== 15
            ? 'Reponha a distância usada pela professora. Essa gravação só registra o ensaio a 15 cm.'
            : d === +solo
              ? 'Troque a forma da folha para filmar a outra metade da comparação.'
              : n !== carga
                ? 'A diferença pode vir do peso. Repita a quantidade do primeiro teste.'
                : `Com ${n} fichas a plana cedeu e a sanfona ficou de pé. A comparação vale para as condições que você filmou.`,
          v === 15 && d !== +solo && n === carga,
        );
      },
    };
  },
  'tube-embalagem': (solo) => ({
    historia: solo
      ? 'Iara autorizou a estreia do teste de tinta. Quem abre o vídeo precisa reconhecer as duas etiquetas que viu na capa.'
      : 'Bento misturou as pastas de dois episódios. A professora esperava ver as três fichas e abriu uma rega de plantas. Vamos alinhar o que o público lê, vê e recebe.',
    pedido: 'Monte a chamada e o primeiro plano do vídeo.',
    ferramentas: [
      escolher('Título', 'Qual tinta resiste?', 'Qual dobra aguenta?'),
      escolher('Capa', 'Vasos', 'Papel'),
      escolher('Primeiro plano', 'Mesa vazia', 'Carga na folha', 'Chuva nas etiquetas'),
    ],
    desenhar: (t, c, p) => {
      const bom = t === +!solo && c === t && p === (solo ? 2 : 1);
      const imagem = (i: number) =>
        i === 1 ? papel(1, 3, false) : i === 2 ? etiquetas(1, 10, 0) : svg(bloco(15, 58, 130, 12, cor[1]));
      return quadro(
        '<div class="dupla">' + imagem(c ? 1 : 2) + imagem(p) + '</div>',
        `${t ? 'Qual dobra aguenta?' : 'Qual tinta resiste?'}\nCapa · ${c ? 'papel' : 'vasos'} / Abertura · ${['mesa vazia', 'fichas', 'chuva'][p]}`,
        t !== +!solo
          ? 'Leia o título. Ele descreve o teste combinado?'
          : c !== t
            ? 'O assunto do título sumiu da imagem à esquerda. Mude a capa.'
            : !bom
              ? 'Compare o quadro da direita com a capa. Comece mostrando o teste prometido.'
              : 'A primeira cena já entrega a pergunta anunciada. O resultado ainda fica para o vídeo.',
        bom,
      );
    },
  }),
  'tube-roteiro': (solo) => ({
    historia: solo
      ? 'Na próxima frase, a professora diz que há exatamente três fichas. No celular, cada ficha precisa ocupar pelo menos 10 pixels de altura para a contagem ficar clara.'
      : 'Minha fala diz que a distância entre os livros foi mantida. No plano fechado só dá para ver as dobras. Uma frase precisa de uma imagem que permita conferir o que eu disse.',
    pedido: solo
      ? 'Aproxime a pilha até dar para contar as fichas.'
      : 'Inclua os dois livros e a régua inteira.',
    ferramentas: [faixa('Zoom da câmera', 0, 100, solo ? 0 : 90, '%')],
    desenhar: (z) => {
      const h = Math.floor(6 * (1 + z / 100)),
        bom = solo ? h >= 10 : z <= 10;
      return quadro(
        papel(1, 3, false, z),
        `${z <= 10 ? 'Régua inteira' : 'Régua cortada'} · ${h} px por ficha`,
        bom
          ? solo
            ? 'Dá para contar as três fichas. Reserve o plano aberto para falar da distância.'
            : 'Os dois extremos da régua ficaram visíveis. Agora a distância pode ser conferida.'
          : solo
            ? 'Observe a altura de cada ficha à medida que a pilha cresce.'
            : 'Reduza o zoom até enxergar as pontas da faixa graduada.',
        bom,
      );
    },
  }),
  'tube-montagem': (solo) => {
    const queda = solo ? 8 : 5;
    return {
      historia: solo
        ? 'A segunda tomada é mais lenta. As fichas chegam mais tarde. Entregue o trecho mais curto que preserve a última ficha e a queda.'
        : 'No corte de ontem a folha já aparecia no chão. O espectador perdeu o instante em que ela cedeu. Arraste a saída para procurar a queda, depois ajuste a entrada.',
      pedido: 'Comece na última ficha e termine na primeira imagem da queda.',
      ferramentas: [faixa('Entrada', 0, 10, 0, ' s'), faixa('Saída', 0, 10, solo ? 10 : 3, ' s')],
      desenhar: (a, b) => {
        const n = Math.max(0, Math.min(3, b - queda + 4)),
          cai = b >= queda;
        return quadro(
          papel(0, n, cai) +
            `<div class="trecho"><span style="left:${a * 10}%;width:${Math.max(0, b - a) * 10}%"></span></div>`,
          `Saída · ${b} s · ${n} fichas · ${cai ? 'caiu' : 'de pé'}\nEntrada · ${a} s · ${a >= queda ? 'folha caída' : Math.max(0, Math.min(3, a - queda + 4)) + ' fichas'}`,
          a >= b
            ? 'A entrada precisa vir antes da saída.'
            : !cai
              ? 'Ainda não dá para ver a queda. Avance a saída.'
              : b > queda
                ? 'Volte a saída ao primeiro quadro com a folha no chão.'
                : a !== queda - 1
                  ? 'Observe a contagem da entrada. Avance até a primeira imagem com três fichas e a folha ainda de pé.'
                  : 'Mesmo num corte curto, o público vê a carga completa antes da queda.',
          a === queda - 1 && b === queda,
        );
      },
    };
  },
  'tube-voz': (solo) => {
    const t = solo ? 4 : 8;
    return {
      historia: solo
        ? 'A receita entra no rádio. A onda azul é a primeira medida. Use o fim dela como referência. A segunda precisa entrar assim que a primeira acabar.'
        : 'Na gravação sobre o teste, falei a quantidade de fichas por cima da distância. A linha branca marca o fim da primeira fala. Ajuste a entrada da segunda até uma terminar onde a outra começa.',
      pedido: 'Encaixe os dois trechos sem sobreposição nem silêncio extra.',
      fundo: 'radio',
      ferramentas: [faixa('Após a marca de edição', 0, 10, solo ? 10 : 1, ' décimos')],
      desenhar: (n) => {
        const onda = (x: number, y: number, amostra: number[], c: string) =>
          repetir(amostra.length, (i) => {
            const h = amostra[i];
            return bloco(x + i * 2, y - h, 1, h * 2, c);
          });
        return quadro(
          svg(
            bloco(6, 13, 148, 54, cor[5]) +
              bloco(42, 14, 1, 52, '#65829c') +
              onda(12, 30, ondas[solo ? 2 : 0], cor[0]) +
              onda(42 + n * 5, 51, ondas[solo ? 3 : 1], cor[1]) +
              bloco(42 + t * 5, 15, 1, 49, cor[4]) +
              '<rect data-agulha visibility="hidden" x="12" y="13" width="1" height="54" fill="#59ffcc"/>',
          ),
          `${solo ? '“Duas xícaras” / “Três colheres”' : '“Quinze centímetros” / “Três fichas”'}\n${n === t ? 'Falas alinhadas' : Math.abs(n - t) * 100 + ' ms de ' + (n < t ? 'sobreposição' : 'silêncio')}`,
          n < t
            ? 'A onda laranja começa antes da linha branca. Atrase a entrada.'
            : n > t
              ? 'A linha branca marca o fim da primeira frase. Aproxime a segunda.'
              : 'Os trechos se encontram sem cortar a medida. Faça a escuta final em velocidade normal e confira as duas quantidades.',
          n === t,
        );
      },
    };
  },
  'tube-publicacao': (solo) => ({
    historia: solo
      ? 'A revisão terminou. Agora o convite da mostra promete acesso aberto até para quem nunca criou uma conta.'
      : 'Antes da estreia, só a professora convidada pode abrir o piloto. Na sua conta de autor, o vídeo sempre abre. Teste também o que um visitante enxerga.',
    pedido: solo
      ? 'Abra a estreia sem entrar em uma conta.'
      : 'Libere o piloto só para convidados e teste como visitante.',
    ferramentas: [
      escolher('Acesso', 'Aberto', 'Por convite', 'Só eu'),
      escolher('Ver como', 'Autor', 'Convidada', 'Sem conta'),
    ],
    fundo: 'cinema',
    desenhar: (permissao, pessoa) => {
      const abre = !permissao || !pessoa || (pessoa === 1 && permissao === 1),
        bom = permissao === +!solo && pessoa === 2;
      return quadro(
        '<div class="player ' +
          (pessoa === 2 ? 'visitante' : '') +
          '">' +
          (abre ? papel(1, 3, false) : painel('Sessão restrita', titulo('Convite necessário'))) +
          '</div>',
        `Convidada · ${permissao === 2 ? 'bloqueada' : 'assiste'}\nVisitante · ${permissao ? 'bloqueado' : 'assiste'}`,
        permissao === 2
          ? 'A professora também perdeu acesso.'
          : permissao !== +!solo
            ? solo
              ? 'A bilheteria ainda exige convite.'
              : 'Qualquer pessoa já consegue assistir. Restrinja o piloto.'
            : pessoa !== 2
              ? 'Agora saia da conta para conferir o que o público vê.'
              : solo
                ? 'A estreia abriu sem login. Esse é o teste de quem recebe o convite.'
                : 'A professora consegue assistir e o visitante ficou de fora. Guarde essa configuração até a estreia.',
        bom,
      );
    },
  }),
  'tube-escala-conta': (solo) => {
    const base = solo ? 80 : 100,
      meta = solo ? 30 : 45;
    return {
      historia: solo
        ? 'Uma capa feita à mão leva 80 minutos. O novo processo precisa liberar meia hora para a gravação. O teste mostrou que precisamos de pelo menos 20 minutos para revisar o texto.'
        : 'Preciso de 45 minutos livres para gravar. A legenda manual leva 100. Automatizar exige 15 para preparar e pelo menos 20 para conferir. As correções também entram na conta.',
      pedido: 'Reserve tempo para revisão e calcule a economia.',
      ferramentas: [
        faixa('Revisão', 10, 35, 10, ' min'),
        escolher('Retrabalho', 'Refazer · 25 min', 'Usar modelo · 15 min'),
        numero('Minutos economizados'),
      ],
      desenhar: (r, m, n) => {
        const custo = 15 + r + (m ? 15 : 25),
          ganho = base - custo;
        return quadro(
          '<div class="relogio" style="--feito:' +
            (custo / base) * 360 +
            'deg"><b>' +
            custo +
            ' min</b></div>',
          `Manual · ${base} min\nPreparação 15 + revisão ${r} + correções ${m ? 15 : 25} minutos`,
          r < 20
            ? 'A revisão ainda não cobre o teste mínimo de 20 minutos.'
            : ganho < meta
              ? 'Faltou tempo para gravar. Veja se um modelo reduz as correções ou se há folga na revisão.'
              : n !== ganho
                ? 'Subtraia o custo total da ferramenta do tempo manual.'
                : `Você ganhou ${ganho} minutos mesmo contando a revisão. Cronometre outro episódio antes de aumentar a frequência.`,
          r >= 20 && ganho >= meta && n === ganho,
        );
      },
    };
  },
  'tube-direitos': (solo) => ({
    historia: solo
      ? 'O patrocínio acabou. Joana pediu uma cópia para ouvir em casa com a faixa Sopro, cujo termo exige o nome da artista, Joana.'
      : 'Uma papelaria vai patrocinar o episódio. Nas fichas fictícias, Sopro permite só uso pessoal e Dobra permite patrocínio com crédito. O combinado com a marca inclui identificar a parceria.',
    pedido: 'Prepare a ficha de áudio conforme o acordo.',
    ferramentas: [
      escolher('Faixa', 'Sopro', 'Dobra'),
      ligar('Inserir crédito da faixa'),
      ligar('Identificar a papelaria como patrocinadora'),
    ],
    fundo: 'radio',
    desenhar: (d, c, p) =>
      quadro(
        painel(
          titulo(d ? 'Dobra · aceita patrocínio' : 'Sopro · só uso pessoal'),
          c ? (d ? 'Música · Dobra, de Ivo' : 'Música · Sopro, de Joana') : 'Sem crédito',
          p ? 'Patrocínio · Papelaria' : 'Sem patrocínio',
        ),
        `Ficha fictícia · ${d ? 'Dobra, de Ivo' : 'Sopro, de Joana'} · ${c ? 'com crédito' : 'sem crédito'} · ${p ? 'com parceria' : 'sem parceria'}`,
        d === +solo
          ? solo
            ? 'Joana pediu a outra faixa.'
            : 'O termo atual não cobre este episódio patrocinado.'
          : !c
            ? 'Inclua o nome da obra e de quem fez a música.'
            : p === +solo
              ? solo
                ? 'A marca saiu deste episódio.'
                : 'Identifique quem financiou o vídeo.'
              : 'O crédito e o patrocínio correspondem à ficha. Guarde o termo junto desta versão do episódio.',
        d !== +solo && !!c && p !== +solo,
      ),
  }),
  'tube-publicar-ou-nao': (solo) => ({
    historia: solo
      ? 'O arquivo da mostra precisa identificar a simulação. A trilha própria está liberada. Uma etiqueta com o telefone da escola apareceu no canto e pediram para cobrir esse dado.'
      : 'A escola pediu a gravação do teste real. A exportação recebeu uma animação no lugar da tomada e uma música sem ficha. Temos o áudio original da sala.',
    pedido: solo ? 'Revise a simulação antes da mostra.' : 'Monte a versão que a professora pode usar.',
    ferramentas: [
      escolher('Imagem', 'Simulação', 'Tomada da bancada'),
      escolher('Som', 'Música sem ficha', 'Som da sala', 'Trilha própria'),
      ligar(solo ? 'Cobrir telefone' : 'Exibir aviso de simulação'),
    ],
    desenhar: (real, s, c) => {
      const ok = solo ? !real && s === 2 && !!c : !!real && s === 1 && !c;
      return quadro(
        papel(real, 3, !real) +
          `<span class="selo">${solo ? (c ? 'SIMULAÇÃO · ████' : 'SIMULAÇÃO · Tel. 0000') : c ? 'SIMULAÇÃO' : real ? 'CÂMERA 1' : 'ANIMAÇÃO'}</span>`,
        `${real ? 'Filmagem' : 'Simulação'} · ${['áudio sem ficha', 'som da sala', 'trilha própria'][s]} · ${solo ? (c ? 'dado coberto' : 'telefone visível') : c ? 'com aviso' : 'sem aviso'}`,
        real === +solo
          ? 'A fonte da imagem difere da versão pedida.'
          : s !== (solo ? 2 : 1)
            ? solo
              ? 'Use a trilha da equipe para esta mostra.'
              : 'Confira a origem do áudio. A sala já tem som gravado.'
            : !ok
              ? solo
                ? 'Ainda há um dado no canto da cena.'
                : 'O aviso descreve uma animação, mas esta cópia é filmada.'
              : 'A cópia final atende ao pedido. Confira imagem, som e avisos no arquivo exportado antes de enviá-lo.',
        ok,
      );
    },
  }),
  'tube-projeto': (solo) => ({
    historia: solo
      ? 'A escola vai testar uma abertura diferente. Use o piloto completo, mantenha a mesma voz e altere só o primeiro plano.'
      : 'A professora vai exibir o piloto amanhã. O primeiro corte de 60 segundos mostra a folha plana cedendo e termina antes do resultado da sanfona. Temos mais 15 segundos de material.',
    pedido: solo
      ? 'Prepare uma comparação que isole a abertura.'
      : 'Entregue as duas provas em até 75 segundos.',
    ferramentas: [
      faixa('Duração', 55, 85, 60, ' s'),
      escolher('Abertura', 'Mesa', 'Fichas'),
      ligar('Trocar narração'),
    ],
    desenhar: (t, a, n) => {
      const ok = t === 75 && a === +solo && !n;
      return quadro(
        '<div class="dupla">' +
          papel(0, 3, true) +
          (t >= 75 ? papel(1, 3, false) : svg(bloco(0, 0, 160, 80, cor[5]))) +
          '</div>',
        `Plana · cedeu / Sanfona · ${t >= 75 ? 'de pé' : 'fora do corte'}\n${a ? 'Fichas' : 'Mesa'} · ${n ? 'outra voz' : 'voz original'} · ${t} s`,
        t < 75
          ? 'O segundo quadro ainda não revela o resultado. Estenda o corte.'
          : t > 75
            ? 'A escola reservou só 75 segundos. Retire o tempo depois da prova.'
            : n
              ? 'A nova voz mudaria a comparação.'
              : !ok
                ? solo
                  ? 'A versão anterior abria na mesa. Comece agora nas fichas.'
                  : 'Mantenha a abertura de referência para a primeira exibição.'
                : 'O piloto mostra os dois resultados. Compare quantos chegam à prova em cada versão antes de escolher o próximo corte.',
        ok,
      );
    },
  }),
};
