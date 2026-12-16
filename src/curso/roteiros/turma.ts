import { buscarProgresso, concluirNaConta, visitante } from '../../scripts/curso-conta';
import { retrato } from '../../scripts/nina';
import type { Aula } from '../../data/curso';
import { desenharSala, type Cena } from './sala';
import './turma.css';

const interesses = [
  {
    tema: 'Desenhos',
    meta: 'mostrar meus desenhos',
    nome: 'Lia',
    fala: 'Desenho no caderno. Quero reunir minhas ilustrações num lugar que meus amigos possam visitar.',
    gancho: 'Também quero mostrar meus desenhos.',
    pergunta: 'Qual ilustração você mostraria primeiro?',
    volta: 'Um retrato do meu cachorro! E você, o que gosta de desenhar?',
  },
  {
    tema: 'Receitas',
    meta: 'guardar receitas da família',
    nome: 'Rui',
    fala: 'Aprendi a fazer pão com minha avó. Quero guardar o passo a passo dos pratos dela.',
    gancho: 'Também quero reunir receitas da família.',
    pergunta: 'Como se faz o pão da sua avó?',
    volta: 'Ela começa misturando farinha, água e fermento. Quer a receita toda?',
  },
  {
    tema: 'Música',
    meta: 'divulgar shows',
    nome: 'Jo',
    fala: 'Toco numa banda. Quero publicar as datas das nossas apresentações.',
    gancho: 'Também quero divulgar shows.',
    pergunta: 'Qual é a data do próximo show?',
    volta: 'Sábado, na praça! Você também toca ou ajuda a organizar?',
  },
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
  const cena = el('div', '', 'palco-turma'),
    arte = el('canvas'),
    alvos = el('div', '', 'objetos'),
    quadro = el('div', '', 'mensagens'),
    rodape = el('div', '', 'pe-turma');
  arte.width = 240;
  arte.height = 160;
  arte.setAttribute('aria-hidden', 'true');
  const balao = el('div', '', 'balao'),
    cidade = el('div', '', 'bairro');
  balao.setAttribute('role', 'status');
  cidade.append(arte, alvos);
  cena.append(balao, cidade);
  const coluna = el('div', '', 'coluna');
  coluna.append(guia, quadro);
  sala.append(coluna, cena);
  const voltar = botao('← Voltar', () => {
    const ultimo = historico.pop();
    if (ultimo) {
      estado = ultimo;
      render();
    }
  });
  const pausa = botao('', () => {
    movimento = !movimento;
    animar();
  });
  rodape.append(voltar, pausa);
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
  rodape.append(caderno);
  mural.append(sala, rodape, el('small', 'Turma fictícia · Suas mensagens ficam neste navegador.'), fontes);
  root.replaceChildren(mural);
  let estado = { etapa: 0, tema: -1, pessoa: -1 },
    ativa = true,
    salvando = false;
  const historico: (typeof estado)[] = [];
  let fundo: Cena = 'camera',
    destaque = -1,
    movimento = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let relogio = 0,
    passo = 0;
  function pintar() {
    desenharSala(arte, fundo, destaque, passo);
  }
  function animar() {
    clearInterval(relogio);
    mural.classList.toggle('em-movimento', movimento);
    pausa.textContent = movimento ? 'Pausar cena' : 'Animar cena';
    if (movimento)
      relogio = window.setInterval(() => {
        if (!document.hidden && ativa && root.offsetWidth) {
          passo++;
          pintar();
        }
      }, 170);
  }
  function ir(etapa: number, alteracoes: Partial<typeof estado> = {}) {
    historico.push(estado);
    estado = { ...estado, etapa, ...alteracoes };
    render();
  }
  function objeto(nome: string, classe: string, acionar: () => void) {
    const b = botao('', acionar, 'objeto ' + classe);
    b.append(el('span', nome));
    alvos.append(b);
    return b;
  }
  function mensagem(autor: string, conteudo: string, eu = false) {
    const linha = el('div', '', eu ? 'recado meu' : 'recado');
    linha.append(el('strong', autor), el('p', conteudo));
    quadro.append(linha);
  }
  function papel(texto: string, classe = '') {
    const folio = el('div', texto, 'papel ' + classe);
    alvos.append(folio);
    return folio;
  }
  const apresentacao = () => 'Oi! Meu primeiro site vai servir para ' + interesses[estado.tema].meta + '.';
  const trechos = ['minhas ilustrações', 'passo a passo dos pratos dela', 'datas das nossas apresentações'];
  function render(focar = true) {
    const { etapa: n, tema, pessoa } = estado;
    const alvo = interesses[tema];
    voltar.hidden = n === 0 || n === 9;
    quadro.className = 'mensagens';
    quadro.replaceChildren();
    alvos.replaceChildren();
    balao.hidden = ![5, 9, 10].includes(n);
    balao.className = 'balao fala' + pessoa;
    balao.textContent =
      n === 5 ? (pessoa < 0 ? 'Quem tem uma ideia parecida com a sua?' : interesses[pessoa].fala) : '';
    mural.dataset.etapa = String(n);
    const guiaTexto = (nome: string, orientacao: string) => {
      titulo.textContent = nome;
      frase.textContent = orientacao;
    };
    destaque = -1;
    if (n === 0) {
      fundo = 'camera';
      guiaTexto(
        'Boas-vindas à turma!',
        'Sou a Nina. Vamos aprender a criar sites do zero. Para conhecer a turma, vou contar o que gosto de fazer e o que quero criar.',
      );
      mensagem('Nina', 'Oi, turma! Adoro fotografar meu bairro.');
      quadro.append(el('p', 'Toque na câmera para incluir a foto do cinema no meu recado.', 'pista'));
      alvos.append(el('span', 'CINE PRAÇA', 'letreiro'));
      objeto('Fotografar', 'camera', () => ir(1));
    } else if (n === 1) {
      fundo = 'foto';
      guiaTexto('Um detalhe aproxima', 'A Lia viu minha foto do cinema e descobriu que temos algo em comum.');
      mensagem(
        'Nina',
        'Oi, turma! Adoro fotografar meu bairro. Quero criar um site com fotos das ruas daqui.',
      );
      quadro.append(el('p', 'Chegou um recado da Lia. Abra o envelope.', 'pista'));
      const foto = el('canvas', '', 'foto-revelada');
      foto.width = 172;
      foto.height = 94;
      desenharSala(arte, 'foto', -1, passo);
      foto.getContext('2d')!.drawImage(arte, 34, 8, 172, 94, 0, 0, 172, 94);
      foto.setAttribute('role', 'img');
      foto.setAttribute('aria-label', 'Foto do cinema da praça à noite');
      alvos.append(foto, el('span', 'CINE PRAÇA', 'nome-foto'));
      objeto('Ler recado', 'envelope', () => ir(2));
    } else if (n === 2) {
      fundo = 'carta';
      guiaTexto(
        'O que nos aproxima?',
        'A Lia também fotografa a cidade. Vou usar um detalhe que ela contou para puxar conversa.',
      );
      quadro.append(
        el('p', 'Toque em “fachadas antigas” no recado. Veja como a frase vira uma pergunta.', 'pista'),
      );
      const recado = papel('', 'carta');
      recado.append(
        el('strong', 'Lia escreveu'),
        'Também fotografo o bairro! Gosto das ',
        botao('fachadas antigas', () => ir(3), 'trecho'),
        '.',
      );
    } else if (n === 3) {
      fundo = 'cinema';
      guiaTexto(
        'Agora temos uma conversa',
        'Eu mostrei que li o recado e perguntei sobre algo que interessa à Lia.',
      );
      mensagem('Nina', 'Também adoro fachadas antigas! Qual prédio você mais gosta de fotografar?', true);
      mensagem('Lia', 'O cinema da praça! Minha mãe ia lá quando era criança.');
      quadro.append(el('p', 'Abra o caderno para montar sua apresentação.', 'pista'));
      alvos.append(el('span', 'CINE PRAÇA', 'letreiro'));
      objeto('Meu caderno', 'livro', () => ir(4));
    } else if (n === 4) {
      fundo = 'mesa';
      destaque = tema;
      guiaTexto(
        'Seu primeiro recado',
        'Escolha um objeto da bancada. Ele vai completar a frase com uma ideia para o seu site. Você pode trocar antes de enviar.',
      );
      const texto = papel(alvo ? apresentacao() : 'Oi! Meu primeiro site vai servir para…', 'rascunho');
      texto.setAttribute('aria-live', 'polite');
      ['Desenho', 'Receita', 'Música'].forEach((rotulo, i) => {
        const b = objeto(rotulo, 'item pos' + i, () => {
          estado = { ...estado, tema: i };
          render(false);
          alvos.querySelector<HTMLButtonElement>('.pos' + i)?.focus({ preventScroll: true });
        });
        b.setAttribute('aria-pressed', String(i === tema));
      });
      if (alvo) {
        quadro.append(el('p', 'Toque no selo para mandar o recado à turma.', 'pista'));
        objeto('Enviar', 'selo', () => ir(5, { pessoa: -1 }));
      }
    } else if (n === 5) {
      fundo = 'janelas';
      destaque = pessoa;
      guiaTexto(
        'Encontre alguém da turma',
        'Toque nas janelas e procure quem quer fazer um site sobre o mesmo assunto.',
      );
      mensagem('Seu projeto', 'Uma página para ' + alvo.meta + '.', true);
      interesses.forEach((a, i) => {
        const b = objeto(a.nome, 'janela pos' + i, () => {
          estado = { ...estado, pessoa: i };
          render(false);
          alvos.querySelector<HTMLButtonElement>('.pos' + i)?.focus({ preventScroll: true });
        });
        b.setAttribute('aria-label', 'Ler apresentação de ' + a.nome);
        b.setAttribute('aria-pressed', String(i === pessoa));
      });
      if (pessoa >= 0) {
        const colega = interesses[pessoa];

        const pista = el('p', '', 'pista');
        pista.setAttribute('role', 'status');
        quadro.append(pista);
        objeto('Responder a ' + colega.nome, 'destino', () => {
          if (pessoa !== tema) {
            pista.textContent =
              'Aqui o assunto é ' +
              colega.tema.toLowerCase() +
              '. Seu recado fala de ' +
              alvo.tema.toLowerCase() +
              '. Abra outra janela.';
            return;
          }
          ir(6);
        });
      } else alvos.append(el('span', 'Toque em uma janela', 'legenda'));
    } else if (n === 6) {
      fundo = 'carta';
      guiaTexto(
        'Que detalhe merece uma pergunta?',
        'Toque na parte do recado que mostra o que ' +
          alvo.nome +
          ' quer compartilhar. Ela vai entrar na sua resposta.',
      );
      mensagem('Você', 'Oi, ' + alvo.nome + '! ' + alvo.gancho, true);
      const recado = papel('', 'carta');
      const [antes, depois] = alvo.fala.split(trechos[tema]);
      const dica = el('p', '', 'pista');
      dica.setAttribute('role', 'status');
      quadro.append(dica);
      const ponto = antes.indexOf('.') + 1;
      recado.append(
        el('strong', alvo.nome + ' escreveu'),
        botao(
          antes.slice(0, ponto),
          () => {
            dica.textContent =
              'Isso conta um pouco da história de ' + alvo.nome + '. Que conteúdo vai aparecer na página?';
          },
          'trecho',
        ),
        antes.slice(ponto),
        botao(trechos[tema], () => ir(7), 'trecho'),
        depois,
      );
    } else if (n === 7) {
      fundo = 'carta';
      guiaTexto(
        'Confira a sua resposta',
        'Você retomou o interesse em comum e fez uma pergunta sobre a ideia de ' +
          alvo.nome +
          '. Toque no avião de papel para enviar.',
      );
      mensagem(alvo.nome, alvo.fala);
      papel('Oi, ' + alvo.nome + '! ' + alvo.gancho + ' ' + alvo.pergunta, 'escrita');
      objeto('Enviar resposta', 'aviao', () => ir(8));
    } else if (n === 8) {
      fundo = 'janelas';
      destaque = pessoa;
      guiaTexto('Chegou uma resposta!', 'Abra a janela iluminada para ler o que ' + alvo.nome + ' escreveu.');
      mensagem('Você', 'Oi, ' + alvo.nome + '! ' + alvo.gancho + ' ' + alvo.pergunta, true);
      const abrir = objeto(alvo.nome, 'janela pos' + pessoa, () => ir(10));
      abrir.setAttribute('aria-label', 'Abrir resposta de ' + alvo.nome);
      alvos.append(el('span', '', 'voo pos' + pessoa));
      alvos.append(el('span', 'Uma nova mensagem', 'legenda'));
    } else if (n === 10) {
      fundo = 'janelas';
      destaque = tema;
      balao.textContent = alvo.volta;
      alvos.append(el('span', alvo.nome + ' respondeu', 'legenda'));
      guiaTexto(
        'A conversa começou',
        'Da próxima vez que entrar em um grupo, você já sabe como começar. Conte uma ideia sua e pergunte sobre um detalhe da outra pessoa.',
      );
      mensagem('Você', alvo.pergunta, true);
      const erro = el('p');
      erro.setAttribute('role', 'alert');
      quadro.append(
        botao(
          'Concluir aula e ver meu progresso',
          async () => {
            if (salvando) return;
            salvando = true;
            mural.inert = true;
            try {
              const antes = await buscarProgresso(usuario);
              if (!ativa) return;
              const saldo = await concluirNaConta(aula.id, usuario);
              if (!ativa) return;
              estado = { ...estado, etapa: 9 };
              render();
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
              mural.inert = false;
              if (ativa) guia.focus();
            }
          },
          'principal',
        ),
        erro,
      );
    } else {
      fundo = 'janelas';
      destaque = tema;
      balao.textContent = alvo.volta;
      alvos.append(el('span', alvo.nome + ' respondeu', 'legenda'));
      titulo.textContent = 'Aula concluída';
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
          historico.length = 0;
          estado = { etapa: 0, pessoa: -1, tema: -1 };
          render();
        }),
      );
    }
    pintar();
    if (focar) {
      (n === 10 ? quadro.querySelector('button')! : guia).focus({ preventScroll: true });
      if (sala.getBoundingClientRect().top < 0 || cena.getBoundingClientRect().bottom > innerHeight)
        sala.scrollIntoView({ block: 'start' });
    }
  }
  render(false);
  animar();
  return () => {
    ativa = false;
    clearInterval(relogio);
    root.replaceChildren();
  };
}
