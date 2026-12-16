import { servidor } from './servidor';
import { fundamentos } from './fundamentos';
import { dados } from './dados';
import { bilheteria } from './bilheteria';
import { desenhar, type Plano } from './arte';
import type { Aula } from '../../data/curso';
import { retrato } from '../../scripts/nina';
import type { Cena, Palco } from './tipos';
import { chuva } from './chuva';
import './praca.css';
const cenas: Record<string, Cena> = { ...servidor, ...fundamentos, ...chuva, ...bilheteria, ...dados };
export function montarPraca(
  root: HTMLElement,
  aula: Pick<Aula, 'id' | 'practice' | 'sections'>,
  salvar: () => Promise<string>,
) {
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  root.innerHTML = `<div class="noite">
 <div class="bib-fala"><canvas width="14" height="14" aria-hidden="true"></canvas><p></p></div>
 <div class="cenario"><div class="janela"><canvas class="bairro" width="288" height="126" aria-hidden="true"></canvas><div class="objeto"></div></div>
 <section><h2 tabindex="-1"></h2><div class="operar"></div><p role="status"></p><button data-fim hidden>Concluir aula</button></section></div>
 <details class="oficio"><summary>Como funciona no código</summary><p></p><pre tabindex="0"><code></code></pre><p></p></details>
 <div class="bib-rodape"><button class="sec" data-repetir>Recomeçar</button><button class="sec" data-mov></button><a href="?modo=texto">Caderno da aula</a></div></div>`;
  get('.oficio p').textContent = aula.sections[0].text;
  get('.oficio code').textContent = aula.sections[0].example!;
  get('.oficio p:last-child').textContent = aula.sections[1].text;
  const tela = get<HTMLCanvasElement>('.bairro'),
    nina = get<HTMLCanvasElement>('.bib-fala canvas');
  const objeto = get('.objeto'),
    comandos = get('.operar'),
    fim = get<HTMLButtonElement>('[data-fim]'),
    status = get('[role=status]');
  let t = 0,
    x = 13,
    pausa = matchMedia('(prefers-reduced-motion: reduce)').matches,
    ativo = true;
  let plano: Plano;
  const botao: Palco['botao'] = (texto, agir, pai = comandos) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto;
    b.onclick = agir;
    pai.append(b);
    return b;
  };
  const campo: Palco['campo'] = (nome, v, acao, pai = comandos) => {
    const l = document.createElement('label'),
      i = document.createElement('input');
    l.textContent = nome;
    i.value = v;
    i.autocomplete = 'off';
    i.spellcheck = false;
    i.oninput = () => acao(i.value);
    l.append(i);
    pai.append(l);
    return i;
  };
  function pintar() {
    if (!ativo) return;
    if (pausa) x = plano.alvo;
    const d = plano.alvo - x;
    x += Math.sign(d) * Math.min(9, Math.abs(d));
    desenhar(tela, plano, t, x, Math.abs(d) > 1);
    retrato(nina, pausa ? 3 : t);
  }
  function montar() {
    t = 0;
    x = 13;
    plano = { lugar: 'rua', luz: false, faixa: 'CINE PRAÇA', lugares: 0, alvo: 13 };
    comandos.replaceChildren();
    objeto.replaceChildren();
    objeto.inert = false;
    status.textContent = '';
    fim.hidden = true;
    fim.disabled = false;
    cenas[aula.id]({
      objeto,
      comandos,
      plano,
      campo,
      botao,
      falar(texto, objetivo) {
        get('.bib-fala p').innerHTML = '<strong>Nina</strong> · ';
        get('.bib-fala p').append(texto);
        get('h2').textContent = objetivo;
      },
      mostrar(msg, feito = false) {
        status.textContent = msg;
        status.dataset.ok = String(feito);
        fim.hidden = !feito;
        pintar();
      },
    });
    pintar();
  }
  montar();
  const mov = get('button[data-mov]');
  const ajustar = () => {
    root.dataset.pausa = String(pausa);
    mov.textContent = pausa ? 'Animar bairro' : 'Pausar animação';
    pintar();
  };
  mov.onclick = () => {
    pausa = !pausa;
    ajustar();
  };
  ajustar();
  get('[data-repetir]').onclick = () => {
    montar();
    get('h2').focus();
  };
  const timer = window.setInterval(() => {
    if (!pausa && !document.hidden) {
      t += 0.08;
      pintar();
    }
  }, 80);
  fim.onclick = async () => {
    fim.disabled = true;
    try {
      const saldo = await salvar();
      if (!ativo) return;
      const prox = root.closest('article')!.querySelector<HTMLAnchorElement>('[data-proxima-aula]')!;
      const link = prox.cloneNode(true) as HTMLElement;
      link.removeAttribute('data-proxima-aula');
      link.className = 'bib-proxima';
      const arquivo = comandos.querySelector('a[download]');
      const tarefa = document.createElement('p');
      tarefa.textContent = aula.practice.prompt;
      const detalhe = document.createElement('details');
      const sum = document.createElement('summary');
      sum.textContent = 'Leve para o seu projeto';
      detalhe.append(sum, tarefa);
      get('h2').textContent = 'Aula concluída';
      get('.bib-fala p').textContent = status.textContent;
      comandos.replaceChildren(link, detalhe);
      if (arquivo) comandos.append(arquivo);
      status.textContent = saldo;
      fim.hidden = true;
      objeto.inert = true;
      get('h2').focus();
    } catch {
      fim.disabled = false;
      status.textContent = 'Não foi possível salvar. Confira se o navegador permite armazenamento local.';
    }
  };

  return () => {
    ativo = false;
    clearInterval(timer);
  };
}
