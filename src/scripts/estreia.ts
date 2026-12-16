import type { Aula } from '../data/curso';
import { praca } from './cinema-cena';
import { cabine } from './github-cena';
import { retrato } from './nina';
import '../styles/estreia.css';

const botao = (id: string, label: string, sec = false) =>
  `<button type="button" class="${sec ? 'sec' : ''}" data-acao="${id}">${label}</button>`;
const link = (url: string, label: string) =>
  `<a class="bib-proxima" target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`;
const arquivo = `<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cinema na Praça</title>
<style>
body {background:#0a1830;color:#eaf1fb;text-align:center;font:20px system-ui;margin:15vh auto}
h1 {color:#6cb8ff}
</style>
<h1>O avião de papel</h1>
<p>Sábado · 19h</p>
<p>Praça da Biblioteca</p>
</html>`;

export function montarEstreia(
  root: HTMLElement,
  aula: Pick<Aula, 'id' | 'sections'>,
  usuario: string,
  salvar: () => Promise<string>,
) {
  const git = aula.id === 'web-github';
  const chave = 'curso.estreia.' + usuario + '.' + aula.id;
  const etapas = aula.sections;
  let i = 0;
  try {
    const n = Number(localStorage.getItem(chave));
    if (Number.isInteger(n) && n >= 0 && n < etapas.length) i = n;
  } catch {}
  let tempo = 0,
    pausa = matchMedia('(prefers-reduced-motion: reduce)').matches,
    timer = 0;
  let feito = false,
    vivo = true,
    salvando = false;
  const projetar = git ? cabine() : null;
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const bot = (id: string) => get<HTMLButtonElement>('[data-acao="' + id + '"]');
  // Os números preservam a retomada de quem já abriu a primeira versão das aulas.
  const passos = git ? [0, 1, 4, 6] : [0, 3, 4];
  i = passos.find((n) => n >= i) ?? passos.at(-1)!;
  const fim = () => i === passos.at(-1);
  const manual = (git ? [2, 3, 5, 6] : [2, 5])
    .map((n) => {
      const item = etapas[n];
      const parte = document.createElement('p');
      parte.textContent = item.text;
      return parte.outerHTML + (item.url && item.acao ? link(item.url, item.acao) : '');
    })
    .join('');
  const cartaz = (label: string, hora: string) =>
    `<div class="convite"><small>${label}</small><strong>O avião de papel</strong><span>Sábado · <b data-hora>${hora}</b>h</span></div>`;
  function cena() {
    if (!git) {
      if (i === 0)
        return (
          '<div class="bilhete"><small>Davi · Cabine de projeção</small><strong>“A sessão é às 19h. O convite que recebi está certo?”</strong></div>' +
          cartaz('Convite do Davi', '18') +
          botao('conferir', 'Abrir o arquivo do convite')
        );
      if (i === 3)
        return (
          '<div class="codigo"><small>index.html</small><code>&lt;p&gt;Sábado · <input aria-label="Hora da sessão" inputmode="numeric" maxlength="2" value="18" data-hora-edit>h&lt;/p&gt;</code></div>' +
          cartaz('Prévia no navegador', '18')
        );
      return (
        cartaz('Sua prévia', '19') +
        cartaz('No celular do Davi', '18') +
        botao('recarregar', 'Recarregar o celular', true) +
        botao('publicar', 'Publicar a prévia')
      );
    }
    switch (i) {
      case 0:
        return (
          '<div class="copias">' +
          ['cartaz.html', 'final.html', 'final-2.html']
            .map((nome, k) => botao('copia' + k, nome, true))
            .join('') +
          '</div><div data-leitura>Escolha um arquivo para ver o convite.</div>'
        );
      case 1:
        return (
          '<div class="copias">' +
          botao('antes', '16h10 · Cria o convite', true) +
          botao('depois', '16h25 · Corrige a hora', true) +
          '</div>' +
          cartaz('index.html · 16h10', '18')
        );
      case 4:
        return `<div class="config"><small>Simulação · nina /</small><label>Repository name <input data-repo maxlength="32" autocomplete="off"></label><label>Visibilidade <select data-priv><option>Public</option><option>Private</option></select></label><label><input type="checkbox" data-readme> Add README</label><span data-lista>Pasta vazia</span></div>`;
      default:
        return (
          '<div class="bilhete"><small>Exemplo · nina / cinema-na-praca</small>' +
          botao('abrir', 'README.md', true) +
          '<span data-doc hidden># cinema-na-praca</span></div>'
        );
    }
  }
  function pintar() {
    const canvas = get<HTMLCanvasElement>('[data-palco]');
    if (root.querySelector('[data-registro]')) {
      praca(canvas, tempo, true);
      return;
    }
    retrato(get<HTMLCanvasElement>('[data-nina]'), tempo);
    if (projetar && i >= 2 && !salvando) {
      const ativo =
        i === 4
          ? get<HTMLInputElement>('[data-readme]').checked
          : i === 6
            ? !get('[data-doc]').hidden
            : feito;
      projetar(canvas, tempo, Math.min(i - 2, 3), ativo, pausa ? 2 : tempo);
    } else {
      praca(canvas, tempo, true);
      const c = canvas.getContext('2d')!;
      const alvo = root.querySelector<HTMLElement>('.convite [data-hora]');
      const hora =
        git && i === 0
          ? get('[data-leitura]').textContent?.match(/(18|19)h/)?.[1]
          : i === 4 && !git && !feito
            ? '18'
            : alvo?.textContent;
      if (hora) {
        c.fillStyle = '#101f46cf';
        c.fillRect(106, 39, 144, 58);
        c.textAlign = 'center';
        c.fillStyle = '#fff2cc';
        c.font = 'bold 10px monospace';
        c.fillText('O AVIÃO DE PAPEL', 178, 55);
        c.fillStyle = hora === '19' ? '#89efcb' : '#ffbf87';
        c.font = 'bold 19px monospace';
        c.fillText(hora + 'h', 178, 77);
        c.fillStyle = '#cadcf9';
        c.font = 'bold 7px monospace';
        c.fillText(
          !git && i === 4 ? 'CELULAR DO DAVI' : git ? 'VERSÃO ABERTA' : i === 1 ? 'CONVITE' : 'PRÉVIA',
          178,
          90,
        );
      }
    }
  }
  function animar() {
    clearInterval(timer);
    pintar();
    if (!pausa)
      timer = window.setInterval(() => {
        tempo += 0.1;
        pintar();
      }, 100);
  }
  function aviso(s: string) {
    get('[data-retorno]').textContent = s;
    pintar();
  }
  function liberar(s: string) {
    feito = true;
    aviso(s);
    const b = bot('seguir');
    b.disabled = false;
    b.textContent = fim()
      ? 'Concluir aula'
      : git
        ? i === 0
          ? 'Consultar o histórico'
          : 'Preparar o repositório'
        : 'Conferir no celular';
  }
  function atualizarHora(valor: string) {
    for (const el of root.querySelectorAll<HTMLElement>('[data-hora]')) {
      el.textContent = valor || '–';
      if (!pausa) el.animate([{ opacity: 0.25 }, { opacity: 1 }], 450);
    }
  }
  function montar(foco = true) {
    const item = etapas[i];
    feito = false;
    tempo = 0;
    try {
      localStorage.setItem(chave, String(i));
    } catch {}
    const acao = 'Criar repositório na simulação';
    const tela = git && i >= 2;
    root.dataset.pausa = String(pausa);
    root.innerHTML = `<div class="estreia" data-passo="${i}">
  <div class="est-palco ${tela ? 'cabine' : ''}"><canvas data-palco width="${tela ? 480 : 360}" height="${tela ? 264 : 144}" aria-hidden="true"></canvas>
  <div class="est-legenda"><span>${git ? 'Bastidores' : 'Cinema na Praça'}</span><span>${passos.indexOf(i) + 1} / ${passos.length}</span></div></div>
  <div class="est-conteudo">
  <div class="bib-fala"><canvas data-nina width="14" height="14" aria-hidden="true"></canvas><div><small>Nina</small><h2 tabindex="-1"></h2></div></div>
  <p data-fala></p>
  <div class="est-objeto">${cena()}</div>
  <p role="status" data-retorno></p>
  <div class="bib-acoes">${!git && fim() ? botao('baixar', 'Baixar index.html', true) : ''}${botao('seguir', acao)}</div>
  </div></div>
  <details class="guia-real"><summary>${git ? 'Criar conta e repositório no GitHub' : 'Abrir o HTML no meu computador'}</summary>${manual}</details><div class="bib-rodape">${i ? botao('voltar', '← Voltar', true) : ''}${botao('pausa', pausa ? 'Animar cena' : 'Pausar cena', true)}<a href="?modo=texto">Caderno da aula</a></div>`;
    get('h2').textContent = item.title;
    get('[data-fala]').textContent = item.text;
    bot('seguir').hidden = !(git && i === 4);
    if (git && i === 0)
      get('[data-fala]').textContent =
        'O filme começa às 19h. Compare pelo menos duas cópias e encontre a que traz esse horário. Dá para confiar no nome do arquivo?';
    if (git && i === 4)
      get('[data-fala]').textContent = 'Dê o nome cinema-na-praca ao repositório da Nina. ' + item.text;
    if (git && i === 6)
      get('[data-fala]').textContent =
        'Nina criou um repositório privado. Abra o arquivo e confira se o título corresponde ao projeto.';
    if (!git && i === 3)
      get('[data-fala]').textContent =
        'O navegador lê o arquivo index.html. As marcas <p> e </p> delimitam um parágrafo. Troque 18 por 19 entre elas e observe o cartaz.';
    if (!git && fim())
      get('[data-fala]').textContent =
        'Seu arquivo já mudou. Descubra se atualizar o celular basta para receber a nova hora. Depois publique a correção e confira o convite de novo.';
    if (!git && i === 3) {
      const campo = get<HTMLInputElement>('[data-hora-edit]');
      campo.onfocus = () => campo.select();
      campo.oninput = () => {
        const h = campo.value;
        atualizarHora(h);
        bot('seguir').hidden = h !== '19';
        if (h === '19') liberar('O navegador já mostra 19h. Quem mais consegue ver a correção?');
        else
          aviso(
            !/^([01]?\d|2[0-3])$/.test(h)
              ? 'Digite uma hora de 0 a 23.'
              : 'A prévia mudou. O Davi pediu 19h.',
          );
      };
    }
    if (git && i === 4) {
      const config = get('.config');
      config.onchange = () => {
        const privado = get<HTMLSelectElement>('select').value === 'Private';
        const readme = get<HTMLInputElement>('[data-readme]').checked;
        get('[data-lista]').textContent = readme ? '└ README.md' : 'Pasta vazia';
        feito = false;
        tempo = 0;
        pintar();
        bot('seguir').textContent = acao;
        aviso(
          privado
            ? 'Private · Só pessoas com permissão podem acessar.'
            : 'Public · Qualquer pessoa pode ler os arquivos.',
        );
      };
    }
    animar();
    if (foco) {
      get('h2').focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    }
  }
  async function concluir() {
    salvando = true;
    bot('seguir').disabled = true;
    aviso('Salvando…');
    try {
      const msg = await salvar();
      if (!vivo) return;
      try {
        localStorage.removeItem(chave);
      } catch {}
      const destino =
        root.closest('article')?.querySelector<HTMLAnchorElement>('[data-proxima-aula]')?.href ||
        '/curso/#trilha-web';
      get('.estreia').dataset.passo = 'fim';
      const tela = get<HTMLCanvasElement>('[data-palco]');
      tela.width = 360;
      tela.height = 144;
      get('.est-conteudo').innerHTML =
        `<small>Cinema na Praça</small><h2 tabindex="-1">Aula concluída!</h2><p>${git ? 'O repositório da simulação está pronto. Use o guia abaixo para criar o seu e trazer uma cópia para o computador.' : 'Seu cartaz já tem a hora certa. Como guardar a versão certa quando houver mais mudanças?'}</p><p role="status" data-registro></p><div class="bib-acoes">${git ? '' : botao('baixar', 'Baixar index.html', true)}<a class="bib-proxima" data-bib-proxima href="${destino}">${git ? 'Instalar as ferramentas' : 'Guardar versões no GitHub'} →</a></div>`;
      get('[data-registro]').textContent = msg;
      get('h2').focus();
      bot('voltar').textContent = 'Rever aula';
      pintar();
    } catch {
      if (vivo) {
        salvando = false;
        aviso('Confira sua conexão e tente salvar novamente.');
        bot('seguir').disabled = false;
      }
    }
  }
  function clique(e: MouseEvent) {
    const alvo = (e.target as Element).closest('button');
    if (!alvo) return;
    const id = alvo.dataset.acao!;
    if (id === 'pausa') {
      pausa = !pausa;
      root.dataset.pausa = String(pausa);
      alvo.textContent = pausa ? 'Animar cena' : 'Pausar cena';
      animar();
      return;
    }
    if (id === 'baixar') {
      const url = URL.createObjectURL(new Blob([arquivo], { type: 'text/html;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      return;
    }
    if (id === 'voltar') {
      if (salvando && !root.querySelector('[data-registro]')) return;
      i = salvando ? 0 : passos[passos.indexOf(i) - 1];
      salvando = false;
      montar();
      return;
    }
    if (salvando) return;
    if (id === 'conferir') {
      i = 3;
      montar();
      return;
    }
    if (id === 'publicar') {
      alvo.disabled = true;
      aviso('A versão de 19h está no servidor. Peça a página outra vez pelo celular.');
      return;
    }
    if (id === 'recarregar') {
      if (!bot('publicar').disabled)
        return aviso('O servidor ainda entrega 18h. Publique a sua prévia para substituir o convite antigo.');
      atualizarHora('19');
      bot('seguir').hidden = false;
      liberar(
        'Davi recebeu o convite das 19h no mesmo endereço. Baixe o arquivo para conferir como o navegador lê o parágrafo.',
      );
      return;
    }
    if (id.startsWith('copia')) {
      const hora = id === 'copia1' ? 19 : 18;
      const lista = get('[data-leitura]');
      if (!alvo.hasAttribute('aria-pressed')) {
        if (!lista.querySelector('div')) lista.replaceChildren();
        const linha = document.createElement('div');
        linha.textContent = alvo.textContent + ' · Sábado às ' + hora + 'h';
        linha.dataset.copia = id;
        lista.prepend(linha);
        alvo.setAttribute('aria-pressed', 'true');
      } else lista.prepend(get('[data-copia=' + id + ']'));
      tempo = 0;
      pintar();
      if (!pausa)
        lista.firstElementChild?.animate(
          [
            { transform: 'translateX(16px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 },
          ],
          350,
        );
      if (lista.children.length >= 2 && lista.querySelector('[data-copia=copia1]')) {
        bot('seguir').hidden = false;
        liberar(
          'final.html mostra 19h. O nome final-2.html engana. O histórico registra o motivo da correção.',
        );
      } else aviso('Confira outra cópia até encontrar a de 19h e uma de 18h.');
      return;
    }
    if (id === 'antes' || id === 'depois') {
      const nova = id === 'depois';
      atualizarHora(nova ? '19' : '18');
      get('.convite small').textContent = nova ? 'index.html · 16h25' : 'index.html · 16h10';
      bot('seguir').hidden = !nova;
      if (nova) liberar('Nina mudou 18h para 19h. O Git registra cada versão que a equipe decide guardar.');
      else aviso('Aqui ainda aparece 18h. Abra a correção das 16h25.');
      return;
    }
    if (id === 'abrir') {
      const doc = get('[data-doc]');
      doc.hidden = false;
      bot('seguir').hidden = false;
      liberar(
        'O título corresponde ao repositório. A apresentação já está guardada. O cartaz ainda precisa ser enviado.',
      );
      return;
    }
    if (id !== 'seguir') return;
    if (git && i === 4) {
      if (get<HTMLInputElement>('[data-repo]').value.trim() !== 'cinema-na-praca')
        return aviso('Use cinema-na-praca para formar o endereço github.com/nina/cinema-na-praca.');
      if (get<HTMLSelectElement>('[data-priv]').value !== 'Private')
        return aviso('Public deixa o rascunho aberto. Selecione Private.');
      if (!get<HTMLInputElement>('[data-readme]').checked)
        return aviso('A pasta está vazia. Ative Add README para começar com um arquivo.');
    }
    if (fim()) void concluir();
    else {
      i = passos[passos.indexOf(i) + 1];
      montar();
    }
  }
  root.addEventListener('click', clique);
  montar(false);
  return () => {
    vivo = false;
    clearInterval(timer);
    root.removeEventListener('click', clique);
    root.replaceChildren();
  };
}
