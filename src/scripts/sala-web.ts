import type { Quadro } from './projecao';
import type { Aula } from '../data/curso';
type Resposta = { quadro: Quadro; dica: string; pronto: boolean };
type Ensaio = {
  historia: string;
  titulo: string;
  controles: string;
  agir: (acao: string, valor: string) => Resposta;
};
const botao = (nome: string, t: string) =>
  `<button type="button" class="sec" data-experimento="${nome}">${t}</button>`;
const campo = (nome: string, t: string, v: string) =>
  `<label>${t}<input type="text" autocomplete="off" maxlength="32" data-experimento="${nome}" value="${v}"></label>`;
const chave = (nome: string, t: string) =>
  `<label><input type="checkbox" data-experimento="${nome}">${t}</label>`;
const resposta = (quadro: Quadro, dica: string, pronto = false) => ({ quadro, dica, pronto });
const salas: Record<string, () => Ensaio> = {
  'web-versoes': () => {
    let editor = false,
      copia = false;
    return {
      historia:
        'A cabine ficou sem internet no último ensaio. Hoje vamos trazer o projeto do GitHub para o computador enquanto há conexão. Clonar cria uma cópia com o histórico. A original continua lá.',
      titulo: 'Abra o README na máquina da cabine.',
      controles:
        botao('git', 'Clonar com Git') +
        botao('editor', 'Abrir no VS Code') +
        botao('node', 'Ligar com Node.js'),
      agir(a) {
        if (a === 'git') {
          copia = true;
        }
        if (a === 'editor') editor = copia;

        return resposta(
          {
            tipo: 'clone',
            rotulos: ['GitHub', 'Computador', 'VS Code'],
            valores: ['README.md', copia ? 'cópia local' : '—', editor ? 'README.md' : '—'],
            ...(a === 'git' ? { origem: 0, destino: 1 } : editor ? { origem: 1, destino: 2 } : {}),
          },
          a === 'node'
            ? 'O Node.js executa programas. Vamos usá-lo quando houver um servidor para ligar. Por enquanto só temos o README.'
            : editor
              ? 'O editor abriu o arquivo da cópia. O Git trouxe o histórico e o VS Code mostra o conteúdo.'
              : copia
                ? 'Agora há duas cópias. O README apresenta o projeto. Abra a pasta no editor para ler esse arquivo.'
                : a === 'editor'
                  ? 'O editor não encontrou a pasta. Use o Git para trazer o projeto.'
                  : 'O Git é a ferramenta que busca os arquivos e as versões anteriores. Veja o que chega ao clonar.',
          editor && a !== 'node',
        );
      },
    };
  },
  'web-cartaz': () => {
    let nome = 'Sem título',
      escuro = false,
      local = false;
    return {
      historia:
        'Davi apagou as luzes e o fundo branco do cartaz iluminou a praça inteira. Ele pediu uma versão escura de “O avião de papel” que mostre o local quando alguém tocar no botão.',
      titulo: 'Edite o cartaz no telão.',
      controles:
        campo('html', 'HTML · título dentro de <code>&lt;h1&gt;</code>', nome) +
        chave('css', 'CSS · fundo escuro') +
        botao('js', 'Onde assistir?'),
      agir(a, v) {
        if (a === 'html') nome = v;
        if (a === 'css') escuro = v === 'sim';
        if (a === 'js') local = !local;
        const certo = nome.trim().toLowerCase() === 'o avião de papel';
        return resposta(
          {
            tipo: 'cartaz',
            rotulos: [],
            valores: [nome, 'Sábado · 19h', local ? 'Praça da Biblioteca' : ''],
            aceso: escuro,
          },
          !certo
            ? 'O HTML guarda o conteúdo. Substitua “Sem título” pelo nome do filme e observe o telão.'
            : !escuro
              ? 'O título já está no lugar. O CSS muda a aparência sem reescrever as palavras.'
              : !local
                ? 'Agora toque em “Onde assistir?”. O JavaScript vai reagir ao clique.'
                : 'O botão revelou o local. Clique outra vez para esconder e compare o que cada camada controla.',
          certo && escuro && local,
        );
      },
    };
  },
  'web-requisicao': () => {
    let ligado = true,
      rota = '/sala',
      resultado = '',
      viu404 = false;
    return {
      historia:
        'O cartaz abriu ontem. Hoje o Davi tentou o endereço que anotou e viu um 404. Antes de reiniciar o computador, vamos descobrir se alguém respondeu ao pedido.',
      titulo: 'Investigue /sala e encontre o cartaz.',
      controles:
        campo('rota', 'Endereço depois de localhost:3000', rota) +
        botao('pedir', 'Fazer pedido') +
        chave('parar', 'Parar o servidor'),
      agir(a, v) {
        if (a === 'rota') {
          rota = v.trim();
          resultado = '';
        }
        if (a === 'parar') {
          ligado = v !== 'sim';
          resultado = '';
        }
        if (a === 'pedir') {
          resultado = !ligado ? 'Sem conexão' : rota === '/' || rota === '/index.html' ? '200' : '404';
          if (resultado === '404' && rota === '/sala') viu404 = true;
        }
        return resposta(
          {
            tipo: 'http',
            rotulos: ['Navegador', 'Servidor'],
            valores: [resultado || rota, ligado ? 'porta 3000' : 'parado'],
            ...(resultado ? { origem: 0, destino: 1, volta: ligado } : {}),
          },
          !ligado
            ? 'Desligado, o servidor nem consegue enviar um 404. Ligue de novo e repita o pedido.'
            : !viu404
              ? 'Peça /sala como o Davi. Veja se o envelope volta.'
              : resultado === '200'
                ? '200 significa que o servidor entregou o cartaz. O problema era o caminho anotado.'
                : resultado === '404'
                  ? 'O 404 veio do servidor. Ele está ligado, mas esse caminho não existe. Tente só a barra /, a página inicial.'
                  : 'Faça o pedido e compare a resposta com o 404.',
          viu404 && resultado === '200',
        );
      },
    };
  },
  'web-commit': () => {
    let selecionado = false,
      salvo = false,
      enviado = false;
    return {
      historia:
        'Amanhã o horário pode mudar. Antes disso, quero guardar o cartaz de hoje para a equipe conseguir recuperar esta versão no GitHub. Salvar no editor ainda deixa o arquivo só aqui.',
      titulo: 'Leve a versão das 19h até o GitHub.',
      controles:
        botao('add', 'git add · selecionar cartaz') +
        botao('commit', 'git commit · registrar') +
        botao('push', 'git push · enviar'),
      agir(a) {
        if (a === 'add') selecionado = true;
        if (a === 'commit' && selecionado) salvo = true;
        if (a === 'push' && salvo) enviado = true;
        return resposta(
          {
            tipo: 'git',
            rotulos: ['Seleção', 'Commit', 'GitHub'],
            valores: [
              selecionado && !salvo ? 'cartaz' : '—',
              salvo ? '19h' : '—',
              enviado ? '19h' : 'README',
            ],
            ...(a === 'commit' && salvo
              ? { origem: 0, destino: 1 }
              : a === 'push' && enviado
                ? { origem: 1, destino: 2 }
                : {}),
          },
          enviado
            ? 'A equipe já consegue obter a versão das 19h. Compare o que ficou guardado nas duas máquinas.'
            : salvo
              ? 'O commit é uma versão no histórico deste computador. Use push para enviá-la.'
              : a === 'push'
                ? 'Ainda não existe um novo commit para enviar. Registre o arquivo selecionado primeiro.'
                : selecionado
                  ? 'O próximo commit incluirá o cartaz. Registre essa seleção.'
                  : a === 'commit'
                    ? 'A seleção está vazia. Use add para separar o cartaz.'
                    : 'Use add para escolher o arquivo que fará parte da versão.',
          enviado,
        );
      },
    };
  },
  'web-historico': () => {
    let hora = '19',
      nome = 'Outro filme';
    return {
      historia:
        'Às 19h ainda bate sol na tela. A sessão passou para 20h. Alguém aproveitou a edição e trocou o título sem querer. O histórico ainda guarda “O avião de papel”.',
      titulo: 'Deixe só a troca de hora na comparação.',
      controles:
        campo('hora', 'Novo horário, em horas', hora) +
        botao('restaurar', 'Restaurar título anterior') +
        botao('troca', 'Ver título alterado'),
      agir(a, v) {
        if (a === 'hora') hora = v.trim();
        if (a === 'restaurar') nome = 'O avião de papel';
        if (a === 'troca') nome = 'Outro filme';
        const certo = nome !== 'Outro filme';
        return resposta(
          {
            tipo: 'filme',
            rotulos: ['Título atual', 'Antes', 'Depois'],
            valores: [nome, '19h', hora + 'h'],
            destino: a === 'hora' ? 2 : 0,
          },
          !certo
            ? 'Compare o primeiro quadro com o título guardado. Restaure só o nome, sem desfazer a nova hora.'
            : hora !== '20'
              ? 'O título voltou. Ajuste o último quadro para a hora combinada.'
              : 'A diferença ficou restrita à linha do horário. No Git, diff mostra o que saiu com − e o que entrou com +.',
          certo && hora === '20',
        );
      },
    };
  },
  'web-publicar': () => {
    let pasta = '',
      publicado = false,
      aberto = false;
    return {
      historia:
        'A sessão foi adiada para as 20h. As famílias precisam consultar o cartaz mesmo depois que desligarmos o computador. O GitHub guarda o projeto. A Vercel vai servir uma pasta dele em um endereço público.',
      titulo: 'Publique a pasta do cartaz e confira no celular.',
      controles:
        botao('raiz', 'Projeto inteiro') +
        botao('public', 'Pasta public') +
        botao('deploy', 'Publicar na simulação') +
        botao('celular', 'Abrir sem login'),
      agir(a) {
        if (a === 'public' || a === 'raiz') {
          pasta = a;
          publicado = aberto = false;
        }
        if (a === 'deploy') {
          publicado = pasta === 'public';
          aberto = false;
        }
        if (a === 'celular') aberto = publicado;
        return resposta(
          {
            tipo: 'publicar',
            rotulos: ['GitHub', 'Vercel', 'Celular'],
            valores: [pasta || 'projeto', publicado ? '20h' : '—', aberto ? '20h' : '—'],
            ...(aberto ? { origem: 1, destino: 2 } : publicado ? { origem: 0, destino: 1 } : {}),
          },
          aberto
            ? 'A versão das 20h abriu no celular sem pedir acesso ao repositório. Guarde o endereço público.'
            : publicado
              ? 'O site está no ar. Teste agora como alguém que recebeu o link.'
              : pasta === 'raiz'
                ? 'A raiz inclui o servidor e o README. O index.html está um nível abaixo, em public.'
                : pasta === 'public'
                  ? 'Só o conteúdo de public será servido. Publique para criar a cópia na Vercel.'
                  : 'Escolha onde está index.html. O endereço do GitHub mostra os arquivos do projeto.',
          aberto,
        );
      },
    };
  },
};
export function abrirSala(
  root: HTMLElement,
  aula: Pick<Aula, 'id' | 'sections'>,
  animar: (q: Quadro) => void,
) {
  const sala = salas[aula.id]();
  root.innerHTML = `<div class="bib-fala"><canvas width="14" height="14" data-nina aria-hidden="true"></canvas><p tabindex="-1"><strong>Nina</strong> · ${sala.historia}</p></div>
 <div class="web-grade sala"><div class="web-amostra"><canvas width="360" height="144" data-projecao aria-hidden="true"></canvas><p data-telas></p></div>
 <div class="web-tarefa"><small>Cinema na Praça · Simulação</small><h2>${sala.titulo}</h2>
 <div class="ferramentas">${sala.controles}</div><p role="status"></p>
 <button type="button" data-acao="resultado" hidden>Praticar no projeto →</button></div></div>
 <div class="bib-rodape"><button type="button" class="sec" data-acao="guia">Abrir passo a passo</button><button type="button" class="sec" data-acao="pausa">${root.dataset.pausa === 'true' ? 'Animar' : 'Pausar animação'}</button><a href="?modo=texto">Caderno da aula</a></div>`;
  function atualizar(a = '', v = '') {
    const { quadro, dica, pronto } = sala.agir(a, v);
    root.querySelector('[data-telas]')!.textContent = quadro.valores
      .map((s, i) => (quadro.rotulos[i] ? quadro.rotulos[i] + ' · ' : '') + s)
      .filter(Boolean)
      .join('  /  ');
    root.querySelector('[role=status]')!.textContent = dica;
    root.querySelector<HTMLButtonElement>('[data-acao=resultado]')!.hidden = !pronto;
    animar(quadro);
  }
  for (const item of root.querySelectorAll<HTMLInputElement | HTMLButtonElement>('[data-experimento]')) {
    const acao = item.dataset.experimento!;
    if (item instanceof HTMLInputElement)
      item.oninput = () =>
        atualizar(acao, item.type === 'checkbox' ? (item.checked ? 'sim' : '') : item.value);
    else item.onclick = () => atualizar(acao);
  }
  atualizar();
}
