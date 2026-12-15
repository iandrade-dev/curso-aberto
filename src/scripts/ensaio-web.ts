import type { Quadro } from './projecao';
type Botao = [string, string];
type Cena = {
  pista: string;
  quadro: Quadro;
  pedido: string;
  acoes: Botao[];
  retorno: string;
  pronto: boolean;
  campo?: string;
};
export function criarEnsaio(id: string, n: number, desafio: boolean) {
  let acao = '',
    ligado = true,
    selecionados = new Set<string>(),
    titulo = 'O avião de papel';
  let publicado = false,
    pasta = '',
    visitou = false;
  const alternar = (k: string) => {
    if (selecionados.has(k)) selecionados.delete(k);
    else selecionados.add(k);
  };
  function executar(a: string, valor?: string) {
    acao = a;
    if (a === 'onde') alternar('onde');
    if (a === 'titulo') titulo = valor ?? '';
    if (a === 'parado') ligado = !ligado;
    if (['html', 'servidor', 'nota', 'hora', 'nome', 'estilo', 'local'].includes(a)) alternar(a);
    if (a === 'public' || a === 'raiz') {
      pasta = a;
      publicado = visitou = false;
    }
    if (a === 'deploy') {
      publicado = pasta === 'public';
      visitou = false;
    }
    if (a === 'visitar') visitou = publicado;
  }
  const pistas: Record<string, string[]> = {
    'web-cartaz': [
      'A raiz é a pasta principal, cinema-na-praca. Na aula 3, o README ficou ali. O cartaz vai um nível abaixo, na pasta public.',
      'O h de h1 vem de heading, título. As marcas delimitam o texto. Elas ficam no arquivo e o navegador mostra só o conteúdo.',
      'HTML continua dizendo o que é o título. O CSS escolhe como ele aparece. Observe a cor, o fundo e as palavras separadamente.',
      'O endereço já está no HTML. O atributo hidden começa ligado. Cada clique inverte esse estado sem recarregar a página.',
      'Repare se o texto continua legível. No seu arquivo, title dá nome à aba e h1 dá nome ao filme na página.',
    ],
    'web-requisicao': [
      'Uma visita começa com um pedido do navegador. Nosso programa lê public/index.html e envia o arquivo de volta.',
      'Neste servidor, / e /index.html são duas formas de pedir o cartaz. Outros servidores podem definir caminhos diferentes.',
      'O número 404 vem do servidor. Ele conseguiu ouvir o navegador, mas não tem página para aquele caminho.',
      'Um programa desligado não consegue enviar nem mesmo um erro 404. Ligue de novo e repita o pedido.',
    ],
    'web-commit': [
      'O nome e o e-mail ficam no histórico. A senha do GitHub nunca entra nos comandos de identificação.',
      'Um arquivo novo pode existir no computador sem aparecer em nenhum registro. O Git chama esse arquivo de untracked.',
      'A seleção guarda o conteúdo do arquivo naquele momento. Se editar depois, use git add outra vez para incluir a mudança.',
      'Uma boa mensagem permite entender a mudança sem abrir o código. Por exemplo, “Cria o cartaz do cinema”.',
      'O clone da aula 3 já sabe de onde veio o projeto. O comando push usa essa ligação para enviar o registro.',
    ],
    'web-historico': [
      'A tira mostra os registros em ordem de criação. No terminal, git log mostra primeiro o mais recente.',
      'Uma linha com − e outra com + podem indicar a troca de um único número. Confira as palavras que deveriam ficar iguais.',
      'Cada registro tem um identificador próprio. Guardar a nova hora mantém a antiga disponível para consulta.',
      'Aqui a versão atual tem um registro anterior. O Git usa a ordem dos dois pontos de comparação para mostrar o que saiu e entrou.',
    ],
    'web-publicar': [
      'O repositório pode ser privado e o site público. Confira tudo o que colocou dentro de public antes de publicar.',
      'Confira se você está na mesma conta que criou cinema-na-praca. É nela que o projeto privado aparece.',
      'Se a lista estiver vazia, confira quais repositórios a integração pode ler. Você pode autorizar apenas o do cinema.',
      'A raiz do projeto pode continuar como está. Output Directory indica de qual pasta saem os arquivos do site.',
      'O painel de edição pede login. O endereço que vamos testar é o da página publicada, aberto como visitante.',
      'O link pode continuar igual mesmo quando os arquivos mudam. Confira a data no celular depois que a publicação terminar.',
    ],
  };
  function cena(): Cena {
    const tem = (k: string) => selecionados.has(k);
    const ok = (
      pedido: string,
      acoes: Botao[],
      quadro: Quadro,
      pronto: boolean,
      retorno: string,
      campo?: string,
    ): Cena => ({
      pedido,
      acoes,
      quadro,
      pronto,
      retorno: acao ? retorno : '',
      campo,
      pista: desafio
        ? 'Use a cena para testar sua solução. Se algo sair diferente do esperado, ajuste e tente de novo.'
        : pistas[id][n],
    });
    const par = (esq: string, dir: string, a: string, b: string, via = false): Quadro => ({
      tipo: 'par',
      rotulos: [esq, dir],
      valores: [a, b],
      ...(via ? { origem: 0, destino: 1 } : {}),
    });
    const cartaz = (aceso: boolean, local = false): Quadro => ({
      tipo: 'cartaz',
      rotulos: [],
      aceso,
      valores: [titulo, 'Sábado · 19h', local ? 'Praça da Biblioteca' : ''],
    });
    if (id === 'web-cartaz') {
      if (desafio) {
        const pronto = titulo.trim().toLowerCase() === 'noite de curtas' && tem('estilo') && tem('local');
        return ok(
          'Sessão extra. Monte um cartaz com o título “Noite de curtas”, as luzes apagadas e o local visível.',
          [
            ['estilo', tem('estilo') ? 'Acender luzes' : 'Apagar luzes'],
            ['local', tem('local') ? 'Ocultar local' : 'Onde assistir?'],
          ],
          cartaz(tem('estilo'), tem('local')),
          pronto,
          pronto
            ? 'Título, estilo e clique funcionam juntos.'
            : 'Confira o título, o fundo e o local no telão.',
          titulo,
        );
      }
      if (n === 0)
        return ok(
          'A página inicial vai ficar em public/index.html. Onde você cria o arquivo?',
          [
            ['fora', 'Na raiz'],
            ['dentro', 'Dentro de public'],
          ],
          par(
            'Projeto',
            'public',
            acao === 'fora' ? 'index.html' : 'public/',
            acao === 'dentro' ? 'index.html' : 'vazio',
            acao === 'dentro',
          ),
          acao === 'dentro',
          acao === 'dentro'
            ? 'Caminho completo · public/index.html'
            : 'O arquivo ficou ao lado da pasta. Abra public e coloque-o dentro dela.',
        );
      if (n === 1)
        return ok(
          'Mude o texto entre <h1> e </h1>. Veja qual parte da página responde.',
          [],
          cartaz(false),
          !!titulo.trim() && titulo !== 'O avião de papel',
          titulo.trim()
            ? 'Só o título mudou. A hora está no parágrafo.'
            : 'O título sumiu. Escreva o nome de um filme.',
          titulo,
        );
      if (n === 2)
        return ok(
          'Ligue e desligue a folha de estilos. Deixe o cartaz no modo noturno.',
          [['estilo', tem('estilo') ? 'Retirar CSS' : 'Aplicar CSS']],
          cartaz(tem('estilo')),
          tem('estilo'),
          tem('estilo')
            ? 'O CSS mudou a aparência e preservou as palavras.'
            : 'O HTML continua aqui, sem as cores do cinema.',
        );
      if (n === 3)
        return ok(
          'Clique duas vezes. Revele o endereço e depois esconda de novo.',
          [['onde', 'Onde assistir?']],
          cartaz(true, tem('onde')),
          !!acao && !tem('onde'),
          tem('onde')
            ? 'O parágrafo apareceu. Clique outra vez.'
            : 'O endereço ficou oculto. O clique funciona nos dois sentidos.',
        );
      return ok(
        'Experimente outro nome de filme. Depois faça a mesma mudança no arquivo.',
        [],
        cartaz(true, true),
        !!titulo.trim() && titulo !== 'O avião de papel',
        'A prévia é um ensaio. Salve a alteração no editor também.',
        titulo,
      );
    }
    if (id === 'web-requisicao') {
      const visita = ['inicio', 'sala', 'indice'].includes(acao);
      const rota = acao === 'sala' ? '/sala' : acao === 'indice' ? '/index.html' : '/';
      const resposta = !ligado ? 'Sem conexão' : !visita ? 'Aguardando' : acao === 'sala' ? '404' : '200';
      const q = par('Navegador', 'Servidor', resposta, ligado ? 'porta 3000' : 'parado', visita);
      q.volta = ligado;
      const pedido = desafio
        ? 'Na cabine, o servidor parou e o link termina em /sala. Faça o cartaz voltar usando o caminho completo do arquivo.'
        : [
            'Peça a página inicial com /. Siga o envelope até ele voltar.',
            'Teste /index.html. Ele pede o mesmo arquivo que /.',
            'Davi digitou /sala. Abra esse caminho e observe se o servidor respondeu.',
            'Pare o servidor e peça a página inicial. Depois ligue o servidor e peça a página de novo.',
          ][n];
      const certo = desafio
        ? acao === 'indice' && ligado
        : n === 3
          ? ligado && ['inicio', 'indice'].includes(acao) && tem('falhou')
          : ligado && acao === ['inicio', 'indice', 'sala'][n];
      return ok(
        pedido,
        [
          ['inicio', '/'],
          ['indice', '/index.html'],
          ['sala', '/sala'],
          ['parado', ligado ? 'Parar servidor' : 'Ligar servidor'],
        ],
        q,
        certo,
        !ligado
          ? visita
            ? 'Sem conexão. Nenhum código HTTP voltou. Ligue o servidor e peça novamente.'
            : 'Sem conexão enquanto o servidor estiver parado. Tente abrir uma página.'
          : !visita
            ? 'Ligado. Faça um novo pedido.'
            : resposta +
              ' · ' +
              rota +
              (acao === 'sala'
                ? ' não existe. O servidor recebeu o pedido e respondeu.'
                : ' entregou o cartaz.'),
      );
    }
    if (id === 'web-commit') {
      if (n === 2 || desafio) {
        const nomes: Botao[] = desafio
          ? [
              ['html', 'public/index.html'],
              ['nota', 'rascunho.txt'],
            ]
          : [
              ['html', 'public/index.html'],
              ['servidor', 'servidor.mjs'],
            ];
        const certo = tem('html') && (desafio ? !tem('nota') : tem('servidor'));
        return ok(
          desafio
            ? 'O cartaz mudou. Prepare só o arquivo do site e envie a nova versão. O rascunho deve ficar no computador.'
            : 'Prepare o cartaz e o servidor. Toque de novo para retirar um arquivo da seleção.',
          [
            ...nomes.map(([k, label]): Botao => [k, (tem(k) ? '✓ ' : '＋ ') + label]),
            ...(desafio
              ? ([
                  ['commit', 'Registrar'],
                  ['push', 'Enviar'],
                ] as Botao[])
              : []),
          ],
          {
            tipo: 'git',
            rotulos: ['Seleção', 'Commit', 'GitHub'],
            valores: [
              publicado ? '—' : selecionados.size + ' arq.',
              publicado ? 'salvo' : '—',
              visitou ? 'recebido' : 'anterior',
            ],
            ...(acao === 'commit' && publicado
              ? { origem: 0, destino: 1 }
              : acao === 'push' && visitou
                ? { origem: 1, destino: 2 }
                : {}),
          },
          desafio ? visitou : certo,
          visitou
            ? 'O GitHub recebeu a versão sem o rascunho.'
            : acao === 'push'
              ? 'Ainda falta um commit local.'
              : publicado
                ? 'Versão guardada no computador. O GitHub ainda mostra a anterior.'
                : tem('nota')
                  ? 'O rascunho entraria no registro. Retire-o da seleção.'
                  : certo
                    ? 'A seleção está pronta.'
                    : 'Confira quais arquivos precisam entrar na versão.',
        );
      }
      const k = n === 0 ? 'autor' : n === 1 ? 'status' : n === 3 ? 'commit' : 'push';
      const txt = [
        [
          'Identifique o autor do registro.',
          'Usar Nina no exemplo',
          'Git',
          'Autor',
          'Nina',
          'Nome e e-mail acompanham o commit.',
        ],
        [
          'Descubra quais arquivos ainda estão fora do histórico.',
          'git status',
          'Pasta',
          'Sem registro',
          '2 arquivos',
          'public/index.html e servidor.mjs ainda precisam ser preparados.',
        ],
        [],
        [
          'Registre os dois arquivos preparados. Observe onde fica a versão.',
          'git commit',
          'Seleção',
          'Computador',
          'versão 1',
          'O registro é local. Davi ainda não consegue vê-lo no GitHub.',
        ],
        [
          'Envie o registro local para o repositório remoto.',
          'git push',
          'Computador',
          'GitHub',
          'versão 1',
          'As duas cópias agora têm o mesmo registro.',
        ],
      ][n];
      return ok(
        txt[0],
        [[k, txt[1]]],
        par(txt[2], txt[3], n === 4 ? 'versão 1' : 'projeto', acao ? txt[4] : '—', !!acao),
        !!acao,
        txt[5],
      );
    }
    if (id === 'web-historico') {
      const filme = (v: string[], d: number, rotulos = ['Anterior', 'Atual', 'Diferença']): Quadro => ({
        tipo: 'filme',
        rotulos,
        valores: v,
        destino: d,
      });
      if (desafio)
        return ok(
          'Domingo terá sessão às 16h. A revisão mudou o título por engano. Preserve “O avião de papel” e corrija só a hora.',
          [
            ['nome', 'Alternar título'],
            ['hora', 'Alternar hora'],
          ],
          filme(
            ['Domingo', tem('nome') ? 'O avião de papel' : 'Outro filme', tem('hora') ? '16h' : '20h'],
            acao === 'nome' ? 1 : 2,
            ['Sessão', 'Título', 'Horário'],
          ),
          tem('nome') && tem('hora'),
          (tem('nome') ? 'O avião de papel' : 'Outro filme') + ' · ' + (tem('hora') ? '16h' : '20h'),
        );
      const mudou = tem('hora');
      if (n === 1)
        return ok(
          'Atrase a sessão uma hora. Confira o que sai (−) e o que entra (+).',
          [['hora', mudou ? 'Desfazer' : 'Trocar para 20h']],
          filme(['19h', mudou ? '20h' : '19h', mudou ? '+1h' : '0h'], 1, ['Registro', 'Arquivo', 'Mudança']),
          mudou,
          mudou
            ? '− Sábado · 19h\n+ Sábado · 20h'
            : 'Sem diferenças. O arquivo voltou a coincidir com o registro.',
        );
      if (n === 2)
        return ok(
          'Guarde a nova hora sem apagar o registro das 19h.',
          [['gravar', 'Criar segundo commit']],
          filme(['19h', acao ? '20h' : '—', '20h'], acao ? 1 : 2, ['Primeiro', 'Segundo', 'Arquivo']),
          !!acao,
          'O arquivo já coincide com o segundo registro. git diff sozinho fica vazio.',
        );
      return ok(
        n === 0
          ? 'Abra a versão em que o cartaz entrou no projeto.'
          : 'Compare os dois registros e localize o horário anterior.',
        [
          ['antes', 'Anterior'],
          ['atual', 'Atual'],
        ],
        filme(
          n === 0 ? ['README', '19h', '19h'] : ['19h', '20h', '+1h'],
          !acao ? -1 : acao === 'antes' ? 0 : 1,
          n === 0 ? ['Início', 'Cartaz', 'Arquivo'] : undefined,
        ),
        acao === (n === 0 ? 'atual' : 'antes'),
        n === 0
          ? acao === 'antes'
            ? 'Só existia a apresentação.'
            : 'Aqui entrou o cartaz das 19h.'
          : acao === 'antes'
            ? 'HEAD~1 tinha 19h. Consultar o histórico preserva o arquivo atual.'
            : 'HEAD é a versão atual, com 20h.',
      );
    }
    const q: Quadro = {
      tipo: 'deploy',
      rotulos: ['Pasta', 'Vercel', 'Celular'],
      valores: [pasta || '—', publicado ? 'Ready' : acao === 'deploy' ? 'erro' : '—', visitou ? '20h' : '—'],
      ...(acao === 'deploy' && publicado
        ? { origem: 0, destino: 1 }
        : acao === 'visitar' && visitou
          ? { origem: 1, destino: 2 }
          : {}),
    };
    if (desafio || n === 3)
      return ok(
        desafio
          ? 'A segunda sessão está pronta. Publique só a pasta do site e abra o resultado como visitante.'
          : 'Escolha a pasta de saída. Depois teste a publicação.',
        [
          ['raiz', 'Raiz do projeto'],
          ['public', 'public/'],
          ['deploy', 'Deploy'],
          ...(desafio ? ([['visitar', 'Abrir no celular']] as Botao[]) : []),
        ],
        q,
        desafio ? visitou : publicado,
        visitou
          ? 'Davi recebeu o cartaz das 20h.'
          : publicado
            ? 'Ready · O cartaz já pode ser visitado.'
            : acao === 'visitar'
              ? 'O site ainda não foi publicado.'
              : pasta === 'public'
                ? 'public/index.html será a página inicial.'
                : 'A raiz inclui o servidor e não tem index.html. Selecione a pasta do cartaz.',
      );
    if (n === 4)
      return ok(
        'Teste qual endereço funciona fora do computador da Nina.',
        [
          ['localhost', 'localhost:3000'],
          ['site', 'cinema.example'],
        ],
        par(
          'Produção',
          'Celular',
          'Ready',
          acao === 'site' ? '20h' : acao ? 'offline' : '—',
          acao === 'site',
        ),
        acao === 'site',
        acao === 'site'
          ? 'O endereço público chegou ao celular.'
          : 'localhost procura um servidor no celular do Davi.',
      );
    const linha = [
      [
        'Abra a pasta que pode ir ao ar.',
        'Abrir public/',
        'Projeto',
        'Visitante',
        'index.html',
        'Só o cartaz vai para o site. O servidor fica no projeto.',
      ],
      [
        'Veja qual conta precisa acessar o projeto.',
        'Conectar a Nina',
        'GitHub',
        'Vercel',
        'Nina',
        'Na sua conta, confira o usuário antes de autorizar.',
      ],
      [
        'Importe o repositório que guarda o cartaz.',
        'Importar cinema-na-praca',
        'GitHub',
        'Vercel',
        'cinema',
        'A Vercel agora conhece a origem dos arquivos.',
      ],
      [],
      [],
      [
        'Envie a programação de domingo. Observe o mesmo endereço.',
        'Enviar revisão',
        'GitHub',
        'Site',
        'Domingo',
        'Outra publicação atualiza o mesmo domínio de produção.',
      ],
    ][n];
    return ok(
      linha[0],
      [['simular', linha[1]]],
      par(linha[2], linha[3], 'cinema', acao ? linha[4] : '—', !!acao),
      !!acao,
      linha[5],
    );
  }
  if (desafio && id === 'web-requisicao') ligado = false;
  return {
    cena,
    agir(a: string, valor?: string) {
      if (id === 'web-commit' && desafio) {
        if (a === 'commit') {
          publicado = selecionados.has('html') && !selecionados.has('nota');
          if (publicado) selecionados.clear();
        }
        if (a === 'push') visitou = publicado;
      }
      if (id === 'web-requisicao' && !ligado && a !== 'parado') selecionados.add('falhou');
      executar(a, valor);
      return cena();
    },
  };
}
