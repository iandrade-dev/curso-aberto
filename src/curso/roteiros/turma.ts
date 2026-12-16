import { buscarProgresso, concluirNaConta, visitante } from '../../scripts/curso-conta';
import { retrato } from '../../scripts/nina';
import type { Aula } from '../../data/curso';
import { desenharSala } from './sala';
import './turma.css';

const interesses = [
  {
    tema: 'Desenhos',
    meta: 'mostrar meus desenhos',
    nome: 'Lia',
    fala: 'Desenho no caderno. Quero reunir minhas ilustrações num lugar que meus amigos possam visitar.',
    gancho: 'Também quero mostrar meus desenhos.',
    pergunta: 'Qual desenho você colocaria primeiro?',
    volta: 'Um retrato do meu cachorro! E você, o que gosta de desenhar?',
  },
  {
    tema: 'Receitas',
    meta: 'guardar receitas da família',
    nome: 'Rui',
    fala: 'Minha avó me ensinou a fazer pão. Quero guardar o passo a passo dos pratos dela para meus irmãos.',
    gancho: 'Também quero reunir receitas da família.',
    pergunta: 'Qual prato da sua família vai abrir a página?',
    volta: 'O pão de domingo. Você também aprendeu a cozinhar com alguém da família?',
  },
  {
    tema: 'Música',
    meta: 'divulgar shows',
    nome: 'Jo',
    fala: 'Toco numa banda. Queria uma página onde as pessoas pudessem ver as datas das nossas apresentações.',
    gancho: 'Também quero divulgar shows.',
    pergunta: 'Quando vai ser a próxima apresentação?',
    volta: 'Sábado, na praça! Você também toca ou ajuda a organizar?',
  },
];
const começos = [
  'Estou começando do zero.',
  'Já tentei aprender por conta própria.',
  'Tenho curiosidade sobre como os sites funcionam.',
];
function el<K extends keyof HTMLElementTagNameMap>(tag: K, texto = '', classe = '') {
  const n = document.createElement(tag);
  n.className = classe;
  n.textContent = texto;
  return n;
}
function botao(texto: string, executar: () => void, classe = '') {
  const b = el('button', texto, classe);
  b.type = 'button';
  b.onclick = executar;
  return b;
}
export function montarTurma(root: HTMLElement, aula: Pick<Aula, 'id' | 'sources'>, usuario: string) {
  const mural = el('div', '', 'roteiro turma'),
    sala = el('section', '', 'trabalho'),
    guia = el('div', '', 'guia-nina'),
    retratoNina = el('canvas'),
    fala = el('div'),
    titulo = el('strong'),
    frase = el('p');
  retratoNina.width = retratoNina.height = 14;
  retratoNina.setAttribute('aria-hidden', 'true');
  retrato(retratoNina, 1);
  fala.append(titulo, frase);
  guia.append(retratoNina, fala);
  guia.tabIndex = -1;
  const cena = el('div', '', 'sala-turma'),
    arte = el('canvas'),
    lugares = el('div', '', 'lugares'),
    quadro = el('div', '', 'mensagens'),
    rodape = el('div', '', 'pe-turma');
  arte.setAttribute('aria-hidden', 'true');
  cena.append(arte, lugares);
  quadro.setAttribute('aria-live', 'polite');
  sala.append(guia, cena, quadro, rodape);
  const fontes = el('details', '', 'guia');
  fontes.append(el('summary', 'Leituras sobre participar de uma comunidade'));
  for (const s of aula.sources) {
    const link = el('a', s.label);
    link.href = s.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    fontes.append(link, el('p', s.note));
  }
  const caderno = el('a', 'Caderno da aula');
  caderno.href = '?modo=texto';
  mural.append(sala, fontes, caderno);
  root.replaceChildren(mural);
  let etapa = 0,
    inicio = 0,
    tema = 0,
    pessoa = -1,
    ativa = true,
    salvando = false;
  const nome = interesses.map((a) => a.nome);
  const apresentacao = () =>
    'Oi, turma! ' + começos[inicio] + ' Quero criar um site para ' + interesses[tema].meta + '.';
  const resposta = () =>
    'Oi, ' + interesses[tema].nome + '! ' + interesses[tema].gancho + ' ' + interesses[tema].pergunta;
  function mensagem(autor: string, conteudo: string, eu = false) {
    const linha = el('div', '', eu ? 'recado meu' : 'recado');
    linha.append(el('strong', autor), el('p', conteudo));
    quadro.append(linha);
  }
  function acao(texto: string, destino: number) {
    quadro.append(botao(texto, () => abrir(destino), 'principal'));
  }
  function montarLugares() {
    lugares.replaceChildren();
    const grupo = etapa < 6 ? ['Lia', 'Nina', 'Jo'] : nome;
    grupo.forEach((nome, i) => {
      if (etapa === 1 && i === 0) {
        const b = botao('Lia', () => abrir(2));
        b.setAttribute('aria-label', 'Ver como a Nina responde à Lia');
        lugares.append(b);
      } else if (etapa === 6) {
        const b = botao(nome, () => {
          pessoa = i;
          abrir(6);
        });
        b.setAttribute('aria-pressed', String(i === pessoa));
        b.setAttribute('aria-label', 'Ler apresentação de ' + nome);
        lugares.append(b);
      } else lugares.append(el('span', nome));
    });
    desenharSala(arte, etapa === 1 || etapa === 2 ? 0 : etapa < 6 ? 1 : pessoa, etapa < 6);
  }
  function abrir(n: number) {
    etapa = n;
    quadro.replaceChildren();
    rodape.replaceChildren(el('small', 'Treino com personagens fictícios · Nada é publicado.'));
    montarLugares();
    titulo.textContent =
      n < 3
        ? 'Nina · Boas-vindas'
        : n < 6
          ? 'Nina · Sua apresentação'
          : n < 9
            ? 'Nina · Desafio final'
            : 'Nina · Conversa iniciada';
    if (n > 0 && n < 9)
      rodape.append(
        botao('Voltar', () => {
          if (n === 6) pessoa = -1;
          abrir(n - 1);
        }),
      );
    const alvo = interesses[tema];
    if (n === 0) {
      frase.textContent =
        'Boas-vindas! Aqui você vai aprender a criar sites, como as páginas que abre no celular. Pode chegar sem saber programar. Vamos nos apresentar?';
      mensagem('Nina', 'Oi, turma! Sou a Nina.');
      quadro.append(
        el(
          'p',
          'Vou contar o que quero fazer. Assim, alguém pode descobrir que tem o mesmo interesse.',
          'pista',
        ),
      );
      acao('Ver o que a Nina quer criar', 1);
    } else if (n === 1) {
      frase.textContent =
        'Acrescentei uma ideia à minha apresentação. A Lia percebeu que temos algo em comum. Veja se você encontra esse detalhe na conversa.';
      mensagem('Nina', 'Oi, turma! Sou a Nina. Quero criar um site com fotos das ruas do meu bairro.');
      mensagem('Lia', 'Eu também fotografo a cidade! Gosto das fachadas antigas.');
      quadro.append(el('p', 'Toque na Lia na sala para ver como eu respondo.', 'pista'));
    } else if (n === 2) {
      frase.textContent =
        'Primeiro eu mostro que li a mensagem da Lia. Depois faço uma pergunta sobre o que ela contou. Assim ela tem por onde continuar.';
      mensagem('Lia', 'Eu também fotografo a cidade! Gosto das fachadas antigas.');
      mensagem(
        'Nina',
        'Lia, eu também adoro as fachadas antigas! Qual prédio você mais gosta de fotografar?',
        true,
      );
      mensagem('Lia', 'O cinema da praça. Ainda tem as letras de quando minha mãe era criança.');
      acao('Montar minha apresentação', 3);
    } else if (n === 3) {
      frase.textContent =
        'Vamos montar uma mensagem curta. Escolha uma frase que combine com seu momento ou experimente um exemplo. Você pode trocar depois.';
      mensagem('Seu rascunho', 'Oi, turma!', true);
      começos.forEach((s, i) =>
        quadro.append(
          botao(s, () => {
            inicio = i;
            abrir(4);
          }),
        ),
      );
    } else if (n === 4) {
      frase.textContent =
        'Agora acrescente algo que você gostaria de fazer com um site. Escolha um dos exemplos para ver como fica a frase inteira.';
      mensagem('Seu rascunho', 'Oi, turma! ' + começos[inicio], true);
      [2, 0, 1].forEach((i) =>
        quadro.append(
          botao('Quero ' + interesses[i].meta, () => {
            tema = i;
            abrir(5);
          }),
        ),
      );
    } else if (n === 5) {
      frase.textContent =
        'Você contou de onde está partindo e o que quer criar. Agora procure alguém com um interesse parecido. A pessoa pode usar palavras diferentes das suas.';
      mensagem('Sua apresentação', apresentacao(), true);
      quadro.append(botao('Trocar meu exemplo', () => abrir(3)));
      acao('Abrir o mural da turma', 6);
    } else if (n === 6) {
      frase.textContent =
        'Você escreveu “Quero criar um site para ' +
        alvo.meta +
        '”. Encontre alguém com um interesse em comum.';
      if (pessoa < 0)
        quadro.append(el('p', 'Escolha uma pessoa na sala para abrir a mensagem dela.', 'pista'));
      else {
        const colega = interesses[pessoa];
        mensagem(colega.nome, colega.fala);
        const pista = el('p', '', 'pista');
        pista.setAttribute('role', 'status');
        quadro.append(
          botao(
            'Responder a ' + colega.nome,
            () => {
              if (pessoa !== tema) {
                pista.textContent =
                  colega.nome +
                  ' fala de ' +
                  colega.tema.toLowerCase() +
                  '. Seu tema é ' +
                  alvo.tema.toLowerCase() +
                  '. Leia outra apresentação na sala.';
                return;
              }
              abrir(7);
            },
            'principal',
          ),
          pista,
        );
      }
    } else if (n === 7) {
      frase.textContent =
        'Sua resposta já conta o que vocês têm em comum. Qual pergunta dá espaço para ' +
        alvo.nome +
        ' falar mais sobre a própria ideia?';
      mensagem(alvo.nome, alvo.fala);
      mensagem('Seu rascunho', 'Oi, ' + alvo.nome + '! ' + alvo.gancho, true);
      const pista = el('p', '', 'pista');
      pista.setAttribute('role', 'status');
      [1, 2, 0].forEach((i) =>
        quadro.append(
          botao(interesses[i].pergunta, () => {
            if (i === tema) abrir(8);
            else
              pista.textContent =
                'Essa pergunta muda o assunto para ' +
                interesses[i].tema.toLowerCase() +
                '. Volte à mensagem de ' +
                alvo.nome +
                ' e procure o que essa pessoa quer mostrar.';
          }),
        ),
      );
      quadro.append(pista);
    } else if (n === 8) {
      frase.textContent =
        'Veja como ficou a conversa. Sua resposta retoma o que a outra pessoa escreveu e abre espaço para ela contar mais.';
      mensagem(alvo.nome, alvo.fala);
      mensagem('Você', resposta(), true);
      mensagem(alvo.nome, alvo.volta);
      const erro = el('p');
      erro.setAttribute('role', 'alert');
      quadro.append(
        botao(
          'Concluir aula e ver meu progresso',
          async () => {
            if (salvando) return;
            salvando = true;
            sala.inert = true;
            try {
              const antes = await buscarProgresso(usuario);
              if (!ativa) return;
              const saldo = await concluirNaConta(aula.id, usuario);
              if (!ativa) return;
              abrir(9);
              frase.textContent = antes?.completed.includes(aula.id)
                ? 'Você já tinha concluído esta aula. Sua revisão foi registrada.'
                : 'Você concluiu sua primeira conversa e ganhou 10 moedas.';
              quadro.prepend(
                el(
                  'strong',
                  'Saldo de ' +
                    saldo.coins +
                    ' moedas' +
                    (usuario === visitante ? ' neste navegador.' : ' na sua conta.'),
                ),
              );
            } catch {
              erro.textContent = 'Não foi possível salvar. Confira sua conexão e tente novamente.';
            } finally {
              salvando = false;
              sala.inert = false;
              if (ativa) guia.focus();
            }
          },
          'principal',
        ),
        erro,
      );
    } else {
      quadro.classList.add('fecho');
      const label = el('label', 'Sua apresentação · edite se quiser');
      const texto = el('textarea');
      texto.value = apresentacao();
      texto.rows = 3;
      texto.maxLength = 500;
      texto.autocomplete = 'off';
      label.append(texto);
      quadro.append(label);
      quadro.append(
        el(
          'p',
          'Para conversar com uma pessoa de verdade, adapte a mensagem ao seu jeito e compartilhe se quiser em um grupo de estudos. Leia o que alguém contou antes de responder.',
        ),
      );
      const copiar = botao('Copiar minha apresentação', async () => {
        try {
          await navigator.clipboard.writeText(texto.value);
          copiar.textContent = 'Apresentação copiada';
        } catch {
          texto.focus();
          texto.select();
          copiar.textContent = 'Copie a seleção no seu dispositivo';
        }
      });
      texto.oninput = () => {
        copiar.disabled = !texto.value.trim();
        copiar.textContent = 'Copiar minha apresentação';
      };
      const proxima = root.closest('article')!.querySelector<HTMLAnchorElement>('[data-proxima-aula]')!;
      const link = el('a', 'Próxima aula →');
      link.href = proxima.href;
      quadro.append(
        copiar,
        link,
        botao('Praticar de novo', () => {
          quadro.classList.remove('fecho');
          pessoa = -1;
          abrir(0);
        }),
      );
    }
    if (n === 0 && !root.offsetWidth) return;
    if (n !== 6 || pessoa === -1) {
      guia.focus({ preventScroll: true });
      if (guia.getBoundingClientRect().top < 0) guia.scrollIntoView({ block: 'start' });
    } else {
      const b = lugares.querySelectorAll('button')[pessoa];
      b.focus({ preventScroll: true });
    }
  }
  abrir(0);
  return () => {
    ativa = false;
    root.replaceChildren();
  };
}
