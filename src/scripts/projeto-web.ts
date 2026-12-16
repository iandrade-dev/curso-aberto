import { criarEnsaio } from './ensaio-web';
import { abrirSala } from './sala-web';
import { projetor, type Quadro } from './projecao';
import { criarCabine, painel, ensaio } from './cabine-clone';
import type { Aula } from '../data/curso';
import { retrato } from './nina';
import { praca } from './cinema-cena';
import '../styles/projeto-web.css';

type Guia = Pick<Aula, 'id' | 'objective' | 'takeaway' | 'sections' | 'practice'>;
const texto = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const botao = (id: string, label: string, sec = false) =>
  `<button type="button" class="${sec ? 'sec' : ''}" data-acao="${id}">${label}</button>`;

export function montarProjeto(root: HTMLElement, aula: Guia, usuario: string, salvar: () => Promise<string>) {
  const { sections, id } = aula;
  const cabine = id === 'web-versoes' ? criarCabine() : null;
  let ativo = false;
  const chave = 'curso.web.' + usuario + '.' + id;
  let passo = 0;
  try {
    const antigo = Number(localStorage.getItem(chave));
    if (Number.isInteger(antigo) && antigo >= 0 && antigo <= sections.length) passo = antigo;
  } catch {}
  let vivo = true,
    salvando = false,
    final = false;
  let movimento = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = 0,
    tempo = 0;
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const projetar = projetor();
  let inicio = 0;
  let labor: ReturnType<typeof criarEnsaio> | undefined;
  let cena: ReturnType<ReturnType<typeof criarEnsaio>['cena']> | undefined;
  let quadroSala: Quadro | undefined;
  function inicioSala(foco = false) {
    quadroSala = undefined;
    cena = undefined;
    labor = undefined;
    root.dataset.pausa = String(!movimento);
    abrirSala(root, aula, (q) => {
      quadroSala = q;
      inicio = tempo;
      desenhar();
    });
    if (foco) get('.bib-fala p').focus();
  }
  function amostra() {
    const arte = '<canvas width="360" height="144" data-praca aria-hidden="true"></canvas>';
    if (final) return arte;
    if (cabine) return passo === sections.length ? arte : painel(passo);
    labor = criarEnsaio(id, passo, passo === sections.length);
    cena = labor.cena();
    return `<canvas width="360" height="144" data-projecao aria-hidden="true"></canvas><section class="web-mesa">
      <small>${passo === sections.length ? 'Sua vez · Simulação' : 'Ensaio na cabine'}</small>
      <p>${texto(cena.pedido)}</p>
      ${cena.campo !== undefined ? '<label>&lt;h1&gt;<input aria-label="Título do filme" data-titulo maxlength="32" value="O avião de papel">&lt;/h1&gt;</label>' : ''}
      <div class="bib-acoes" data-gestos>${cena.acoes.map(([a, t]) => botao(a, t, true)).join('')}</div>
      <div role="status" data-resumo><small data-estado></small><p data-http></p></div>
      <button type="button" class="sec" data-acao="reiniciar">↺ Reiniciar cena</button>
    </section>`;
  }
  function desenhar() {
    const nina = root.querySelector<HTMLCanvasElement>('[data-nina]');
    const tela = root.querySelector<HTMLCanvasElement>('[data-praca]');
    const maquina = root.querySelector<HTMLCanvasElement>('[data-maquina]');
    if (cabine && maquina) cabine(maquina, passo, movimento ? tempo : 2, ativo);
    if (nina) retrato(nina, movimento ? tempo : 0);
    const proj = root.querySelector<HTMLCanvasElement>('[data-projecao]');
    if (proj && quadroSala) projetar(proj, quadroSala, tempo, movimento ? tempo - inicio : 2);
    else if (proj && cena) projetar(proj, cena.quadro, tempo, movimento ? tempo - inicio : 2);
    if (tela) {
      praca(tela, tempo, true);
      if (final && id === 'web-publicar') {
        const c = tela.getContext('2d')!;
        c.fillStyle = '#091731de';
        c.fillRect(106, 39, 144, 58);
        c.fillStyle = '#ffe2a4';
        c.font = 'bold 10px monospace';
        c.textAlign = 'center';
        c.fillText('CINEMA NA PRAÇA', 178, 55);
        c.fillStyle = '#eaf1fb';
        c.fillText('Sessão de sábado', 178, 72);
        c.fillStyle = '#72e4bd';
        c.fillText('20h', 178, 86, 132);
      }
    }
  }
  function atualizar(acao?: string, valor?: string) {
    if (!labor || final || !cena) return;
    if (acao) {
      cena = labor.agir(acao, valor);
      inicio = tempo;
    }
    const q = cena.quadro;
    get('[data-estado]').textContent = q.valores
      .map((v, j) => (q.rotulos[j] ? q.rotulos[j] + ' · ' + v : v))
      .filter(Boolean)
      .join('  /  ');
    get('[data-http]').textContent = cena.retorno;
    for (const [id, label] of cena.acoes) get('[data-acao="' + id + '"]').textContent = label;
    get('[data-pratica]').hidden = passo === sections.length && !cena.pronto;
    get('[data-espera]').hidden = cena.pronto || passo < sections.length;
    get('[data-pista]').textContent = cena.pista;
    if (id === 'web-commit' && passo === sections.length) {
      const registrado = cena.quadro.valores[1] === 'salvo';
      for (const a of ['html', 'nota', 'commit'])
        get<HTMLButtonElement>('[data-acao="' + a + '"]').disabled = registrado;
    }
    desenhar();
  }
  function mostrar(foco = true) {
    quadroSala = undefined;
    inicio = tempo = 0;
    labor = undefined;
    cena = undefined;
    const item = sections[passo];
    const fim = passo === sections.length;
    const anterior = !cabine ? '' : botao('voltar', '← Voltar', true);
    const tarefa = item
      ? `<small>Passo ${passo + 1} de ${sections.length}</small><h2>${texto(item.title)}</h2>
   <p>${texto(item.text)}</p>
   ${item.example ? `<pre tabindex="0"><code>${texto(item.example)}</code></pre>${botao('copiar', 'Copiar', true)}` : ''}
   ${item.url?.startsWith('https://') && item.acao ? `<a class="web-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${texto(item.acao)} ↗</a>` : ''}
   <div class="web-botoes">${passo ? anterior : ''}${botao('seguir', passo + 1 === sections.length ? 'Conferir resultado' : 'Próximo passo →')}</div>`
      : `<h2>Confira no seu projeto</h2><p>${texto(aula.practice.prompt)}</p><details><summary>Algo deu errado?</summary><p>${texto(aula.practice.template)}</p></details>
   <p>Marque a aula quando conseguir repetir esse resultado. Você pode voltar depois sem perder este passo.</p>
   <div class="web-botoes">${anterior}${botao('concluir', 'Consegui · Concluir aula')}</div>`;
    const guia =
      !final
        ? '<details class="passos-reais"' + (fim ? ' open' : '') + '><summary>Faça no computador · instruções e arquivos</summary>' +
          sections
            .map(
              (s, j) =>
                `<details><summary>${j + 1}. ${texto(s.title)}</summary><p>${texto(s.text)}</p>${s.example ? `<pre tabindex="0"><code>${texto(s.example)}</code></pre>` : ''}${s.url?.startsWith('https://') && s.acao ? `<a class="web-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${texto(s.acao)} ↗</a>` : ''}</details>`,
            )
            .join('') +
          '</details>'
        : '';
    const proxima =
      root
        .closest('article')
        ?.querySelector<HTMLAnchorElement>('[data-proxima-aula]')
        ?.getAttribute('href') || '/curso/#trilha-web';
    root.dataset.pausa = String(!movimento);
    root.innerHTML = `<div class="web-guia" data-passo="${final ? 'fim' : fim ? 'conferir' : passo}">
    <div class="bib-fala"><canvas width="14" height="14" aria-hidden="true" data-nina></canvas><div><small>${final ? 'Aula concluída' : cabine ? 'Faça no seu computador' : fim ? 'Sua vez' : 'Cinema na Praça · Ensaio'}</small>
    <p tabindex="-1"><strong>Nina</strong> · ${texto(final ? String(aula.takeaway || aula.objective) : fim ? (cabine ? 'Compare o resultado no seu computador com a frase abaixo.' : 'Antes de encerrar, resolva este pedido do Davi na cabine.') : item.fala || aula.objective)}</p></div></div>
    <progress aria-label="Etapa atual" max="${sections.length + 1}" value="${passo + 1}"></progress>
    ${guia}<div class="web-grade ${!final && (!cabine || !fim) ? 'com-cabine' : ''}">
    ${!cabine && !final ? '<aside><div class="web-amostra">' + amostra() + '</div></aside>' : ''}
    <div class="web-tarefa">${!cabine && !final ? `<div data-espera><small>${fim ? 'Desafio final' : 'Passo ' + (passo + 1) + ' de ' + sections.length}</small><h2>${item ? texto(item.title) : 'Aplique o que aprendeu'}</h2><p data-pista></p></div>` : ''}<div data-pratica>${!cabine && !fim && !final ? '<small>Agora no seu computador</small> ' : ''}${final ? `<h2>${id === 'web-publicar' ? 'Seu cinema está no ar!' : 'Aula concluída!'}</h2><a class="bib-proxima" data-bib-proxima href="${proxima}">${id === 'web-publicar' ? 'Continuar no salão →' : 'Próxima aula →'}</a>` : tarefa}</div><p role="status" data-registro></p></div>
    ${cabine || final ? `<aside><div class="web-amostra">${amostra()}</div>${final ? '' : '<small>Exemplo da aula. As mudanças aqui ficam só nesta tela.</small>'}</aside>` : ''}</div>
    <div class="bib-rodape">${!final ? botao('sala', 'Voltar à cena', true) : ''}${!cabine && passo && !final ? botao('voltar', '← Voltar', true) : ''}${botao('pausa', movimento ? 'Pausar animação' : 'Animar', true)}<a href="?modo=texto">Caderno da aula</a></div>
   </div>`;
    ativo = false;
    if (cabine && !fim) ensaio(root, passo, false);
    const campo = root.querySelector<HTMLInputElement>('[data-titulo]');
    if (campo) campo.oninput = () => atualizar('titulo', campo.value);
    atualizar();
    tempo = 0;
    desenhar();
    if (foco) {
      get('.bib-fala p').focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    }
  }
  function animar() {
    clearInterval(timer);
    if (movimento)
      timer = window.setInterval(() => {
        tempo += 0.1;
        desenhar();
      }, 100);
  }
  async function clique(e: MouseEvent) {
    const btn = (e.target as HTMLElement).closest('button');
    if (!btn || salvando) return;
    if (btn.closest('[data-gestos]')) {
      atualizar(btn.dataset.acao);
      return;
    }
    if (!btn.dataset.acao) return;
    const registro = get('[data-registro]');
    switch (btn.dataset.acao) {
      case 'sala':
        inicioSala(true);
        return;
      case 'guia':
        passo = 0;
        mostrar();
        return;
      case 'resultado':
        passo = sections.length;
        try {
          localStorage.setItem(chave, String(passo));
        } catch {}
        mostrar();
        get('.passos-reais summary').focus();
        return;
      case 'ensaiar':
        ativo = !ativo;
        tempo = 0;
        ensaio(root, passo, ativo);
        desenhar();
        return;
      case 'pausa':
        movimento = !movimento;
        root.dataset.pausa = String(!movimento);
        btn.textContent = movimento ? 'Pausar animação' : 'Animar';
        animar();
        desenhar();
        return;
      case 'copiar':
        try {
          await navigator.clipboard.writeText(sections[passo].example!);
          btn.textContent = 'Copiado ✓';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(get('code'));
          window.getSelection()?.removeAllRanges();
          window.getSelection()?.addRange(range);
          registro.textContent = 'Use Ctrl+C ou Cmd+C para copiar.';
        }
        return;
      case 'reiniciar':
        mostrar(false);
        get('[data-titulo], [data-gestos] button').focus();
        return;

      case 'seguir':
      case 'voltar':
        passo += btn.dataset.acao === 'seguir' ? 1 : -1;
        try {
          localStorage.setItem(chave, String(passo));
        } catch {}
        mostrar();
        return;
      case 'concluir':
        salvando = true;
        btn.disabled = true;
        registro.textContent = 'Salvando…';
        try {
          const msg = await salvar();
          if (!vivo) return;
          final = true;
          mostrar();
          get('[data-registro]').textContent = msg;
          try {
            localStorage.removeItem(chave);
          } catch {}
        } catch {
          registro.textContent = 'Não foi possível salvar. Confira a conexão e tente novamente.';
        } finally {
          salvando = false;
          btn.disabled = false;
        }
    }
  }
  root.addEventListener('click', clique);
  if (passo === 0) inicioSala();
  else mostrar(false);
  animar();
  return () => {
    vivo = false;
    clearInterval(timer);
    root.removeEventListener('click', clique);
    root.replaceChildren();
  };
}
