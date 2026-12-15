import { bia } from '../cliques/bia';
import { retrato } from '../../scripts/nina';
import { concluirNaConta, lerProgressoLocal } from '../../scripts/curso-conta';
import bancada from '../cliques/bancada.png';
import horta from '../cliques/horta.png';
import cinema from '../cliques/cinema.png';
import radio from '../cliques/radio.png';
import type { Cena, Roteiros } from './cena';
import './lab.css';

export function abrir(root: HTMLElement, id: string, roteiro: Roteiros[string], continuar?: () => void) {
  const chave = 'curso.cena.1:' + id;
  let solo = false,
    feito = false;
  try {
    solo = !continuar && sessionStorage.getItem(chave) === 'solo';
  } catch {}
  const web = id.startsWith('web-');
  const nome = web ? 'Nina' : 'Bia';
  const botao = (attr: string, label: string) => `<button type="button" ${attr}>${label}</button>`;
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  let intervalo = 0;
  const retratar = () => {
    clearInterval(intervalo);
    const canvas = get<HTMLCanvasElement>('canvas');
    let t = 0;
    const pintar = () => {
      (web ? retrato : bia)(canvas, t);
      t += 0.12;
      if (t > 2.4) clearInterval(intervalo);
    };
    pintar();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) intervalo = window.setInterval(pintar, 120);
  };
  function montar(foco = false) {
    const cena: Cena = roteiro(solo);
    const valores = cena.ferramentas.map((f) => f.inicio);
    root.innerHTML = `<div class="fala"><canvas width="14" height="14" aria-hidden="true"></canvas><p tabindex="-1"><strong>${nome}</strong> · ${cena.historia}</p></div>
 <div class="mesa"><figure><div class="vista" aria-hidden="true"></div><figcaption></figcaption></figure>
 <section><small>${solo ? 'Agora é com você' : 'Experimente'} · Simulação</small><h2>${cena.pedido}</h2>
 <div class="comandos"></div><p class="pista" role="status" aria-atomic="true"></p>
 <div class="saida">${botao('data-ok hidden', '')}${botao('data-reset', 'Recomeçar')}</div></section></div>
 <footer>${solo ? botao('data-voltar', 'Rever exemplo') : ''}${continuar ? botao('data-saltar', 'Ir direto à prática') : ''}${id === 'ia-missao' ? '' : '<a href="?modo=texto">Caderno da aula</a>'}</footer>`;
    const imagem = get('.vista');
    imagem.style.backgroundImage =
      'url(' + { bancada, horta, cinema, radio }[cena.fundo || 'bancada'].src + ')';
    const campos = get('.comandos');
    const ok = get<HTMLButtonElement>('[data-ok]');
    const status = get('.pista');
    function atualizar() {
      const q = cena.desenhar(...valores);
      if (imagem.dataset.ultimo !== q.imagem) {
        imagem.innerHTML = q.imagem;
        imagem.dataset.ultimo = q.imagem;
      }
      get('figcaption').textContent = q.resumo;
      status.textContent = q.dica;
      status.dataset.pronto = String(q.pronto);
      ok.hidden = !q.pronto;
      ok.textContent = continuar
        ? 'Praticar no projeto →'
        : solo
          ? 'Concluir aula'
          : 'Resolver outro pedido →';
    }
    cena.ferramentas.forEach((f, i) => {
      const div = document.createElement('div');
      campos.append(div);
      if (f.links) {
        div.setAttribute('role', 'navigation');
        div.setAttribute('aria-label', f.nome);
        f.links.forEach((nome, j) => {
          const a = document.createElement('a');
          a.href = '#destino-feira';
          a.textContent = nome;
          a.onclick = (e) => {
            e.preventDefault();
            valores[i] = j + 1;
            atualizar();
            get('figcaption').focus({ preventScroll: true });
          };
          div.append(a);
        });
        get('figcaption').id = 'destino-feira';
        get('figcaption').tabIndex = -1;
      } else if (f.opcoes) {
        div.setAttribute('role', 'group');
        div.setAttribute('aria-label', f.nome);
        div.innerHTML =
          '<b>' +
          f.nome +
          '</b>' +
          f.opcoes.map((t, j) => botao('aria-pressed="' + (j === f.inicio) + '"', t)).join('');
        const botoes = div.querySelectorAll('button');
        botoes.forEach(
          (b, j) =>
            (b.onclick = () => {
              valores[i] = j;
              botoes.forEach((outro) => outro.setAttribute('aria-pressed', String(b === outro)));
              atualizar();
            }),
        );
      } else {
        const label = document.createElement('label');
        const input = document.createElement('input');
        const output = document.createElement('span');
        input.setAttribute('aria-label', f.nome);
        if (f.campo) {
          input.type = 'text';
          input.inputMode = id === 'ia-metricas' ? 'text' : 'decimal';
          input.step = 'any';
        } else if (f.max !== undefined) {
          input.type = 'range';
          input.min = String(f.min);
          input.max = String(f.max);
          input.value = String(f.inicio);
          output.textContent = f.inicio + (f.unidade || '');
        } else input.type = 'checkbox';
        label.append(f.nome, output, input);
        div.append(label);
        input.oninput = () => {
          valores[i] =
            input.type === 'checkbox'
              ? Number(input.checked)
              : input.value.trim()
                ? Number(input.value.replace(',', '.'))
                : NaN;
          if (input.type === 'range') output.textContent = input.value + (f.unidade || '');
          atualizar();
        };
      }
    });
    function mudar(nova: boolean) {
      solo = nova;
      try {
        sessionStorage.setItem(chave, solo ? 'solo' : 'guia');
      } catch {}
      montar(true);
    }
    if (solo) get('[data-voltar]').onclick = () => mudar(false);
    get('[data-reset]').onclick = () => montar(true);
    if (id === 'ia-entrega') {
      const baixar = document.createElement('a');
      baixar.download = 'entrega.txt';
      baixar.textContent = 'Baixar nota';
      baixar.onclick = () => {
        baixar.href =
          'data:text/plain;charset=utf-8,' + encodeURIComponent(get('figcaption').textContent || '');
      };
      baixar.href = '#';
      get('footer').append(baixar);
    }
    if (continuar) get('[data-saltar]').onclick = continuar;
    ok.onclick = async () => {
      if (continuar) {
        continuar();
        return;
      }
      if (!solo) {
        mudar(true);
        return;
      }
      if (feito) return;
      try {
        const antes = lerProgressoLocal().includes(id);
        const saldo = await concluirNaConta(id);
        feito = true;
        const prox = root.closest('article')?.querySelector<HTMLAnchorElement>('[data-proxima-aula]');
        const final = get('section');
        final.innerHTML = `<small>Aula concluída · ${antes ? 'Revisão' : '+10 moedas'}</small><h2 tabindex="-1">${status.textContent}</h2><p>Progresso salvo neste navegador. Saldo de ${saldo.coins} moedas.</p><a class="proxima" href="${prox?.href || '/curso/'}">${prox?.textContent || 'Voltar ao curso'}</a>${botao('data-repetir', 'Praticar outra vez')}`;
        get('.fala p').textContent = cena.pedido;
        get('[data-repetir]').onclick = () => mudar(false);
        get('h2').focus();
      } catch {
        status.textContent = 'Seu navegador bloqueou o salvamento. Libere o armazenamento e tente de novo.';
      }
    };
    feito = false;
    atualizar();
    retratar();
    if (foco) {
      get('.fala p').focus({ preventScroll: true });
      root.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  root.hidden = false;
  montar();
  return () => clearInterval(intervalo);
}
