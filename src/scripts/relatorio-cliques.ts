import '../styles/relatorio-cliques.css';
import { buscarProgresso, ErroCurso } from './curso-conta';
import { bia } from '../curso/cliques/bia';
import { retrato } from './nina';
import { montarCidade } from '../curso/cliques/cidade';
import { montarTela, notaInicial } from '../curso/cliques/cenas';
import {
  caso,
  encerrar,
  fracao,
  iniciar,
  nomes,
  pct,
  queda,
  relatorios,
  restaurar,
  blocos,
  navInicial,
  lote,
  num,
  type Origem,
} from '../curso/cliques/modelo';

export function montarRelatorio(raiz: HTMLElement, salvar: () => Promise<string>) {
  // A conta vem da sessão, nunca do formulário. O rascunho não sai desta aba.
  const chave = 'iandrade:aula:tube-analytics:v2:' + encodeURIComponent(raiz.dataset.rascunho!);
  let p = iniciar(),
    nota = notaInicial;
  try {
    p = restaurar(sessionStorage.getItem(chave));
    nota = sessionStorage.getItem(chave + ':nota') ?? nota;
  } catch {
    /* Ainda é possível praticar sem armazenamento local. */
  }
  let aberto = true,
    enviando = false,
    salvo = '',
    animar = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pulso = 0;
  raiz.innerHTML = `
    <article class="ct-filme">
      <figure>
        <div class="ct-cenario" data-palco hidden>
          <div class="ct-telas" role="img">
          <canvas width="480" height="270" data-cidade aria-hidden="true"></canvas>
          <canvas width="480" height="270" data-reserva aria-hidden="true"></canvas></div>
          <div class="ct-atalhos" hidden>
            <button type="button" data-acao="capa" aria-label="Seguir as visualizações pela capa no YouTube"></button>
            <button type="button" data-acao="escola" aria-label="Investigar o link da escola"></button>
          </div>
        </div>
        <div class="ct-oficina" data-oficina-bia hidden>
          <img width="232" height="148" alt="">
          <svg aria-hidden="true" viewBox="0 0 22 10" width="44" height="20"><path d="M0 0H22V1H19V2H16V3H13V4H10V5H8Z" fill="#fff3d1"/><path d="M8 5L22 0L12 9V7L8 8Z" fill="#73bafa"/><path d="M8 5L22 0L9 8Z" fill="#284373"/></svg>
        </div>
        <figcaption>
          <div class="ct-placa"></div>
          <div class="ct-dados"></div>
          <label class="ct-slider" hidden>
            <span class="ct-par ct-origens"><span></span><span></span></span>
            <input type="range" aria-label="Impressões na navegação" min="0" max="${blocos * lote}" step="${lote}">
          </label>
        </figcaption>
      </figure>
      <div class="ct-guia">
        <header><canvas width="14" height="14" aria-hidden="true"></canvas><div><b>Nina</b><h2 tabindex="-1"></h2></div></header>
        <p class="ct-fala"></p>
        <div class="ct-exemplo"></div>
        <div class="ct-acoes"></div>
        <p role="status" data-registro></p>
        <div data-retorno hidden></div>
      </div>
    </article>
    <nav class="ct-rodape" aria-label="Opções da prática">
      <button type="button" data-acao="voltar">← Voltar</button>
      <button type="button" data-acao="pausa"></button>
      <a href="?modo=texto">Caderno da aula</a>
    </nav>
    <p class="ct-fonte">Dados fictícios · Primeiros sete dias de cada vídeo.</p>
    <div class="ct-sr" role="status" aria-atomic="true" data-leitor></div>`;
  const el = <T extends HTMLElement = HTMLElement>(seletor: string) => raiz.querySelector<T>(seletor)!;
  const palco = el('[data-palco]'),
    oficina = el('[data-oficina-bia]'),
    guia = el<HTMLCanvasElement>('header canvas');
  const interacao = el('.ct-acoes'),
    retorno = el('[data-retorno]'),
    registro = el('[data-registro]');
  const pausa = el('[data-acao="pausa"]'),
    voltar = el('[data-acao="voltar"]');
  const slider = el<HTMLInputElement>('.ct-slider input');
  const cidade = montarCidade(palco);
  const eventos = new AbortController();
  function guardar() {
    try {
      sessionStorage.setItem(chave, JSON.stringify(p));
    } catch {}
  }
  function parar() {
    clearInterval(pulso);
    cidade.pausar();
  }
  function animacao(anterior = p.nav) {
    parar();
    const cena = montarTela(p, anterior, !!salvo);
    const falaBia = p.etapa === 0 || p.etapa === 7;
    const pessoa = falaBia ? bia : retrato;
    el('header b').textContent = falaBia ? 'Bia · Oficina de papel' : 'Nina';
    pessoa(guia, 0);
    raiz.classList.toggle('ct-animar', animar);
    pausa.textContent = animar ? 'Pausar cena' : 'Animar cena';
    if (document.hidden) return;
    if (animar) {
      const desde = performance.now();
      pulso = window.setInterval(() => pessoa(guia, (performance.now() - desde) / 1000), 120);
    }
    if (cena.palco) cidade.mostrar(cena.palco, animar);
  }
  function mensagem(texto: string) {
    registro.textContent = texto;
    if (texto && registro.getBoundingClientRect().bottom > innerHeight - 12)
      registro.scrollIntoView({ block: 'nearest' });
  }
  function exibir(foco = '', anterior = p.nav) {
    const tela = montarTela(p, anterior, !!salvo);
    const pagina = p.etapa === 7 && !p.comApoio ? 7 : p.etapa + 1;
    raiz.dataset.passo = String(p.etapa);
    raiz.setAttribute('aria-label', `Relatório de cliques. Cena ${pagina}: ${tela.titulo}`);
    el('.ct-slider').hidden = p.etapa !== 3 || p.responder;
    slider.value = String(p.nav * lote);
    slider.setAttribute(
      'aria-valuetext',
      num(p.nav * lote) + ' na navegação, ' + num((blocos - p.nav) * lote) + ' na pesquisa',
    );
    palco.hidden = !tela.palco;
    oficina.hidden = !tela.imagem;
    if (tela.imagem) {
      const foto = el<HTMLImageElement>('[data-oficina-bia] img');
      foto.src = tela.imagem;
      foto.alt = tela.descricao;
    }
    el('.ct-telas').setAttribute('aria-label', tela.descricao);
    el('.ct-atalhos').hidden = p.etapa !== 1;
    el('.ct-origens span:first-child').textContent = 'Navegação · ' + num(p.nav * lote);
    el('.ct-origens span:last-child').textContent = 'Pesquisa · ' + num((blocos - p.nav) * lote);
    raiz.classList.toggle('ct-isolou', p.etapa === 1 && p.separou);
    raiz.classList.toggle('ct-resolvido', p.etapa >= 4 && p.etapa <= 6 && p.acertou[p.etapa - 4]);
    el('.ct-placa').textContent = tela.passo;
    el('.ct-dados').innerHTML = tela.dados;
    el('h2').textContent = tela.titulo;
    el('.ct-fala').textContent = tela.fala;
    el('.ct-exemplo').textContent = tela.exemplo || '';
    interacao.innerHTML = tela.acoes;
    voltar.hidden = p.etapa === 0;
    retorno.hidden = true;
    mensagem('');
    if (p.etapa === 7) {
      el<HTMLTextAreaElement>('textarea').value = nota;
      if (salvo) {
        el('[data-acao="salvar"]').hidden = true;
        mensagem(salvo);
        retorno.innerHTML =
          '<button data-acao="rever" type="button">Rever o curta</button> <button data-acao="reiniciar" type="button">Refazer a investigação</button>';
        retorno.hidden = false;
      }
    }
    animacao(anterior);
    guardar();
    if (!foco) return;
    if (foco === 'barra') {
      slider.focus({ preventScroll: true });
      const rect = slider.getBoundingClientRect();
      if (rect.y < 0 || rect.bottom > innerHeight) slider.scrollIntoView({ block: 'center' });
      el('[data-leitor]').textContent =
        el('.ct-dados').innerText + ' ' + (interacao.querySelector('.ct-pista')?.textContent || '');
      return;
    }
    if (foco === 'cena') {
      if (p.etapa === 3 && !p.responder) slider.focus({ preventScroll: true });
      else el('h2').focus({ preventScroll: true });
      if (
        raiz.getBoundingClientRect().top < 0 ||
        el('.ct-filme').getBoundingClientRect().bottom > innerHeight - 12
      )
        raiz.scrollIntoView({ block: 'start' });
    } else {
      const controle =
        raiz.querySelector<HTMLButtonElement>(`[data-acao="${foco}"]:not(:disabled)`) ||
        raiz.querySelector<HTMLButtonElement>('.ct-acoes button:not(:disabled)');
      controle?.focus({ preventScroll: true });
      if (
        interacao.getBoundingClientRect().bottom > innerHeight - 12 ||
        (controle && controle.getBoundingClientRect().top < 0)
      )
        interacao.scrollIntoView({ block: 'nearest' });
      el('[data-leitor]').textContent = [
        tela.descricao,
        el('.ct-dados').innerText.replace(/\n+/g, '. '),
        tela.fala,
        interacao.querySelector('.ct-pista')?.textContent,
      ].join(' ');
    }
  }
  function mudar(etapa: number) {
    p.etapa = etapa;
    p.tentativas = 0;
    p.porOrigem = 'navegacao';
    p.responder = p.abriuPesquisa = false;
    exibir('cena');
  }
  function investigar(escolha: string) {
    const id = caso(p),
      correta = queda(id);
    if (escolha === correta) {
      p.acertou[p.etapa - 4] = true;
      if (correta !== 'nenhuma') p.porOrigem = correta;
      exibir('seguir');
      return;
    }
    p.tentativas++;
    const { A, B } = relatorios[id];
    const o: Origem =
      escolha === 'nenhuma' ? (correta === 'nenhuma' ? 'pesquisa' : correta) : (escolha as Origem);
    const a = A.origens[o],
      b = B.origens[o];
    p.porOrigem = o;
    if (p.tentativas >= 2 && p.etapa < 6) p.comApoio = true;
    exibir(escolha === 'nenhuma' ? 'marcar-nenhuma' : 'marcar-' + o);
    const dado = `${nomes[o]}: ${fracao(a)} (${pct(a)}) antes, ${fracao(b)} (${pct(b)}) depois.`;
    const ajuda =
      p.tentativas === 1
        ? 'Compare as taxas por 100, não o número de visualizações.'
        : correta === 'nenhuma'
          ? 'Alterne entre as origens. Compare quantas capas em cada grupo de 100 viraram visualizações nos dois vídeos.'
          : `Veja ${nomes[correta]}: ${pct(A.origens[correta])} antes, ${pct(B.origens[correta])} depois.`;
    mensagem(dado + ' ' + ajuda);
  }
  async function concluir() {
    if (!encerrar(p) || p.etapa !== 7 || enviando || salvo) return;
    enviando = true;
    el<HTMLButtonElement>('[data-acao="salvar"]').disabled = true;
    mensagem('Salvando neste navegador…');
    try {
      salvo = await salvar();
      if (aberto && p.etapa === 7) {
        exibir('cena');
        palco.scrollIntoView({ block: 'nearest' });
      }
    } catch (erro) {
      if (!aberto || p.etapa !== 7) return;
      const login = erro instanceof ErroCurso && [401, 403, 409].includes(erro.status);
      mensagem(
        login
          ? 'A sessão mudou. Entre na conta em que começou a aula.'
          : 'Não deu para salvar. O bilhete continua aqui.',
      );
      if (login) {
        retorno.innerHTML = '<a href="/curso/#aulas">Voltar à minha conta</a>';
        retorno.hidden = false;
      }
      const btn = el<HTMLButtonElement>('[data-acao="salvar"]');
      btn.disabled = false;
      btn.textContent = 'Tentar salvar de novo';
    } finally {
      enviando = false;
    }
  }
  function acionar(id: string) {
    if (enviando && id !== 'pausa') return;
    if (id === 'pausa') {
      animar = !animar;
      animacao();
      return;
    }
    if (id === 'voltar') {
      if (p.responder) {
        p.responder = false;
        exibir('cena');
        return;
      }
      if (p.etapa === 1 && p.separou) {
        p.separou = false;
        exibir('cena');
        return;
      }
      mudar(p.etapa === 7 && !p.comApoio ? 5 : p.etapa - 1);
      return;
    }
    if (id.startsWith('bia-')) {
      if (id === 'bia-115') {
        mudar(4);
        return;
      }
      mensagem(
        'Os 220 vieram da simulação. A linha “Medido” mostra quantas visualizações a capa da torre realmente trouxe.',
      );
      return;
    }
    if (id === 'seguir') {
      if (p.etapa === 3) {
        p.responder = true;
        exibir('cena');
        return;
      }
      if (p.etapa >= 5 && encerrar(p)) mudar(7);
      else mudar(p.etapa + 1);
      return;
    }
    if (id === 'escola') {
      p.separou = false;
      exibir('escola');
      mensagem(
        'A escola trouxe 85 das 200 visualizações. O link abriu o vídeo direto. Nenhuma dessas 85 passou pela capa no YouTube.',
      );
      return;
    }
    if (id === 'separar' || id === 'capa') {
      p.separou = true;
      exibir('seguir');
      return;
    }
    if (id === 'ponte' || id === 'torre') {
      p.filme = id;
      if (id === 'ponte') p.conheceuPonte = true;
      exibir(id);
      return;
    }
    if (id === 'real' || id === 'metade') {
      distribuir(id === 'real' ? navInicial : blocos / 2);
      return;
    }
    if (id === 'baixar') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([nota], { type: 'text/plain;charset=utf-8' }));
      link.download = 'bilhete-oficina-bia.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      mensagem('Bilhete preparado. Confira os downloads do navegador.');
      return;
    }
    if (id === 'navegacao' || id === 'pesquisa') {
      p.porOrigem = id;
      if (id === 'pesquisa') p.abriuPesquisa = true;
      exibir(id);
      return;
    }
    if (id.startsWith('marcar-')) {
      investigar(id.slice(7));
      return;
    }
    if (id === 'salvar') {
      void concluir();
      return;
    }
    if (id === 'copiar') {
      try {
        void navigator.clipboard.writeText(nota).then(() => mensagem('Bilhete copiado.'), selecionar);
      } catch {
        selecionar();
      }
      return;
    }
    if (id === 'rever') {
      animar = true;
      animacao();
      palco.scrollIntoView({ block: 'center' });
      return;
    }
    if (id === 'reiniciar') {
      p = iniciar();
      exibir('cena');
    }
  }
  function distribuir(destino: number) {
    if (p.etapa !== 3 || p.responder || !Number.isInteger(destino) || destino < 0 || destino > blocos) return;
    const anterior = p.nav;
    p.nav = destino;
    exibir('barra', anterior);
  }
  slider.addEventListener('input', () => distribuir(slider.valueAsNumber / lote), { signal: eventos.signal });
  function selecionar() {
    if (aberto && p.etapa === 7) {
      el<HTMLTextAreaElement>('textarea').select();
      mensagem('Selecione Copiar no seu aparelho.');
    }
  }
  raiz.addEventListener(
    'click',
    (e) => {
      const alvo = (e.target as Element).closest<HTMLButtonElement>('button[data-acao]');
      if (alvo && !alvo.disabled) acionar(alvo.dataset.acao!);
    },
    { signal: eventos.signal },
  );
  interacao.addEventListener(
    'input',
    (e) => {
      if (e.target instanceof HTMLTextAreaElement) {
        nota = e.target.value;
        try {
          sessionStorage.setItem(chave + ':nota', nota);
        } catch {}
      }
    },
    { signal: eventos.signal },
  );
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : animacao()), {
    signal: eventos.signal,
  });
  exibir();
  void buscarProgresso()
    .then((resultado) => {
      if (!aberto || salvo || !resultado?.completed.includes('tube-analytics')) return;
      salvo = 'Esta aula já está concluída neste navegador.';
      if (p.etapa === 7) exibir();
    })
    .catch(() => {});
  return () => {
    aberto = false;
    eventos.abort();
    parar();
    cidade.fechar();
    raiz.replaceChildren();
  };
}
