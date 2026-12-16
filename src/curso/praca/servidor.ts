import type { Cena, Palco } from './tipos';

// A simulação interpreta apenas os comandos apresentados. Nenhum código do aluno é executado.
function monitor({ objeto, plano }: Palco) {
  plano.lugar = 'biblioteca';
  const pre = document.createElement('pre');
  pre.className = 'console';
  objeto.append(pre);
  return (linhas: string, feito = false) => {
    pre.textContent = linhas;
    plano.luz = feito;
    plano.faixa = feito ? 'NO AR' : 'CINE LAB';
    plano.alvo = feito ? 228 : 95;
  };
}
function linha(p: Palco, label: string, inicial: string, acao: (s: string) => void) {
  const input = p.campo(label, inicial, () => p.mostrar('Confira a alteração na cena antes de concluir.'));
  const executar = p.botao('Executar', () => acao(input.value.trim().replace(/\s+/g, ' ')));
  input.onkeydown = (e) => {
    if (e.key === 'Enter') executar.click();
  };
  return input;
}
export const servidor: Record<string, Cena> = {
  'web-node': (p) => {
    const tela = monitor(p);
    p.falar(
      'A bilheteria quer imprimir a receita de três ingressos. Experimente o comando pronto. O primeiro nome chama o programa e o segundo identifica o arquivo.',
      'Execute o cálculo no terminal',
    );
    let segunda = false;
    tela('cinema/\n  total.mjs    console.log(3 * 8)\n  meia.mjs     console.log(3 * 4)');
    const cmd = linha(p, 'Terminal de treino', 'node total.mjs', (s) => {
      const arquivo = s.replace(/^node (\.\/)?/, '');
      const ok = s.startsWith('node ') && ['meia.mjs', 'total.mjs'].includes(arquivo);
      let saida = !s.startsWith('node ')
        ? 'Comando desconhecido'
        : ok
          ? arquivo === 'meia.mjs'
            ? '12'
            : '24'
          : 'MODULE_NOT_FOUND';
      tela('total.mjs   3 × 8\nmeia.mjs    3 × 4\n\n$ ' + s + '\n' + saida, segunda && saida === '12');
      if (!ok)
        return p.mostrar(
          'Use node, espaço e o nome de um arquivo que aparece na pasta. O terminal não procura arquivos em outras pastas sozinho.',
        );
      if (!segunda && saida === '24') {
        segunda = true;
        cmd.select();
        p.falar(
          'Agora chegaram três estudantes com meia-entrada. A pasta já tem os dois programas. Rode o que imprime a receita desse grupo.',
          'Calcule as meias-entradas',
        );
        return p.mostrar(
          'O Node executou a multiplicação e imprimiu 24 no terminal. O navegador ficou fechado.',
        );
      }
      p.mostrar(
        segunda && saida === '12'
          ? 'Três meias de R$ 4 rendem R$ 12. O arquivo escolhido mudou o cálculo.'
          : segunda
            ? 'Este arquivo ainda cobra o preço inteiro.'
            : 'Primeiro confira o valor dos três ingressos inteiros.',
        segunda && saida === '12',
      );
    });
  },
  'web-protocolo': (p) => {
    const tela = monitor(p);
    p.falar(
      'A equipe enviou um endereço antigo. A parte após os dois pontos seleciona a porta. A barra começa o caminho que o servidor vai procurar. Abra o endereço recebido.',
      'Faça o convite chegar à sala',
    );
    let servidor = '3000',
      caminho = '/sala',
      rodada = 0;
    function exibir(resultado: string, ok = false) {
      tela(
        'Cabine  •  HTTP  •  porta ' + servidor + '\nRota disponível  ' + caminho + '\n\n' + resultado,
        ok,
      );
    }
    exibir('Aguardando pedido');
    const input = linha(p, 'Endereço de teste', 'http://localhost:3000/mapa', (s) => {
      let u;
      try {
        u = new URL(s);
      } catch {
        return p.mostrar('Use o formato http://localhost:porta/caminho.');
      }
      if (u.hostname !== 'localhost' || u.port !== servidor || u.protocol !== 'http:') {
        exibir('Sem conexão com a cabine');
        return p.mostrar('Nem chegamos a receber um código HTTP. Confira o aparelho, o protocolo e a porta.');
      }
      if (u.pathname !== caminho) {
        exibir('GET ' + u.pathname + ' → 404');
        return p.mostrar(
          'O servidor respondeu. Mantenha o endereço até a barra e procure a rota que existe na cabine.',
        );
      }
      if (!rodada++) {
        servidor = '4100';
        caminho = '/mapa';
        exibir('Sala aberta · novo ensaio');
        input.value = 'http://localhost:3000/mapa';
        return p.mostrar(
          '200. A sala abriu. Na nova cabine o mapa existe, mas o programa mudou de porta. Teste e conserte o convite.',
        );
      }
      exibir('200 · mapa carregado', true);
      p.mostrar('A porta encontrou o programa. O caminho encontrou o mapa.', true);
    });
  },
  'web-pacotes': (p) => {
    const tela = monitor(p);
    p.falar(
      'A cópia do cinema veio sem node_modules, a pasta de dependências. npm ci usa as versões registradas no arquivo de trava. Tente instalar e leia a saída.',
      'Recupere a instalação',
    );
    let trava = 1,
      instalado = false,
      conferiu = false;
    function painel(msg: string) {
      tela(
        'package.json       letreiro 2.0.0\npackage-lock.json  letreiro ' +
          trava +
          '.0.0\nnode_modules       ' +
          (instalado ? '2.0.0' : 'vazia') +
          '\n\n' +
          msg,
        instalado,
      );
    }
    painel('Script dev → acender painel');
    p.botao('npm ci', () => {
      conferiu = true;
      instalado = trava === 2;
      painel(instalado ? '1 pacote instalado' : 'Erro · versões incompatíveis');
      p.mostrar(
        instalado
          ? 'Instalação reproduzida. O script dev pode usar o pacote agora.'
          : 'O manifesto exige 2.0.0. A trava ainda fixa 1.0.0. Recupere o par de arquivos aprovado na revisão.',
      );
    });
    p.botao('Restaurar trava aprovada', () => {
      if (!conferiu) return p.mostrar('Veja primeiro o diagnóstico da instalação.');
      trava = 2;
      instalado = false;
      painel('Trava restaurada da revisão');
      p.mostrar('A lista agora coincide. Confira se a pasta de dependências já mudou.');
    });
    p.botao('npm run dev', () => {
      painel(instalado ? 'CINE · sábado às 19h' : 'Pacote letreiro ausente');
      p.mostrar(
        instalado
          ? 'O script encontrou a versão instalada. Só compartilhar o manifesto não preparava a máquina.'
          : 'O script existe, mas falta instalar o pacote.',
        instalado,
      );
    });
  },
  'web-next': (p) => {
    const tela = monitor(p);
    p.falar(
      'O protótipo em Next.js usa o App Router. Dentro de app, cada pasta acrescenta um pedaço ao endereço. Abra a página de horários para ver a regra.',
      'Publique a sala azul no protótipo',
    );
    let viu = false;
    tela('app/\n  layout.js\n  horarios/page.js\n  salas/azul/  (vazia)');
    p.botao('Visitar /horarios', () => {
      viu = true;
      tela('app/horarios/page.js → /horarios\nCINE · 19h e 21h\n\nNovo pedido → /salas/azul');
      p.mostrar(
        'A pasta dá nome à rota. page.js fornece a página. Mantenha as duas pastas do novo endereço.',
      );
    });
    linha(p, 'Onde salvar o componente Sala?', 'app/', (s) => {
      if (!viu) return p.mostrar('Abra a rota de horários para comparar o caminho no disco.');
      const ok = /^\/?app\/salas\/azul\/page\.(js|jsx|tsx)$/.test(s);
      tela(s + '\nGET /salas/azul → ' + (ok ? '200 · Sala azul' : '404'), ok);
      p.mostrar(
        ok
          ? 'O layout manteve o nome do cinema e a nova página mostra a sala.'
          : s.includes('index')
            ? 'No App Router, o arquivo da página se chama page.js.'
            : 'Compare com app/horarios/page.js e siga os dois segmentos da URL.',
        ok,
      );
    });
  },
  'web-ramo': (p) => {
    const tela = monitor(p);
    p.falar(
      'A versão de sábado está em main. Uma branch dá outro nome ao mesmo ponto de partida. Experimente preparar domingo e volte para checar o que ficou em main.',
      'Crie uma prévia sem alterar sábado',
    );
    let ramo = 'main',
      existe = false,
      domingo = false;
    function ver() {
      tela(
        'main ─── ● sábado' +
          (existe ? '\n         └─ ' + (domingo ? '● domingo' : '● sábado') + '  ensaio' : '') +
          '\n\nAtiva · ' +
          ramo +
          '\nPrévia · ' +
          (ramo === 'ensaio' && domingo ? 'domingo' : 'sábado'),
        domingo && ramo === 'main',
      );
    }
    ver();
    p.botao('Criar e abrir ensaio', () => {
      ramo = 'ensaio';
      existe = true;
      ver();
      p.mostrar('git switch -c ensaio abriu uma branch. As duas ainda mostram sábado.');
    });
    p.botao('Registrar domingo', () => {
      if (ramo === 'main')
        return p.mostrar('A linha ativa ainda é a oficial. Registre a ideia em uma branch separada.');
      domingo = true;
      ver();
      p.mostrar('O commit avançou só ensaio. Confira o conteúdo da linha oficial.');
    });
    p.botao('Abrir main', () => {
      ramo = 'main';
      ver();
      p.mostrar(
        domingo
          ? 'main continua em sábado. O ensaio ficou guardado na outra branch.'
          : 'Ainda não há uma prévia de domingo para comparar.',
        domingo,
      );
    });
  },
  'web-conflito': (p) => {
    const tela = monitor(p);
    p.falar(
      'O aviso da chuva trocou a praça pelo salão. A programação oficial adiou a sessão. Compare as alterações da mesma linha antes de editar a versão final.',
      'Conserve a sala e o novo horário',
    );
    let rodada = 0;
    tela('Base · Praça 19h\n<<<<<<< main\nPraça 20h\n=======\nSalão 19h\n>>>>>>> chuva');
    const i = linha(p, 'Linha depois da revisão', 'Praça 19h', (s) => {
      const ok = rodada ? /^jardim\s+18h$/i.test(s) : /^sal[aã]o\s+20h$/i.test(s);
      if (!ok)
        return p.mostrar(
          'Compare cada lado com a base. Guarde o lugar que mudou e a hora que mudou. Digite lugar e hora separados por espaço.',
        );
      if (!rodada++) {
        i.value = '';
        tela('Base · Pátio 21h\n<<<<<<< main\nJardim 21h\n=======\nPátio 18h\n>>>>>>> matinê');
        return p.mostrar(
          'Salão 20h preserva as duas alterações. Na matinê os autores trocaram de papel. Resolva a nova linha.',
        );
      }
      tela('Jardim 18h\nSem marcadores · pronto para git add', true);
      p.mostrar(
        'A matinê manteve as duas correções. Agora é possível revisar o diff e registrar a união.',
        true,
      );
    });
  },
  'web-vercel': (p) => {
    const tela = monitor(p);
    p.falar(
      'Nina tem uma conta no GitHub com dois projetos. A Vercel precisa de acesso ao projeto certo. Abra a importação simulada para ver quais arquivos estão em cada um.',
      'Prepare a primeira publicação',
    );
    let repo = '',
      saida = '';
    tela('GitHub · nina\n2 repositórios\nVercel · aguardando conexão');
    const entrar = p.botao('Conectar GitHub de Nina', () => {
      entrar.remove();
      tela('nina/ensaios\n  notas.md\nnina/cinema-na-praca\n  README.md\n  public/index.html');
      p.mostrar(
        'Na sua conta, use a entrada do GitHub em vercel.com/signup. Aqui escolha o projeto da página e informe a pasta que contém index.html.',
      );
      for (const nome of ['ensaios', 'cinema-na-praca'])
        p.botao('Importar ' + nome, () => {
          repo = nome;
          p.mostrar('Raiz do repositório ' + nome + ' selecionada. Confira a pasta de saída.');
        });
      p.campo('Pasta de saída a partir da raiz', '', (v) => {
        saida = v.trim().replace(/^\.\//, '').replace(/\/$/, '');
        p.mostrar('Confira a prévia antes de publicar.');
      });
      p.botao('Conferir prévia', () => {
        const ok = repo === 'cinema-na-praca' && saida === 'public';
        if (ok) tela('nina/cinema-na-praca\npublic/index.html → /\nPrévia pronta', true);
        p.mostrar(
          ok
            ? 'A raiz pública mostra o cartaz. A simulação não criou conta nem publicou arquivos.'
            : repo !== 'cinema-na-praca'
              ? 'Procure o repositório que tem index.html.'
              : 'Informe a pasta que contém index.html, sem o nome do arquivo.',
          ok,
        );
      });
    });
  },
  'web-metodos': (p) => {
    const tela = monitor(p);
    planoSala(p);
    p.falar(
      'A recepção precisa consultar as vagas antes de reservar. GET lê a disponibilidade. POST envia o pedido de um lugar. Observe a diferença ao repetir cada operação.',
      'Faça uma reserva e confira o saldo',
    );
    let vagas = 2,
      viu = false;
    function ler(msg: string) {
      p.plano.lugares = 12 - vagas;
      tela(msg + '\nRecibos emitidos · ' + (2 - vagas), vagas === 1);
    }
    ler('Painel ainda sem consulta');
    p.botao('GET /vagas', () => {
      ler('200 · ' + vagas + ' vaga(s)');
      viu = true;
      p.mostrar(
        vagas === 1
          ? 'A nova leitura confirmou uma vaga e um recibo. Repetir GET mantém o saldo.'
          : vagas
            ? 'A consulta não ocupou cadeira. Registre o pedido de uma pessoa.'
            : 'Foram feitas duas reservas. Recomece para emitir só uma.',
        vagas === 1,
      );
    });
    p.botao('POST /reservas', () => {
      if (!viu) return p.mostrar('Consulte primeiro a capacidade inicial.');
      if (!vagas) return p.mostrar('Não há vagas. Recomece o ensaio.');
      vagas--;
      ler('201 · reserva criada');
      p.mostrar('Foi emitido um recibo. Consulte o painel sem fazer outra reserva.');
    });
  },
  'web-modelo': (p) => {
    const tela = monitor(p);
    planoSala(p);
    p.falar(
      'Dois ingressos dizem O avião de papel. O código da sessão identifica qual fileira abrir. Consulte a programação antes de ligar a reserva ao horário.',
      'Vincule a reserva das 21h',
    );
    let segunda = false;
    tela('Ingresso A · 21h\nSessão ainda sem vínculo');
    p.botao('Consultar sessões', () => {
      tela(
        segunda ? 'ID 31 · 20h\nID 54 · 17h\nIngresso B · 17h' : 'ID 14 · 19h\nID 28 · 21h\nIngresso A · 21h',
      );
      p.mostrar('A reserva guarda o ID. O horário pode mudar sem que a relação se perca.');
    });
    const i = linha(p, 'sessao_id da reserva', '', (s) => {
      if (s !== (segunda ? '54' : '28'))
        return p.mostrar('O ID aponta para uma linha, não para o horário. Consulte as sessões.');
      if (!segunda) {
        segunda = true;
        i.value = '';
        p.plano.lugares = 1;
        tela('A → 28 · sessão adiada para 22h\nB · 17h · outra sala');
        return p.mostrar('A acompanhou o novo horário pelo ID 28. Consulte a grade da outra sala e ligue B.');
      }
      p.plano.lugares = 2;
      tela('A → 28 · 22h\nB → 54 · 17h', true);
      p.mostrar('Duas linhas diferentes, mesmo filme. A troca de horário preservou o vínculo.', true);
    });
  },
  'web-sql': (p) => {
    const tela = monitor(p);
    planoSala(p);
    p.falar(
      'A portaria recebeu uma lista de pedidos. Cada linha pode representar mais de uma pessoa. Execute a consulta e compare o resultado com a coluna de lugares.',
      'Conte os lugares confirmados da sessão 7',
    );
    let coluna = 'COUNT(*)',
      filtro = false,
      sala = false;
    function ler() {
      const linhas = [
        [7, 3, 1],
        [7, 2, 1],
        [7, 4, 0],
        [9, 1, 1],
      ].filter(([id, , ok]) => (!filtro || ok) && (!sala || id === 7));
      const n = coluna === 'COUNT(*)' ? linhas.length : linhas.reduce((n, a) => n + a[1], 0);
      p.plano.lugares = n;
      const ok = filtro && sala && coluna !== 'COUNT(*)';
      tela(
        'sessão  lugares  estado\n' +
          linhas
            .map(([i, q, e]) => i + '       ' + q + '        ' + (e ? 'confirmada' : 'cancelada'))
            .join('\n') +
          '\n\nSELECT ' +
          coluna +
          ' FROM reservas' +
          (sala ? '\nWHERE sessao_id = 7' : '') +
          (filtro ? (sala ? ' AND' : '\nWHERE') + " estado = 'confirmada'" : '') +
          '\n→ ' +
          n,
        ok,
      );
      p.mostrar(
        ok
          ? 'Duas reservas confirmadas ocupam cinco lugares. A sala mostra a soma.'
          : !sala
            ? 'Há mais de uma sessão na lista. Restrinja a consulta à sala pedida.'
            : !filtro
              ? 'O cancelamento ainda entra no cálculo.'
              : 'COUNT conta pedidos. Que coluna registra as pessoas?',
        ok,
      );
    }
    ler();
    p.botao('Alternar COUNT e SUM', () => {
      coluna = coluna === 'COUNT(*)' ? 'SUM(lugares)' : 'COUNT(*)';
      ler();
    });
    p.botao('Alternar sessão 7', () => {
      sala = !sala;
      ler();
    });
    p.botao('Alternar só confirmadas', () => {
      filtro = !filtro;
      ler();
    });
  },
  'web-transacao': (p) => {
    const tela = monitor(p);
    planoSala(p);
    p.plano.lugares = 11;
    p.falar(
      'A última cadeira foi descontada quando a impressora falhou. Uma transação mantém as alterações provisórias até a confirmação. Reproduza a falha e recupere a venda.',
      'Termine com uma cadeira vendida e um recibo',
    );
    let tentou = false,
      aberta = false,
      recibo = false;
    function ver() {
      tela(
        'Confirmado · 1 vaga · 0 recibos\n' +
          (aberta ? 'Provisório · 0 vagas · ' + Number(recibo) + ' recibo' : 'Nenhuma transação aberta'),
      );
      p.plano.lugares = aberta ? 12 : 11;
    }
    ver();
    p.botao('BEGIN e descontar', () => {
      if (aberta) return p.mostrar('Conclua a transação atual.');
      aberta = true;
      recibo = tentou;
      ver();
      p.mostrar(
        recibo
          ? 'A nova tentativa gravou o recibo. Compare os registros antes de confirmar.'
          : 'Falha ao emitir. ROLLBACK descarta o desconto provisório. COMMIT tornaria o erro permanente.',
      );
    });
    p.botao('ROLLBACK', () => {
      if (!aberta) return p.mostrar('Não há alteração em andamento.');
      tentou = true;
      aberta = false;
      ver();
      p.mostrar('A cadeira voltou. A impressora já está pronta para repetir a venda.');
    });
    p.botao('COMMIT', () => {
      if (!aberta || !recibo)
        return p.mostrar(
          'A simulação impediu uma confirmação sem recibo. Desfaça a transação com falha e tente novamente.',
        );
      p.comandos.replaceChildren();
      tela('Confirmado · 0 vagas · 1 recibo', true);
      p.mostrar('Desconto e recibo foram confirmados juntos.', true);
    });
  },
  'web-integracao': (p) => {
    const tela = monitor(p);
    planoSala(p);
    p.falar(
      'O site aceitou a última reserva, mas a placa do cinema ainda anuncia vaga. Use o recibo, a resposta do servidor e o visor para localizar o dado antigo.',
      'Reproduza a falha e valide a lotação',
    );
    let vagas = 1,
      painel = 1,
      consultou = false,
      recusou = false;
    function ver(msg: string) {
      p.plano.lugares = 12 - vagas;
      const ok = !painel && recusou && consultou;
      tela(
        'Placa · ' +
          painel +
          ' vaga(s)\nRecibos · ' +
          (1 - vagas) +
          '\nServidor · ' +
          (consultou ? vagas + ' vaga(s)' : '?') +
          '\n' +
          msg,
        ok,
      );
      p.mostrar(
        ok
          ? 'Uma reserva, uma recusa, zero vagas. A placa agora coincide com a portaria.'
          : vagas
            ? 'Faça o pedido de teste no primeiro celular.'
            : !consultou
              ? 'O recibo chegou. Consulte o servidor para comparar com a placa.'
              : painel
                ? 'A placa manteve a cópia antiga. Atualize a leitura.'
                : 'Faça um segundo pedido. Uma sala cheia precisa recusar sem criar recibo.',
        ok,
      );
    }
    ver('Ensaio aberto');
    p.botao('Reservar pelo celular', () => {
      if (vagas) {
        vagas = 0;
        consultou = false;
        ver('201 · recibo A');
      } else {
        recusou = true;
        ver('409 · lotado');
      }
    });
    p.botao('Consultar a API', () => {
      consultou = true;
      ver('GET /vagas');
    });
    p.botao('Sincronizar placa', () => {
      if (consultou) painel = vagas;
      ver(consultou ? 'Placa atualizada' : 'Falta consultar');
    });
  },
};
function planoSala(p: Palco) {
  p.plano.lugar = 'sala';
  p.plano.luz = true;
  p.plano.faixa = 'PORTARIA';
}
