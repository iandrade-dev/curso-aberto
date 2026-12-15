import type { Oficina } from '../curso/oficina-tipos';
import { aulas, type Aula } from '../data/curso';
import { buscarProgresso, concluirNaConta } from './curso-conta';

type Leitura = Pick<
  Aula,
  'title' | 'formato' | 'id' | 'objective' | 'sections' | 'challenge' | 'practice' | 'takeaway' | 'sources'
> & { oficina?: Oficina };

function elemento<K extends keyof HTMLElementTagNameMap>(tag: K, texto?: string, classe?: string) {
  const no = document.createElement(tag);
  if (texto) no.textContent = texto;
  if (classe) no.className = classe;
  return no;
}

function adicionarParagrafos(pai: HTMLElement, texto: string, classe?: string) {
  for (const paragrafo of texto.split(/\n\s*\n/)) {
    if (paragrafo.trim()) pai.append(elemento('p', paragrafo, classe));
  }
}

function montarLeitura(raiz: HTMLElement, id: string) {
  if (id === 'tube-escala' && new URLSearchParams(location.search).get('modo') !== 'texto') {
    raiz.querySelector<HTMLElement>('[data-leitura-entrada]')!.hidden = true;
    return;
  }
  const lab = raiz.querySelector<HTMLElement>('[data-lab]')!;
  const entrada = raiz.querySelector<HTMLElement>('[data-leitura-entrada]')!;
  const status = raiz.querySelector<HTMLElement>('[data-leitura-status]')!;
  const entrar = raiz.querySelector<HTMLAnchorElement>('[data-leitura-entrar]')!;
  const tentar = raiz.querySelector<HTMLButtonElement>('[data-leitura-tentar]')!;
  const corpo = raiz.querySelector<HTMLElement>('[data-leitura-corpo]')!;
  const ilustracao = raiz.querySelector<HTMLTemplateElement>('[data-leitura-ilustracao]');
  const secaoIlustrada = Number(ilustracao?.dataset.secao);
  const sessao = raiz.querySelector<HTMLElement>('[data-leitura-sessao]')!;
  const conta = raiz.querySelector<HTMLAnchorElement>('[data-leitura-conta]')!;
  const jogo = raiz.querySelector<HTMLElement>('[data-prova-jogo]');
  const jogoLink = raiz.querySelector<HTMLAnchorElement>('[data-leitura-jogar]');
  const biblioteca = raiz.querySelector<HTMLElement>('[data-biblioteca]');
  const oficina = raiz.querySelector<HTMLElement>('[data-oficina]');
  const relatorio = raiz.querySelector<HTMLElement>('[data-relatorio-cliques]');
  const modoTexto = new URLSearchParams(location.search).get('modo') === 'texto';
  const modoJogo = jogo && new URLSearchParams(window.location.search).get('modo') !== 'texto';
  let jogador: string | undefined;
  let fecharJogo: (() => void) | undefined;
  let carregando = false;

  function ocultarJogo() {
    if (jogo) jogo.hidden = true;
    if (biblioteca) biblioteca.hidden = true;
    if (oficina) oficina.hidden = true;
    if (relatorio) {
      relatorio.hidden = true;
      raiz.classList.remove('com-relatorio');
    }
    raiz.classList.remove('curso-em-jogo');
  }

  function exibir(aula: Leitura) {
    corpo.replaceChildren(elemento('p', aula.objective, 'leitura-objetivo'));
    for (const [indice, { title, text, example, exampleFormat, url, acao }] of aula.sections.entries()) {
      const secao = elemento('section');
      secao.append(elemento('h2', title));
      adicionarParagrafos(secao, text);
      if (ilustracao && secaoIlustrada === indice) secao.append(ilustracao.content.cloneNode(true));
      if (example) {
        const exemplo = elemento('div', undefined, 'leitura-exemplo');
        if (exampleFormat === 'code') exemplo.append(elemento('pre', example, 'leitura-codigo'));
        else adicionarParagrafos(exemplo, example);
        secao.append(exemplo);
      }
      if (url?.startsWith('https://') && acao) {
        const link = elemento('a', acao);
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        secao.append(link);
      }
      if (aula.id === 'web-ambiente' && indice === 0) {
        const arquivo = elemento('a', 'Baixar servidor.mjs');
        arquivo.href = '/curso/kit/servidor.mjs';
        arquivo.download = 'servidor.mjs';
        secao.append(arquivo);
      }
      corpo.append(secao);
    }

    const pratica = elemento('section', undefined, 'leitura-pratica');
    pratica.append(elemento('h2', 'Agora faça'));
    adicionarParagrafos(pratica, aula.practice.prompt);
    const roteiro = elemento('details');
    roteiro.append(elemento('summary', 'Abrir modelo de trabalho'), elemento('pre', aula.practice.template));
    pratica.append(roteiro);
    corpo.append(pratica);

    if (aula.oficina || aula.formato === 'entrega' || biblioteca || relatorio) {
      const jogar = elemento('a', 'Voltar à prática', 'leitura-botao');
      jogar.href = location.pathname;
      corpo.append(jogar);
    } else if (aula.challenge) {
      montarQuestao(aula.challenge);
    }
    function montarQuestao(challenge: NonNullable<Leitura['challenge']>) {
      const questao = elemento('section', undefined, 'leitura-questao');
      questao.append(elemento('h2', 'Confira sua decisão'), elemento('p', challenge.prompt));
      const opcoes = elemento('div', undefined, 'leitura-opcoes');
      opcoes.setAttribute('role', 'group');
      opcoes.setAttribute('aria-label', 'Opções do desafio');
      const feedback = elemento('p', undefined, 'leitura-feedback');
      feedback.setAttribute('role', 'status');
      const completar = elemento('button', 'Marcar aula como concluída', 'leitura-botao');
      completar.type = 'button';
      completar.dataset.leituraConcluir = '';
      completar.hidden = true;
      const registro = elemento('p', undefined, 'leitura-registro');
      registro.setAttribute('role', 'status');
      registro.tabIndex = -1;
      let concluida = false;

      for (const opcao of challenge.options) {
        const botao = elemento('button', opcao.text);
        botao.type = 'button';
        botao.setAttribute('aria-pressed', 'false');
        botao.addEventListener('click', () => {
          for (const item of opcoes.querySelectorAll('button'))
            item.setAttribute('aria-pressed', String(item === botao));
          feedback.textContent = opcao.feedback;
          feedback.dataset.estado = opcao.correct ? 'correta' : 'rever';
          completar.hidden = concluida || !opcao.correct;
        });
        opcoes.append(botao);
      }

      completar.addEventListener('click', async () => {
        completar.disabled = true;
        registro.textContent = 'Salvando neste navegador…';
        try {
          const progresso = await concluirNaConta(id);
          concluida = progresso.completed.includes(id);
          completar.hidden = concluida;
          registro.textContent = concluida
            ? 'Aula concluída. Seu saldo agora é de ' + progresso.coins + ' moedas.'
            : 'Tente salvar novamente.';
          if (concluida) registro.focus({ preventScroll: true });
        } catch {
          registro.textContent = 'O progresso não pôde ser salvo. Confira o armazenamento do navegador.';
        } finally {
          completar.disabled = false;
        }
      });

      questao.append(opcoes, feedback, completar, registro);
      corpo.append(questao);
      void buscarProgresso()
        .then((progresso) => {
          if (!progresso?.completed.includes(id)) return;
          concluida = true;
          completar.hidden = true;
          if (!registro.textContent)
            registro.textContent = 'Esta aula já consta como concluída neste navegador.';
        })
        .catch(() => {});
    }
    const resumo = Array.isArray(aula.takeaway) ? aula.takeaway : [aula.takeaway];
    if (resumo.some(Boolean)) {
      const fecho = elemento('section', undefined, 'leitura-fecho');
      fecho.append(elemento('h2', 'Para levar com você'));
      for (const frase of resumo) if (frase) adicionarParagrafos(fecho, frase);
      corpo.append(fecho);
    }

    const referencias = elemento('ul');
    for (const fonte of aula.sources) {
      let url: URL;
      try {
        url = new URL(fonte.url);
      } catch {
        continue;
      }
      if (url.protocol !== 'https:') continue;
      const link = elemento('a', fonte.label);
      link.href = url.href;
      const item = elemento('li');
      item.append(link);
      if (fonte.note) item.append(' — ' + fonte.note);
      referencias.append(item);
    }
    if (referencias.childElementCount) {
      const detalhes = elemento('details', undefined, 'leitura-fontes');
      detalhes.append(elemento('summary', 'Fontes e leituras'), referencias);
      corpo.append(detalhes);
    }
  }

  async function carregar() {
    if (carregando) return;
    carregando = true;
    status.textContent = 'Carregando a aula…';
    entrar.hidden = tentar.hidden = true;
    try {
      const usuario = 'local';
      const lesson = aulas.find((item) => item.id === id) as Leitura | undefined;
      if (!lesson) throw new Error('Aula ausente');
      sessao.hidden = true;
      conta.hidden = false;
      if (relatorio && !modoTexto) {
        if (jogador !== usuario) {
          fecharJogo?.();
          const { montarRelatorio } = await import('./relatorio-cliques');
          const salvar = async () => {
            const progresso = await concluirNaConta(id, usuario);
            if (!progresso.completed.includes(id)) throw new Error('Conclusão ausente');
            return 'Aula concluída. Saldo: ' + progresso.coins + ' moedas.';
          };
          relatorio.dataset.rascunho = usuario;
          fecharJogo = montarRelatorio(relatorio, salvar);
          jogador = usuario;
        }
        corpo.hidden = entrada.hidden = true;
        raiz.classList.add('com-relatorio');
        relatorio.hidden = false;
        if (jogoLink) jogoLink.hidden = true;
        return;
      }
      if (biblioteca && !modoTexto) {
        if (jogador !== usuario) {
          fecharJogo?.();
          const salvar = async () => {
            const progresso = await concluirNaConta(id, usuario);
            if (!progresso.completed.includes(id)) throw new Error('Conclusão ausente');
            return 'Progresso salvo. Saldo de ' + progresso.coins + ' moedas.';
          };
          if (id === 'web-repositorio' || id === 'web-github') {
            fecharJogo = (await import('./estreia')).montarEstreia(biblioteca, lesson, usuario, salvar);
          } else if (id === 'web-ambiente') {
            fecharJogo = (await import('./cinema')).montarCinema(biblioteca, usuario, salvar);
          } else {
            fecharJogo = (await import('./projeto-web')).montarProjeto(biblioteca, lesson, usuario, salvar);
          }
          jogador = usuario;
        }
        corpo.hidden = entrada.hidden = true;
        biblioteca.hidden = false;
        return;
      }
      if ((id.startsWith('imperio-') || id.startsWith('ia-')) && !modoTexto) {
        if (jogador !== usuario) {
          const { abrir } = await import('../curso/labs/lab');
          const producao = id.startsWith('ia-')
            ? (await import('../curso/labs/ia')).ia
            : (await import('../curso/labs/producao')).producao;
          fecharJogo = abrir(lab, id, producao[id]);
          jogador = usuario;
        }
        entrada.hidden = true;
        return;
      }
      if (lesson.oficina && oficina && !modoTexto) {
        if (jogador !== usuario) {
          fecharJogo?.();
          const { montarOficina } = await import('./curso-oficina');
          fecharJogo = montarOficina(oficina, lesson.oficina, id, usuario, () => void carregar());
          jogador = usuario;
        }
        corpo.hidden = entrada.hidden = true;
        oficina.hidden = false;
        raiz.classList.add('com-oficina');
        return;
      }
      if (modoJogo && jogo) {
        try {
          if (jogador !== usuario) {
            fecharJogo?.();
            const { montarProva } = await import('./curso-prova.mjs');
            fecharJogo = montarProva(jogo, lesson);
            jogador = usuario;
          }
          corpo.hidden = true;
          entrada.hidden = true;
          jogo.hidden = false;
          raiz.classList.add('curso-em-jogo');
          return;
        } catch {
          ocultarJogo();
        }
      }
      if (relatorio && modoTexto) {
        const { caderno } = await import('../curso/cliques/caderno');
        exibir({ ...lesson, ...caderno, challenge: undefined });
      } else exibir(lesson);
      entrada.hidden = true;
      corpo.hidden = false;
      if (jogoLink)
        jogoLink.hidden = !(
          jogo ||
          lesson.oficina ||
          lesson.formato === 'entrega' ||
          biblioteca ||
          relatorio
        );
    } catch (erro) {
      ocultarJogo();
      corpo.hidden = true;
      entrada.hidden = false;
      status.textContent = 'A aula não carregou. Tente novamente.';
      tentar.hidden = false;
    } finally {
      carregando = false;
    }
  }

  tentar.addEventListener('click', () => void carregar());
  window.addEventListener('pageshow', ({ persisted }) => {
    if (persisted) {
      corpo.hidden = true;
      ocultarJogo();
      entrada.hidden = false;
      void carregar();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !(oficina || biblioteca || relatorio) || (modoTexto && !relatorio)) return;
    if (relatorio) corpo.hidden = true;
    ocultarJogo();
    entrada.hidden = false;
    void carregar();
  });
  window.addEventListener('pagehide', (e) => {
    if (!e.persisted) fecharJogo?.();
  });
  void carregar();
}

for (const raiz of document.querySelectorAll<HTMLElement>('[data-curso-leitura]')) {
  const id = raiz.dataset.cursoLeitura;
  if (id) montarLeitura(raiz, id);
}
