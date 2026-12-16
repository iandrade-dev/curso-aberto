import {
  type Cenas,
  caso,
  campo,
  chave,
  escolha,
  faixa,
  fila,
  tela,
  normal,
  limpar,
  blocos,
  medidor,
} from './cena';
export const web: Cenas = {
  repositorio: (solo) => {
    const dono = solo ? 'bia' : 'nina',
      nome = solo ? 'cine-jardim' : 'cine-praca';
    return caso(
      solo
        ? 'Bia vai assumir outra sessão. Recupere o projeto e entregue o endereço do repositório dela.'
        : 'Nina perdeu a pasta do cartaz. Procure a cópia que ainda tem as duas versões e complete o endereço para Davi.',
      [
        escolha('Abrir uma cópia', 'Anexo do celular', 'GitHub', 'Pendrive'),
        campo('Endereço do projeto no GitHub', solo ? '' : 'github.com/'),
      ],
      (lugar, url) => {
        const rem = lugar === 'GitHub',
          dest = dono + '/' + nome;
        const link = normal(url)
          .replace(/^https?:\/\//, '')
          .replace(/\/$/, '');
        return tela(
          (rem
            ? 'Perfil · ' +
              dono +
              '\nProjeto · ' +
              nome +
              '\n● 16h40  Corrige a sessão\n└ 16h10  Cria o cartaz'
            : lugar === 'Pendrive'
              ? 'copia.zip\nindex.html · sem histórico'
              : 'Mensagem recebida\ncartaz.jpg · imagem única') +
            '\n\nPara Davi → ' +
            (url || '…'),
          rem && link === 'github.com/' + dest,
          !rem
            ? 'Uma foto mostra o resultado. Procure a cópia com os dois registros de mudança.'
            : link === 'github.com/' + dono
              ? 'Esse é o perfil. Davi ainda precisa saber qual projeto abrir.'
              : 'Depois de github.com/ vêm o dono e o projeto, separados por uma barra.',
          'Davi abriu o histórico. O Git registra versões e o GitHub hospeda a cópia que vocês conseguem compartilhar.',
        );
      },
    );
  },
  github: (solo) =>
    caso(
      solo
        ? 'Bia quer divulgar os curtas no próprio perfil. Prepare um projeto público chamado mostra-curtas com uma apresentação.'
        : 'O curta da escola ainda é surpresa. Prepare o repositório cine-praca de Nina para convidados e inclua o primeiro arquivo.',
      [
        campo('Repository name · nome curto'),
        escolha('Visibilidade', 'Selecione', 'Private', 'Public'),
        chave('Add README · iniciar com uma apresentação'),
      ],
      (n, v, r) => {
        const nome = solo ? 'mostra-curtas' : 'cine-praca',
          ok = v === (solo ? 'Public' : 'Private');
        return tela(
          'github.com/' +
            (solo ? 'bia' : 'nina') +
            '/' +
            (n || '…') +
            '\nLeitura · ' +
            (v === 'Selecione'
              ? 'a definir'
              : v === 'Public'
                ? 'qualquer visitante'
                : 'colaboradores autorizados') +
            '\n' +
            (r ? '● Primeiro commit\n  README.md\n  # ' + n : 'Pasta vazia · sem versões'),
          n.trim() === nome && ok && !!r,
          n.trim() !== nome
            ? 'O perfil já identifica o dono. Digite apenas o nome do projeto.'
            : !ok
              ? 'Leia quem consegue abrir o rascunho e confira o combinado.'
              : 'O README é o texto inicial do projeto. Crie esse arquivo para ter a primeira versão.',
          'O repositório já tem uma versão. A visibilidade controla os arquivos. Publicar o site será outra operação.',
        );
      },
    ),
  versoes: (solo) =>
    caso(
      solo
        ? 'No computador da biblioteca o repositório está no GitHub, mas o editor está vazio. Traga uma cópia que conserve o histórico.'
        : 'Você está num computador emprestado, sem permissão para instalar programas. Abra um ambiente pelo navegador e confira se há Git e Node.',
      [
        escolha('Onde trabalhar', ...(solo ? ['PC local', 'Codespaces'] : ['PC bloqueado', 'Codespaces'])),
        escolha('Arquivos', 'Pasta vazia', 'Baixar ZIP', 'Clonar repositório'),
        campo('Comando de verificação', solo ? 'git ' : 'node '),
      ],
      (amb, arq, cmd) => {
        const nuvem = amb === 'Codespaces',
          terminal = amb !== 'PC bloqueado',
          git = nuvem || arq === 'Clonar repositório',
          teste = normal(cmd);
        const out = !terminal
          ? 'Comando indisponível'
          : teste === 'node -v' || teste === 'node --version'
            ? 'v24.0.0'
            : teste === 'git log --oneline' || teste === 'git log'
              ? git
                ? '8ca4 • Cria README'
                : 'fatal: not a git repository'
              : teste === 'git --version'
                ? 'git version 2.x'
                : '…';
        return tela(
          amb +
            '\n' +
            (nuvem ? 'Cópia automática do projeto' : arq) +
            '\n' +
            (git ? 'README.md   .git/' : arq === 'Baixar ZIP' ? 'README.md' : 'Sem arquivos') +
            '\nGit · ' +
            (terminal ? 'instalado' : 'ausente') +
            '\n$ ' +
            cmd +
            '\n' +
            out,
          solo ? !nuvem && git && out.startsWith('8ca4') : nuvem && out.startsWith('v24'),
          !terminal
            ? 'O terminal do PC está bloqueado. Codespaces fornece uma máquina remota.'
            : solo && nuvem
              ? 'A biblioteca precisa do projeto no disco local.'
              : solo && !git
                ? 'O ZIP traz arquivos soltos. A pasta .git aparece ao clonar.'
                : solo
                  ? 'git log mostra o histórico do projeto aberto.'
                  : 'O Git já aparece instalado. Use node -v para pedir a versão do Node.',
          'O terminal respondeu dentro do ambiente escolhido. A pasta .git guarda o histórico local. Antes de abandonar uma máquina temporária, envie os commits que deseja manter.',
        );
      },
    ),
  terminal: (solo) => {
    const alvo = solo ? 'public' : 'cine-praca',
      pasta = solo ? ['cine-praca', 'notas'] : ['fotos'];
    return caso(
      solo
        ? 'O terminal está em notas. Atravesse a árvore até public e liste os arquivos para encontrar index.html.'
        : 'O editor abriu fotos por engano. Encontre a pasta com o histórico do cinema. Termine listando também os itens ocultos.',
      [fila('Executar no terminal', 'pwd', 'ls', 'ls -a', 'cd ..', 'cd cine-praca', 'cd public', 'cd fotos')],
      (log) => {
        const caminho = [...pasta];
        let saida = '',
          fim = false;
        const dirs: Record<string, string[]> = {
          projetos: ['fotos', 'cine-praca'],
          fotos: ['lua.jpg'],
          'cine-praca': ['.git', 'notas', 'public', 'README.md'],
          public: ['index.html'],
          notas: ['lista.txt'],
        };
        for (const c of log.split('|').filter(Boolean)) {
          const local = caminho.at(-1) || 'projetos',
            itens = dirs[local];
          fim = false;
          if (c === 'cd ..') {
            caminho.pop();
            saida = 'Subiu um nível.';
          } else if (c.startsWith('cd ')) {
            const d = c.slice(3);
            if (itens.includes(d) && dirs[d]) {
              caminho.push(d);
              saida = 'Pasta aberta.';
            } else saida = 'Pasta ausente neste nível.';
          } else if (c === 'pwd') saida = '/projetos/' + caminho.join('/');
          else {
            saida = itens.filter((i) => !i.startsWith('.') || c === 'ls -a').join('   ');
            fim = local === alvo && (solo || c === 'ls -a');
          }
        }
        return tela(
          'projetos\n├ fotos\n└ cine-praca\n  ├ notas\n  └ public\n\n/projetos/' +
            caminho.join('/') +
            '\n$ ' +
            (log.split('|').at(-1) || '…') +
            '\n' +
            saida,
          fim,
          caminho.at(-1) === alvo
            ? 'ls lista o conteúdo. Com -a aparecem também os nomes que começam por ponto.'
            : 'pwd mostra a pasta atual. cd .. sobe até a pasta que contém as duas rotas. Entre depois com cd e o nome desejado.',
          solo
            ? 'O navegador vai receber o arquivo de public. O terminal ainda está nessa pasta.'
            : 'A pasta .git indica onde este repositório guarda suas versões.',
        );
      },
    );
  },
  html: (solo) =>
    caso(
      solo
        ? 'O título da aba está certo. Crie um subtítulo de nível 2 com o texto Horários dentro da página.'
        : 'A aba tem nome, mas o cartaz está em branco. Escreva o título principal Cinema na Praça no corpo da página.',
      [escolha('Editar região', 'head', 'body'), campo('Uma linha de HTML', solo ? '' : '<h1></h1>')],
      (reg, s) => {
        const m = s.trim().match(/^<(h[1-6]|p|title)>\s*([^<>]*?)\s*<\/\1>$/i),
          tag = m?.[1].toLowerCase(),
          texto = m?.[2] || '',
          tipo = solo ? 'h2' : 'h1';
        return tela(
          'Aba · ' +
            (tag === 'title' ? texto : 'Cine') +
            '\n────────────────\n' +
            (solo ? 'Cinema na Praça\n' : '') +
            (reg === 'body' && m && tag !== 'title' ? texto : '') +
            '\n\nEstrutura · ' +
            (tag || 'linha incompleta'),
          reg === 'body' && tag === tipo && normal(texto) === (solo ? 'horarios' : 'cinema na praca'),
          reg === 'head'
            ? 'A aba e os metadados ficam em head. Edite o corpo visível em body.'
            : !m
              ? 'Abra e feche a mesma marca ao redor do texto. Exemplo <h1>Festival</h1>.'
              : tag !== tipo
                ? 'h1 identifica o título principal e h2 abre uma seção dentro dele.'
                : 'Entre as marcas, digite as palavras que o público vai procurar.',
          'A hierarquia ficou explícita. Um leitor de tela pode navegar pelos títulos mesmo sem enxergar o tamanho das letras.',
        );
      },
    ),
  css: (solo) =>
    caso(
      solo
        ? 'Duas regras usam a mesma classe. Faça o letreiro terminar amarelo.'
        : 'A regra para h1 está sendo ignorada. Faça só o título com a classe noite ficar azul.',
      [
        solo
          ? escolha('Seletor da nova regra', '.noite', 'h1', 'body')
          : escolha('Seletor da nova regra', 'h1', '.noite', 'body'),
        escolha('Cor', 'branco', 'amarelo', 'azul'),
        escolha('Posição', 'antes', 'depois'),
      ],
      (sel, cor, pos) => {
        const base = '.noite { color: ' + (solo ? 'white' : 'orange') + ' }',
          nova =
            sel +
            ' { color: ' +
            ({ azul: 'blue', branco: 'white', amarelo: 'yellow' } as Record<string, string>)[cor] +
            ' }',
          vence = sel === '.noite' && pos === 'depois',
          final = vence ? cor : solo ? 'branco' : 'laranja',
          outro = sel === 'h1' ? cor : 'branco';
        return tela(
          (pos === 'antes' ? [nova, base] : [base, nova]).join('\n') +
            '\n\nLetreiro · ' +
            final +
            '\nOutro h1 · ' +
            outro,
          vence && final === (solo ? 'amarelo' : 'azul'),
          sel !== '.noite'
            ? 'Na mesma camada, a classe é mais específica que o nome h1. Observe o outro título.'
            : !vence
              ? 'Com especificidade igual e sem outras prioridades, a última regra vence.'
              : 'Confira a cor pedida no letreiro.',
          'A regra atingiu o título certo. Você isolou a causa mudando seletor, ordem e valor.',
          '<strong style="color:' +
            (
              { azul: '#6cb8ff', branco: '#fff', amarelo: '#ffdb61', laranja: '#ff985b' } as Record<
                string,
                string
              >
            )[final] +
            '">CINEMA NA PRAÇA</strong>',
        );
      },
    ),
  eventos: (solo) =>
    caso(
      solo
        ? 'O campo de busca precisa atualizar a lista enquanto Bia digita. Ligue o evento e reproduza a ação.'
        : 'Nina desenhou um botão, mas tocar nele não abre os horários. Conecte a ação e faça o teste.',
      [
        escolha('Elemento observado', '#cartaz', '#abrir', '#busca'),
        escolha('Evento', 'focus', 'click', 'input'),
        escolha('Gesto de teste', 'Esperar', 'Digitar lua', 'Tocar no botão'),
      ],
      (el, ev, g) => {
        const evento = g === 'Digitar lua' ? 'input' : g === 'Tocar no botão' ? 'click' : '',
          recebe = evento === ev && el === (evento === 'input' ? '#busca' : '#abrir');
        return tela(
          el +
            '.addEventListener("' +
            ev +
            '", atualizar)\n\nEvento gerado · ' +
            (evento || 'nenhum') +
            '\n' +
            (recebe
              ? evento === 'input'
                ? 'Busca → Lua cheia'
                : 'Sessões → 18h e 20h'
              : 'A tela não mudou'),
          recebe && evento === (solo ? 'input' : 'click'),
          !evento
            ? 'Produza o gesto para ver que evento chega.'
            : el !== (solo ? '#busca' : '#abrir')
              ? 'O evento nasce no controle que a pessoa usou. #abrir é o botão, #busca é o campo.'
              : 'click atende à ativação do botão. input acompanha alterações de texto.',
          'A função só foi chamada quando o gesto gerou o evento observado no elemento certo.',
        );
      },
    ),
  cartaz: (solo) =>
    caso(
      solo
        ? 'Prepare a sessão extra de domingo. Use o arquivo da pasta pública, aplique o tema e confira se o botão abre a agenda.'
        : 'Monte a prévia de sábado. A página precisa de título, estilo e um botão que revele o horário.',
      [
        campo('Texto do título'),
        campo('href do CSS', solo ? '' : 'tema.css'),
        campo('src do JavaScript'),
        chave('Testar o botão Horários'),
      ],
      (t, c, j, p) => {
        const pasta = solo ? 'assets/' : '',
          css = pasta + 'tema.css',
          js = pasta + 'agenda.js',
          estilo = c.trim() === css,
          acao = j.trim() === js;
        return tela(
          'public/index.html\n       ' +
            css +
            '\n       ' +
            js +
            '\n\n' +
            (t || 'Título ausente') +
            ' · ' +
            (estilo ? 'tema carregado' : 'sem estilo') +
            '\n' +
            (p ? (acao ? (solo ? 'Domingo · 16h' : 'Sábado · 19h') : 'Botão sem resposta') : 'Horários'),
          normal(t) === (solo ? 'domingo' : 'sabado') && estilo && acao && !!p,
          normal(t) !== (solo ? 'domingo' : 'sabado')
            ? 'Use apenas o dia como título.'
            : !estilo
              ? 'O CSS precisa do caminho a partir da pasta do HTML.'
              : !acao
                ? 'src aponta para o arquivo de comportamento. Procure a extensão .js.'
                : 'Ative o botão para provar que o script respondeu.',
          'A folha de estilo foi carregada e o horário apareceu quando você pediu. O HTML dá a estrutura aos dois.',
        );
      },
    ),
  ambiente: (solo) =>
    caso(
      solo
        ? 'O servidor mudou para o Codespace. Abra a prévia no notebook sem tornar a porta pública.'
        : 'O site está no PC de Nina. Abra a página no navegador da mesma máquina. Descubra o que acontece com a porta errada.',
      [
        escolha('Programa', 'Parado', 'node servidor.mjs', 'npm run dev'),
        escolha('Navegador', 'Celular', 'PC de Nina', 'Notebook'),
        campo('Endereço', solo ? 'https://' : 'http://localhost:8080'),
      ],
      (cmd, maq, url) => {
        const ligado = cmd === (solo ? 'npm run dev' : 'node servidor.mjs'),
          orig = solo ? 'https://cine-3000.app.github.dev' : 'http://localhost:3000',
          aqui = maq === (solo ? 'Notebook' : 'PC de Nina'),
          abriu = ligado && aqui && url.trim().replace(/\/$/, '') === orig;
        return tela(
          (solo ? 'Codespace · package.json → dev\nPortas · 3000 · privada' : 'PC de Nina · servidor.mjs') +
            '\n' +
            (ligado ? 'Ouvindo em ' + orig : 'Sem servidor ativo') +
            '\n\n' +
            maq +
            ' → ' +
            (abriu ? '200 · Cinema na Praça' : 'Sem conexão'),
          abriu,
          !ligado
            ? 'Abra o arquivo com node ou, quando existir o script dev em package.json, use npm run dev.'
            : !aqui
              ? 'localhost aponta para o próprio aparelho. Na nuvem, abra o link encaminhado no notebook autenticado.'
              : 'Confira o endereço inteiro, incluindo protocolo e porta.',
          'O navegador chegou ao processo correto. Ao encerrar esse processo, a prévia deixa de responder.',
        );
      },
    ),
  requisicao: (solo) =>
    caso(
      solo
        ? 'A rota de reservas existe, mas a tentativa de leitura foi recusada. Crie um pedido e procure o recibo.'
        : 'O servidor registra um pedido para /sala. Aponte o link para a programação existente e confira o código de retorno.',
      [
        campo('Caminho', solo ? '/reservas' : '/sala'),
        escolha('Método', 'GET', 'POST'),
        chave('Enviar pedido de teste'),
      ],
      (path, m, enviar) => {
        const rota = solo ? '/reservas' : '/agenda',
          met = solo ? 'POST' : 'GET',
          status = path.trim() !== rota ? '404' : m !== met ? '405' : solo ? '201' : '200';
        return tela(
          'Rotas disponíveis\n' +
            met +
            ' ' +
            rota +
            '\n\n' +
            m +
            ' ' +
            path +
            ' HTTP/1.1\n' +
            (enviar
              ? status +
                ' ' +
                {
                  '404': 'Recurso ausente',
                  '405': 'Método não aceito',
                  '200': '19h · Praça',
                  '201': 'Recibo R7',
                }[status]
              : 'Pedido em espera'),
          !!enviar && status.startsWith('2'),
          !enviar
            ? 'Envie para ver se houve resposta.'
            : status === '404'
              ? 'O servidor respondeu. Examine a grafia do caminho depois da barra.'
              : 'A rota existe. GET pede uma leitura. Aqui o servidor espera POST para criar a reserva.',
          'A primeira linha da resposta identificou o resultado. O corpo trouxe o dado que a tela pode mostrar.',
        );
      },
    ),
  commit: (solo) =>
    caso(
      solo
        ? 'A hora mudou depois de preparar o arquivo. Envie a versão de 21h sem incluir notas pessoais.'
        : 'Registre o cartaz de 19h e envie a versão para Bia. As notas de ensaio devem ficar de fora.',
      [
        fila(
          'Executar no repositório',
          'git status',
          'git add cartaz.html',
          'git add .',
          'git commit -m "Atualiza sessão"',
          'git push',
          'git restore --staged notas.txt',
        ),
      ],
      (log) => {
        let hora = solo ? 21 : 19,
          etapa = solo ? 20 : 0,
          notas = false,
          local = 18,
          remoto = 18,
          vazou = false,
          msg = 'Edite a preparação antes de gravar.';
        for (const c of log.split('|')) {
          if (c === 'git status') msg = 'Modificados · cartaz.html e notas.txt';
          if (c.startsWith('git add')) {
            etapa = hora;
            notas = notas || c.endsWith('.');
            msg = 'Cópia preparada às ' + hora + 'h.';
          }
          if (c.startsWith('git restore')) {
            notas = false;
            msg = 'Notas fora da preparação. O arquivo continua no disco.';
          }
          if (c.startsWith('git commit')) {
            if (!etapa) msg = 'Nada preparado.';
            else {
              local = etapa;
              vazou = vazou || notas;
              etapa = 0;
              notas = false;
              msg = 'Versão gravada localmente.';
            }
          }
          if (c === 'git push') {
            if (vazou) msg = 'Envio bloqueado no treino. Desfaça o commit e retire as notas.';
            else {
              remoto = local;
              msg = 'GitHub recebeu o último commit.';
            }
          }
        }
        return tela(
          'Disco · ' +
            hora +
            'h + notas.txt\nPreparado · ' +
            (etapa ? etapa + 'h' : 'vazio') +
            (notas ? ' + notas.txt' : '') +
            '\nHistórico local · ' +
            local +
            'h' +
            (vazou ? ' + notas.txt' : '') +
            '\nGitHub · ' +
            remoto +
            'h\n\n' +
            msg,
          remoto === hora && !vazou && !notas,
          vazou
            ? 'Desfaça até antes do commit. Neste ensaio o envio das notas foi bloqueado.'
            : notas
              ? 'git add . preparou os dois arquivos. Retire só as notas da preparação.'
              : local === hora
                ? 'O histórico local está certo. Envie os commits ao remoto.'
                : etapa !== hora
                  ? 'git add copia o conteúdo daquele instante. Confira se o horário preparado é o mesmo do disco.'
                  : 'Transforme a preparação em um commit antes de enviar.',
          'O horário chegou ao GitHub. As notas continuaram só no disco. Você publicou uma versão do código, ainda falta colocar o site no ar.',
        );
      },
    ),
  historico: (solo) =>
    caso(
      solo
        ? 'O cartaz com erro já foi compartilhado e Bia fez outro commit. Restaure o horário aprovado sem apagar a legenda que ela enviou.'
        : 'O último commit ainda está só no seu computador. Localize a alteração do horário e corrija esse commit sem criar outro.',
      [
        faixa('Revisão sob a lupa', 1, 3, 3),
        campo('Hora corrigida'),
        escolha('Gravar como', 'Apenas inspecionar', 'git commit --amend', 'Novo commit'),
      ],
      (i, h, modo) => {
        const hora = solo ? '20' : '19',
          alvo = solo ? '2' : '3',
          acao = solo ? 'Novo commit' : 'git commit --amend',
          diff = solo
            ? ['+ Abertura 20h', '− 20h\n+ 02h', '+ Legenda em português']
            : ['+ Abertura 18h', '− 18h\n+ 19h', '− 19h\n+ 91h'];
        return tela(
          (solo ? 'GitHub · a1 → b2 → c3' : 'GitHub · a1 → b2\nLocal  · a1 → b2 → c3') +
            '\nRevisão ' +
            i +
            '\n' +
            diff[+i - 1] +
            '\n\n' +
            (modo === 'Apenas inspecionar'
              ? 'Histórico intacto'
              : modo === 'Novo commit'
                ? 'a1 → b2 → c3 → d4'
                : 'a1 → b2 → c4') +
            '\nCorreção · ' +
            (h || '…') +
            'h',
          i === alvo && h.trim().replace(/h$/, '') === hora && modo === acao,
          i !== alvo
            ? 'Procure a revisão que trocou uma hora válida por outra com os dígitos invertidos.'
            : h.replace(/h$/, '') !== hora
              ? 'A linha com − guarda o valor anterior. Leia o número que saiu.'
              : solo
                ? 'amend substitui o último commit. A equipe já usa essa sequência. Preserve os identificadores compartilhados.'
                : 'A ponta local ainda é privada. amend cria uma substituta com outro identificador.',
          solo
            ? 'O novo commit manteve a contribuição de Bia e corrigiu a regressão.'
            : 'A versão anterior foi substituída. A ponta nova tem outro identificador.',
        );
      },
    ),
  publicar: (solo) =>
    caso(
      solo
        ? 'A prévia de domingo ficou pronta, mas o convite aponta para a versão de sábado. Faça a versão aprovada chegar ao endereço oficial.'
        : 'O build terminou, mas a raiz do site mostra 404. Ache o HTML e configure a pasta que a Vercel vai servir.',
      [
        campo('Output Directory', solo ? 'public' : '.'),
        escolha('Versão', 'main · sábado', 'ensaio · domingo'),
        escolha('Destino', 'Preview', 'Production'),
        chave('Conferir no celular'),
      ],
      (dir, branch, dest, cel) => {
        const pasta = solo ? 'public' : 'site',
          certo = dir.trim().replace(/^\.\//, '').replace(/\/$/, '') === pasta,
          dia = branch.split(' · ')[1],
          prod = dest === 'Production',
          site = prod ? (certo ? dia : '404') : solo ? 'sábado' : '404';
        return tela(
          'Projeto estático · Other\n├ README.md\n└ ' +
            pasta +
            '/index.html\n\nPrévia · ' +
            (certo ? dia : '404') +
            '\nDomínio oficial · ' +
            (cel ? site : 'a conferir'),
          !!cel && prod && site === (solo ? 'domingo' : 'sábado'),
          !certo
            ? 'Selecione a pasta que contém index.html, sem incluir o nome do arquivo.'
            : dia !== (solo ? 'domingo' : 'sábado')
              ? 'A pasta está certa. Confira de que linha de trabalho veio o conteúdo.'
              : !prod
                ? 'O endereço da prévia é exclusivo dessa entrega. A promoção para produção atualiza o endereço dos convites.'
                : 'Abra o endereço dos convites fora do editor.',
          'O celular mostrou o dia combinado. Guarde a URL pública e o commit que originou essa entrega.',
        );
      },
    ),
  destino: (solo) =>
    caso(
      solo
        ? 'O link está em /festas/abril/index.html. Leve o público à agenda da raiz, mantendo a data de maio na consulta.'
        : 'Em /filmes/index.html, um link relativo abre uma página inexistente. Leve Davi direto à seção de acessibilidade da sala.',
      [campo('href', solo ? 'agenda?mes=abril' : 'sala#inicio')],
      (h) => {
        const base = 'https://cine.example' + (solo ? '/festas/abril/index.html' : '/filmes/index.html'),
          dest = solo ? '/agenda?mes=maio' : '/sala#acesso';
        let url;
        try {
          url = new URL(h, base);
        } catch {}
        return tela(
          'Origem · ' +
            base +
            '\nMapa do site · ' +
            (solo ? '/agenda   mes=maio' : '/sala   seção #acesso') +
            '\n\nNavegador → ' +
            (url?.href || 'URL inválida'),
          url?.href === 'https://cine.example' + dest,
          url?.pathname !== dest.split(/[?#]/)[0]
            ? 'Sem uma barra inicial, o navegador usa a pasta da página atual.'
            : solo
              ? 'A consulta começa com ? e usa nome=valor.'
              : 'A seção é identificada pelo trecho que começa com #.',
          'O navegador resolveu o destino completo. O fragmento localiza a seção no documento e a consulta segue para o servidor.',
        );
      },
    ),
  bilhete: (solo) => {
    const max = solo ? 240 : 300,
      pad = solo ? 12 : 16,
      b = 2;
    return caso(
      solo
        ? 'O leitor de ingressos exige content-box. Descubra a largura de conteúdo que preenche o leitor sem ultrapassá-lo.'
        : 'O ingresso precisa ocupar todo o visor. Mantenha o texto afastado das bordas e faça a largura declarada incluir o acabamento.',
      [escolha('box-sizing', 'content-box', 'border-box'), faixa('width em pixels', 180, 320, max)],
      (tipo, w) => {
        const real = +w + (tipo === 'content-box' ? 2 * (pad + b) : 0);
        return tela(
          'Visor · ' +
            max +
            ' px\nPadding · ' +
            pad +
            ' px de cada lado\nBorda · 2 px de cada lado\nTotal · ' +
            real +
            ' px\n' +
            (real > max ? 'Cortou ' + (real - max) + ' px' : 'Sobra ' + (max - real) + ' px'),
          real === max && tipo === (solo ? 'content-box' : 'border-box'),
          solo
            ? 'Subtraia as duas bordas e os dois espaços internos da largura do visor. Preserve content-box.'
            : 'Em border-box o navegador desconta padding e bordas dentro da largura definida.',
          'As duas pontas do código ficaram visíveis. A largura externa agora coincide com o visor.',
          '<div class="leitor"><b style="width:' + (real / max) * 100 + '%">▎▍ CINEMA ▌▏</b></div>',
        );
      },
    );
  },
  fileiras: (solo) =>
    caso(
      solo
        ? 'Na tela maior, forme duas fileiras com três sessões em cada. Reduza o intervalo só até caber a terceira.'
        : 'No celular as quatro sessões escapam pela direita. Distribua duas por linha sem encolher os botões.',
      [escolha('flex-wrap', 'nowrap', 'wrap'), faixa('Espaço entre sessões', 0, 30, solo ? 24 : 12)],
      (w, g) => {
        const total = solo ? 6 : 4,
          largura = solo ? 320 : 218,
          col = w === 'wrap' ? Math.floor((largura + +g) / (100 + +g)) : total,
          ideal = solo ? 3 : 2;
        return tela(
          'Visor · ' +
            largura +
            ' px\nCada botão · 100 px fixos\nPrimeira linha · ' +
            col +
            ' sessões\n' +
            (100 * col + (col - 1) * +g) +
            ' px usados',
          col === ideal && (!solo || +g === 10),
          w === 'nowrap'
            ? 'O contêiner proíbe uma segunda linha. Libere a quebra.'
            : solo
              ? 'Três botões usam 300 px. Divida o espaço que sobrou entre dois intervalos.'
              : 'Some dois botões e um intervalo. O total precisa caber no visor.',
          'O intervalo conta entre os itens. Cada botão manteve a largura.',
          '<div class="linhas" style="flex-wrap:' +
            w +
            ';gap:' +
            (100 * +g) / largura +
            '%">' +
            Array.from(
              { length: total },
              (_, i) => '<b style="flex-basis:' + 10000 / largura + '%">' + (15 + i) + 'h</b>',
            ).join('') +
            '</div>',
        );
      },
    ),
  teclado: (solo) =>
    caso(
      solo
        ? 'Bia quer acessar o mapa em outra página. Use o teclado para abrir o endereço, sem perder o link.'
        : 'A programação deve abrir um painel aqui mesmo. Escolha o controle nativo e teste o percurso de foco até ativá-lo.',
      [
        escolha('Elemento', 'div', 'button', 'a href="/mapa"'),
        fila('Teclado simulado', 'Tab', 'Enter', 'Espaço'),
      ],
      (tag, log) => {
        const link = tag.startsWith('a'),
          n = tag === 'div' ? 2 : 3;
        let pos = -1,
          abriu = false;
        for (const k of log.split('|')) {
          if (k === 'Tab') pos = (pos + 1) % n;
          else if (pos === 1 && n === 3 && (k === 'Enter' || (k === 'Espaço' && !link))) abriu = true;
        }
        return tela(
          'Ordem no documento\n' +
            (n === 3 ? 'Início • ' + (solo ? 'Mapa' : 'Sessões') + ' • Ajuda' : 'Início • Ajuda') +
            '\nFoco · ' +
            (pos < 0 ? 'fora' : pos === 0 ? 'Início' : pos === 1 && n === 3 ? 'controle central' : 'Ajuda') +
            '\n' +
            (abriu ? (link ? 'Abriu /mapa' : 'Painel de horários aberto') : 'Aguardando ativação'),
          abriu && link === solo,
          n === 2
            ? 'Uma div simples não entra na ordem de tabulação.'
            : link !== solo
              ? 'Uma ação local pede um botão. A navegação para um endereço pede um link.'
              : 'Use Tab até o foco central. Enter ativa links e botões.',
          'A ação pode ser executada sem mouse. Agora confirme com Tab e Enter no navegador de verdade.',
        );
      },
    ),
  numeros: (solo) =>
    caso(
      solo
        ? 'A planilha veio com uma célula vazia. Mostre o total só quando os dois campos forem números e a bilheteria confirmar a segunda quantidade de 4.'
        : 'Os campos do formulário devolveram texto. Faça o painel somar três ingressos com dois, mantendo os campos como estão.',
      [
        escolha('Primeiro campo', 'texto', 'Number'),
        escolha('Segundo campo', 'texto', 'Number'),
        campo('Segundo pedido', solo ? '' : '2'),
      ],
      (a, b, v) => {
        const x = solo ? '10' : '3',
          sum = a === 'Number' && b === 'Number' ? Number(x) + Number(v) : x + v;
        return tela(
          'Pedidos · "' +
            x +
            '" e "' +
            v +
            '"\nResultado de + → ' +
            sum +
            '\nTipo · ' +
            typeof sum +
            (!v ? '\nFalta confirmar o pedido' : ''),
          a === b && a === 'Number' && v.trim() === (solo ? '4' : '2'),
          !v
            ? 'Number de texto vazio produz zero. Isso esconderia uma informação ausente.'
            : a !== b
              ? 'Uma string ainda transforma + em concatenação. Inspecione o tipo do outro campo.'
              : 'Number converte texto numérico. Confira também se os pedidos foram preservados.',
          'A soma agora usa duas quantidades numéricas e nenhum pedido ausente virou zero.',
        );
      },
    ),
  lotacao: (solo) =>
    caso(
      solo
        ? 'Uma cadeira está bloqueada para manutenção. Descubra a maior reserva possível e teste também o primeiro pedido recusado.'
        : 'A sessão de doze lugares já tem nove reservas. Use a última cadeira sem permitir lotação acima do limite.',
      [
        faixa('Cadeiras pedidas', 1, 8, 1),
        escolha('Aceitar quando o pedido for', 'menor que o saldo', 'até o saldo', 'maior que o saldo'),
        campo('Primeiro pedido recusado'),
      ],
      (n, regra, r) => {
        const ocup = solo ? 6 : 9,
          bloq = solo ? 1 : 0,
          livre = 12 - ocup - bloq,
          aceita = regra.startsWith('até')
            ? +n <= livre
            : regra.startsWith('menor')
              ? +n < livre
              : +n > livre;
        return tela(
          '12 cadeiras · ' +
            ocup +
            ' ocupadas · ' +
            bloq +
            ' bloqueadas\nPedido de ' +
            n +
            ' → ' +
            (aceita ? 'aceito' : 'recusado') +
            '\nApós o teste · ' +
            (livre - (aceita ? +n : 0)) +
            ' livres',
          +n === livre && aceita && +r === livre + 1,
          +n !== livre
            ? 'Use como pedido todo o saldo disponível. Desconte as cadeiras bloqueadas.'
            : !aceita
              ? 'A igualdade também deve passar. A última cadeira continua livre.'
              : 'Qual é o menor pedido que ultrapassa o saldo?',
          'A última reserva válida passou e o próximo número ficou fora do limite.',
          blocos(ocup + bloq + (aceita ? +n : 0), 12),
        );
      },
    ),
  sessoes: (solo) =>
    caso(
      solo
        ? 'Três amigos só chegam às 19h. Mostre todas as sessões possíveis sem excluir a que começa pontualmente.'
        : 'Uma dupla quer sentar junta em qualquer sessão com duas vagas livres. Filtre sem alterar a programação.',
      [faixa('Mínimo de vagas', 1, 5), faixa('A partir das', 16, 22, 16)],
      (v, h) => {
        const entrada = [
            [16, 2],
            [18, 4],
            [19, 3],
            [20, 1],
            [22, 4],
          ],
          out = entrada.filter(([hora, n]) => hora >= +h && n >= +v);
        return tela(
          'Hora / vagas\n' +
            entrada.map(([hora, n]) => hora + 'h  ' + n + ' livres').join('\n') +
            '\n\nResultado → ' +
            (out.map((a) => a[0] + 'h').join(' • ') || 'vazio'),
          +v === (solo ? 3 : 2) && +h === (solo ? 19 : 16),
          +v !== (solo ? 3 : 2)
            ? 'O tamanho do grupo define quantas vagas a sessão precisa ter.'
            : 'Observe o primeiro horário permitido. A operação >= inclui o limite.',
          'filter conservou as linhas que passaram nas duas condições e manteve a lista original.',
        );
      },
    ),
  formulario: (solo) =>
    caso(
      solo
        ? 'A promoção aceita apenas pares, de dois a seis ingressos. Faça o navegador recusar três e aceitar quatro.'
        : 'Evite o envio vazio e limite cada reserva a um, dois ou três ingressos inteiros.',
      [chave('required'), campo('min', '0'), campo('max', '10'), campo('step', '1')],
      (r, a, b, c) => {
        const input = document.createElement('input');
        input.type = 'number';
        input.required = !!r;
        input.min = a;
        input.max = b;
        input.step = c;
        const valores = ['', '0', '1', '1.5', '2', '3', '4', '5', '6', '7'],
          aceitas = valores.filter((v) => {
            input.value = v;
            return input.validity.valid;
          });
        return tela(
          'Teste do navegador\n' +
            valores.map((v) => (v || 'vazio') + ' ' + (aceitas.includes(v) ? '✓' : '×')).join('  '),
          !!r && +a === (solo ? 2 : 1) && +b === (solo ? 6 : 3) && +c === (solo ? 2 : 1),
          !r
            ? 'Sem required o navegador permite o vazio.'
            : +a !== (solo ? 2 : 1) || +b !== (solo ? 6 : 3)
              ? 'min e max incluem o menor e o maior pedido válidos.'
              : 'step conta saltos a partir de min. Teste se os ímpares continuam passando.',
          'O navegador aplicou os atributos de um input real. O servidor também precisa validar os dados recebidos.',
        );
      },
    ),
  agenda: (solo) =>
    caso(
      solo
        ? 'O servidor agora envia os horários dentro de dados. Localize o segundo título, sem depender do primeiro filme.'
        : 'A programação chegou como texto JSON. Abra o conteúdo e localize a hora da primeira sessão.',
      [
        escolha('Leitura', 'Texto bruto', 'JSON.parse'),
        campo('Caminho a partir de agenda', solo ? 'agenda.' : 'agenda.sessoes[0].'),
      ],
      (tipo, caminho) => {
        const lista = [
            { titulo: 'Lua', hora: '18h' },
            { titulo: 'Sol', hora: '21h' },
          ],
          obj = solo ? { dados: { sessoes: lista } } : { sessoes: lista },
          raw = JSON.stringify(obj),
          p = caminho
            .trim()
            .replace(/\[['"]([a-z]+)['"]\]/gi, '.$1')
            .replace(/\[(\d+)\]/g, '.$1')
            .split('.');
        let alvo = tipo === 'Texto bruto' ? raw : JSON.parse(raw);
        if (p.shift() !== 'agenda') alvo = undefined;
        for (const k of p)
          alvo = alvo && typeof alvo === 'object' && Object.hasOwn(alvo, k) ? alvo[k] : undefined;
        return tela(
          JSON.stringify(obj, null, 1) + '\n\nLeitura → ' + (JSON.stringify(alvo) ?? 'undefined'),
          alvo === (solo ? 'Sol' : '18h'),
          tipo === 'Texto bruto'
            ? 'JSON.parse reconstrói o objeto a partir de texto JSON válido.'
            : 'Siga as chaves com ponto. Em uma lista, [0] é o primeiro item e [1] o segundo.',
          'A propriedade saiu da resposta. O índice identifica uma posição, não um filme permanente.',
        );
      },
    ),
  preferencia: (solo) =>
    caso(
      solo
        ? 'A equipe trocou o endereço da prévia. Descubra onde ficou a preferência e recupere o valor da chave sala.'
        : 'Davi escolheu 20h e fechou a aba. Faça a escolha sobreviver à reabertura no mesmo endereço.',
      [
        escolha('Guardar em', 'variável', 'sessionStorage', 'localStorage'),
        escolha('Reabrir em', 'https://teste.example', 'https://cine.example'),
        campo('Chave para leitura'),
      ],
      (m, url, k) => {
        const chave = solo ? 'sala' : 'horario',
          valor = solo ? 'Jardim' : '20h',
          host = solo ? 'https://teste.example' : 'https://cine.example',
          leu = m === 'localStorage' && host === url && k === chave;
        return tela(
          host +
            '\n' +
            chave +
            ' → ' +
            valor +
            '\n\nAba fechada e reaberta\n' +
            url +
            '\ngetItem → ' +
            (leu ? valor : 'null'),
          leu,
          m !== 'localStorage'
            ? 'A variável vive na página. sessionStorage pertence à sessão da aba. Procure a opção persistente.'
            : host !== url
              ? 'O armazenamento é separado por origem. Confira os dois endereços.'
              : 'Copie o nome da chave, incluindo maiúsculas e minúsculas.',
          'O valor reapareceu neste navegador. Outro aparelho precisaria de sincronização por conta.',
        );
      },
    ),
  testes: (solo) =>
    caso(
      solo
        ? 'O código permite uma reserva a mais. Encontre o menor pedido que revela o erro e escreva o resultado esperado.'
        : 'O programa usa pedido < vagas. Mostre um caso em que ele recusa um pedido permitido e registre o resultado correto.',
      [
        faixa('Pedido de teste', 1, 9, 1),
        escolha('Esperado pela regra', 'Definir', 'true', 'false'),
        chave('Aplicar correção e repetir'),
      ],
      (n, e, c) => {
        const limite = solo ? 6 : 4,
          regra = +n <= limite,
          antes = solo ? +n <= limite + 1 : +n < limite;
        return tela(
          'Vagas · ' +
            limite +
            '\nCódigo · pedido ' +
            (solo ? '<= vagas + 1' : '< vagas') +
            '\nAntes → ' +
            antes +
            '\nEsperado → ' +
            e +
            '\nDepois → ' +
            (c ? String(regra) : 'pendente'),
          antes !== regra && e === String(regra) && !!c,
          antes === regra
            ? 'Experimente a última vaga e o primeiro pedido que ultrapassa o limite.'
            : e !== String(regra)
              ? 'O esperado vem da lotação real. true permite, false recusa.'
              : 'O teste agora denuncia o erro. Substitua a comparação por pedido <= vagas.',
          'O mesmo teste falhou antes e passou depois da mudança. Guarde esse caso para a próxima revisão.',
        );
      },
    ),
  api: (solo) =>
    caso(
      solo
        ? 'O celular B envia primeiro. Faça as duas telas tentarem reservar a última cadeira e depois atualize a que perdeu.'
        : 'Dois celulares mostram a mesma vaga. Faça A reservar primeiro, tente pelo B e sincronize a tela de B.',
      [fila('Enviar pedido', 'POST A', 'POST B', 'GET A', 'GET B')],
      (log) => {
        let vagas = 1,
          ganhou = '',
          perdeu = '',
          leu = false;
        const eventos: string[] = [];
        for (const cmd of log.split('|').filter(Boolean)) {
          const [op, id] = cmd.split(' ');
          if (op === 'GET') {
            eventos.push(id + ' · 200 · ' + vagas + ' vagas');
            if (id === perdeu) leu = true;
          } else if (vagas) {
            vagas--;
            ganhou = id;
            eventos.push(id + ' · 201 · reserva');
          } else {
            eventos.push(id + ' · 409 · lotado');
            if (id !== ganhou) perdeu = id;
          }
        }
        const primeiro = solo ? 'B' : 'A';
        return tela(
          'Servidor · ' + vagas + ' vaga\n' + eventos.join('\n'),
          ganhou === primeiro && !!perdeu && leu,
          !ganhou
            ? 'POST tenta criar uma reserva. GET apenas consulta.'
            : ganhou !== primeiro
              ? 'A ordem mudou o vencedor. Desfaça os pedidos para testar o outro celular.'
              : !perdeu
                ? 'O outro aparelho ainda mostra o saldo antigo. Envie o segundo pedido.'
                : 'O servidor recusou a segunda venda. Solicite o saldo daquele aparelho com GET.',
          'O servidor emitiu um recibo e devolveu conflito ao segundo pedido. No kit, a decisão acontece em um único processo.',
          blocos(12 - vagas, 12),
        );
      },
    ),
};
