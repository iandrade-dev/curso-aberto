import { projetar } from './cabine';
import { web } from './web';
import { oficinas } from './oficinas';
import { desenhar } from '../praca/arte';
import { retrato } from '../../scripts/nina';
import { bia } from '../cliques/bia';
import { buscarProgresso, concluirNaConta, visitante } from '../../scripts/curso-conta';
import type { Aula } from '../../data/curso';
import { escuta } from '../labs/som';
import './roteiros.css';

function no<K extends keyof HTMLElementTagNameMap>(tag: K, txt = '', classe = '') {
  const el = document.createElement(tag);
  el.className = classe;
  el.textContent = txt;
  return el;
}
function botao(texto: string, fn: () => void) {
  const b = no('button', texto);
  b.type = 'button';
  b.onclick = fn;
  return b;
}
function link(txt: string, url: string) {
  const el = no('a', txt);
  el.href = url;
  return el;
}
type Material = Pick<Aula, 'id' | 'objective' | 'sections' | 'practice' | 'sources' | 'title'>;
export function montar(root: HTMLElement, aula: Material, usuario: string) {
  const { id, objective, sections, practice, sources } = aula;
  const cabine = id === 'web-repositorio';
  const cinema = id.startsWith('web-'),
    ia = id.startsWith('ia-');
  const cena = cinema ? web[id.slice(4)] : oficinas[id];
  const chave = 'oficina.v1.' + usuario + '.' + id;
  let solo = false,
    ativo = true,
    busy = false,
    fechar = () => {};
  try {
    solo = sessionStorage.getItem(chave) === '2';
  } catch {}
  const quadro = no('div', '', 'roteiro');
  root.replaceChildren(quadro);
  const extra = link('Laboratório extra', '?modo=oficina');
  const guia = no('details', '', 'guia');
  guia.append(no('summary', 'Passo a passo no seu projeto'));
  for (const s of sections.slice(1)) {
    guia.append(no('h3', s.title), no('p', s.text));
    if (s.example) guia.append(no('pre', s.example));
    if (s.url && s.acao) {
      const l = link(s.acao + ' ↗', s.url);
      l.target = '_blank';
      l.rel = 'noopener noreferrer';
      guia.append(l);
    }
  }
  if (cinema) {
    const kit = link('Baixar projeto do cinema (.zip)', '/curso/kit/cinema.zip');
    kit.download = 'cinema.zip';
    guia.append(kit);
  }
  const refs = no('details', '', 'guia');
  refs.append(no('summary', 'Conferir as fontes desta aula'));
  for (const s of sources) {
    const a = link(s.label + ' ↗', s.url);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    refs.append(a, no('p', s.note));
  }
  const menu = no('div', '', 'apoio');
  menu.append(link('Caderno completo', '?modo=texto'), extra);
  const guardar = (s: boolean) => {
    solo = s;
    try {
      sessionStorage.setItem(chave, s ? '2' : '1');
    } catch {}
  };
  function mostrar(foco = false) {
    fechar();
    fechar = () => {};
    const { pedido, ferramentas, testar } = cena(solo);
    const vals = ferramentas.map((f) => f.valor);
    const header = no('div', '', 'abertura-caso'),
      rosto = no('canvas'),
      fala = no('div');
    rosto.width = rosto.height = 14;
    rosto.setAttribute('aria-hidden', 'true');
    (cinema || ia ? retrato : bia)(rosto, 1);
    fala.append(
      no(
        'strong',
        (cinema || ia ? 'Nina' : 'Bia') + '  /  ' + (solo ? '2 de 2 · Desafio' : '1 de 2 · Ensaio guiado'),
      ),
    );
    if (cabine) fala.append(no('p', pedido));
    else if (!solo) fala.append(no('p', objective));
    header.append(rosto, fala);
    const painel = no('div', '', 'tarefa'),
      prova = no('section', '', 'resultado'),
      formas = no('div', '', 'formas');
    const tela = no('pre'),
      arte = no('div', '', 'arte'),
      palco = no('canvas'),
      feedback = no('p', '', 'feedback'),
      estado = no('small');
    palco.width = 288;
    palco.height = cabine ? 156 : 126;
    palco.setAttribute('aria-hidden', 'true');
    arte.setAttribute('aria-hidden', 'true');
    tela.tabIndex = 0;
    tela.setAttribute('aria-label', 'Resultado da simulação');
    if (cinema) prova.append(palco);
    prova.append(estado, arte, tela);
    const trabalho = no('section', '', 'trabalho');
    const titulo = no('h2', pedido);
    titulo.tabIndex = -1;
    const ajuda = no('details', '', 'ajuda');
    ajuda.open = !solo && matchMedia('(min-width: 980px)').matches;
    ajuda.append(no('summary', sections[0].title), no('p', sections[0].text));
    if (sections[0].example) ajuda.append(no('pre', sections[0].example));
    feedback.setAttribute('role', 'status');
    const confirmar = botao(solo ? 'Concluir aula' : 'Assumir o próximo caso →', async () => {
      if (busy || confirmar.hidden) return;
      if (!solo) {
        guardar(true);
        mostrar(true);
        return;
      }
      busy = true;
      confirmar.disabled = true;
      formas.inert = true;
      if (cabine) prova.inert = true;
      voltar.disabled = reset.disabled = true;
      try {
        const anterior = await buscarProgresso(usuario);
        const saldo = await concluirNaConta(id, usuario);
        if (!ativo) return;
        guardar(false);
        fechar();
        const prox = root.closest('article')!.querySelector<HTMLAnchorElement>('[data-proxima-aula]')!;
        const fim = no('div', '', 'fecho'),
          tit = no(
            'h2',
            anterior?.completed.includes(id) ? 'Revisão concluída' : 'Aula concluída · +10 moedas',
          );
        tit.tabIndex = -1;
        const registro = no('a', 'Baixar meu registro');
        registro.download = id + '.txt';
        registro.href =
          'data:text/plain;charset=utf-8,' +
          encodeURIComponent(
            [
              aula.title,
              pedido,
              tela.textContent,
              feedback.textContent,
              practice.prompt,
              ...sources.map((s) => s.url),
            ].join('\n\n'),
          );
        fim.append(
          tit,
          no(
            'p',
            (usuario === visitante ? 'Salvo neste navegador. ' : '') + 'Saldo de ' + saldo.coins + ' moedas.',
          ),
          no('h3', 'Teste fora da simulação'),
          no('p', practice.prompt),
          link(prox.textContent || 'Próxima aula', prox.href),
          registro,
          botao('Refazer a aula', () => mostrar(true)),
        );
        trabalho.replaceChildren(feedback, fim);
        if (cabine) prova.querySelectorAll('button').forEach((b) => (b.disabled = true));
        tit.focus();
      } catch {
        feedback.textContent =
          'Não consegui salvar. Confira a conexão e tente de novo. A atividade continua aqui.';
      } finally {
        busy = false;
        formas.inert = false;
        prova.inert = false;
        confirmar.disabled = reset.disabled = voltar.disabled = false;
      }
    });
    confirmar.className = 'avancar';
    const reset = botao('Recomeçar caso', () => mostrar(true)),
      voltar = botao('Rever ensaio', () => {
        guardar(false);
        mostrar(true);
      });
    const base = no('div', '', 'rodape-caso');
    base.append(reset);
    if (solo) base.append(voltar);
    let mudou = false;
    function atualizar() {
      const q = testar(...vals);
      const ok = q.passou && mudou;
      estado.textContent = ok ? '✓ Resultado confirmado' : 'Simulação · acompanhe o resultado';
      prova.dataset.ok = String(ok);
      tela.textContent = q.tela;
      arte.innerHTML = q.arte || '';
      arte.hidden = !q.arte;
      feedback.textContent = solo && !mudou ? 'Observe o monitor e faça sua primeira tentativa.' : q.dica;
      feedback.dataset.ok = String(ok);
      confirmar.hidden = !ok;
      if (cabine) {
        projetar(palco, solo, vals[0], vals[1], ok);
        const historico = formas.children[0] as HTMLElement,
          endereco = formas.children[1] as HTMLElement;
        historico.hidden = vals[0] !== 'GitHub';
        endereco.hidden = historico.hidden || !vals[1];
        estado.textContent = ok ? '✓ Projeto localizado' : vals[0] || 'Abra um objeto da cabine';
      } else if (cinema) {
        const lugares = Number(q.arte?.match(/ocupada/g)?.length || 0);
        const lugar = lugares
          ? 'sala'
          : id === 'web-publicar' || id === 'web-cartaz' || id === 'web-css'
            ? 'rua'
            : id === 'web-github'
              ? 'cabine'
              : 'biblioteca';
        desenhar(
          palco,
          {
            lugar,
            faixa: ok
              ? 'CONFIRMADO'
              : id === 'web-github'
                ? vals[1].toUpperCase()
                : id.slice(4).toUpperCase(),
            luz: ok,
            lugares,
            alvo: ok ? 216 : 82,
          },
          1,
          ok ? 216 : 82,
          false,
        );
      }
    }
    ferramentas.forEach((f, i) => {
      const box = no('div', '', 'controle');
      const label = no('label', f.nome);
      box.append(label);
      formas.append(box);
      const trocar = (v: string) => {
        vals[i] = v;
        mudou = true;
        atualizar();
      };
      if (f.fila || f.opcoes) {
        box.setAttribute('role', 'group');
        box.setAttribute('aria-label', f.nome);
        const lista = no('div', '', 'escolhas');
        box.append(lista);
        if (f.fila) {
          const passos: string[] = [];
          const desfazer = botao('Desfazer', () => {
            passos.pop();
            atualizarFila();
          });
          const historico = no('small');
          function atualizarFila() {
            historico.textContent = passos.slice(-4).join(' → ');
            desfazer.disabled = !passos.length;
            trocar(passos.join('|'));
          }
          desfazer.disabled = true;
          for (const v of f.fila)
            lista.append(
              botao(v, () => {
                if (passos.length < 64) passos.push(v);
                atualizarFila();
              }),
            );
          lista.append(desfazer);
          box.append(historico);
        } else {
          for (const v of f.opcoes!) {
            const b = botao(v, () => {
              for (const el of lista.children) el.setAttribute('aria-pressed', String(el === b));
              trocar(v);
            });
            b.setAttribute('aria-pressed', String(v === f.valor));
            lista.append(b);
          }
        }
      } else {
        const input = no('input');
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.autocapitalize = 'off';
        const saida = no('output');
        if (f.chave) {
          input.type = 'checkbox';
          label.prepend(input);
        } else if (f.min !== undefined) {
          input.type = 'range';
          input.min = String(f.min);
          input.max = String(f.max);
          input.value = f.valor;
          saida.textContent = f.valor;
          label.append(saida, input);
        } else {
          input.type = 'text';
          input.maxLength = 160;
          input.value = f.valor;
          label.append(input);
        }
        input.oninput = () => {
          saida.textContent = input.value;
          trocar(f.chave ? (input.checked ? 'sim' : '') : input.value);
        };
      }
    });
    if (id === 'tube-voz') {
      const som = escuta(formas, solo, () => Number(vals[0]));
      fechar = () => som.fechar();
      formas.addEventListener('input', som.parar);
    }
    if (cabine) {
      quadro.classList.add('cabine');
      const mesa = no('div', '', 'mesa-pixel');
      mesa.append(palco, formas.children[0]);
      prova.prepend(mesa);
      titulo.textContent = solo ? 'Recupere o horário original' : 'Encontre a correção';
      ajuda.open = false;
      tela.setAttribute('aria-live', 'polite');
    }
    trabalho.append(titulo, formas, feedback, confirmar, base);
    painel.append(prova, trabalho);
    if (cabine) quadro.replaceChildren(header, painel, ajuda, guia, refs, menu);
    else quadro.replaceChildren(header, ajuda, painel, guia, refs, menu);
    atualizar();
    if (foco) {
      header.tabIndex = -1;
      header.focus();
    }
  }
  mostrar();
  return () => {
    ativo = false;
    fechar();
    root.replaceChildren();
  };
}
