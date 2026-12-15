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
  const fim = () => i === etapas.length - 1;
  const cartaz = (label: string, hora: string) =>
    `<div class="convite"><small>${label}</small><strong>O avião de papel</strong><span>Sábado · <b data-hora>${hora}</b>h</span></div>`;
  const codigo = (editavel: boolean) =>
    `<div class="codigo"><small>index.html</small><code>&lt;p&gt;Sábado · ${editavel ? '<input aria-label="Hora da sessão" inputmode="numeric" maxlength="2" value="18" data-hora-edit>' : '<b data-hora>18</b>'}h&lt;/p&gt;</code></div>`;
  function cena() {
    if (!git)
      switch (i) {
        case 0:
          return (
            '<div class="bilhete"><small>Davi · Cabine de projeção</small><strong>“A sessão é às 19h. O convite que recebi está certo?”</strong></div>' +
            botao('conferir', 'Projetar convite do Davi')
          );
        case 1:
          return cartaz('Convite recebido por Davi', '18');
        case 2:
        case 3:
          return codigo(i === 3) + cartaz('Prévia no navegador', '18');
        case 4:
          return cartaz('Sua prévia', '19') + cartaz('No celular do Davi', '18');
        default:
          return '<div class="bilhete"><small>Mensagem do Davi</small><strong>“Atualizei a página. Agora aparece sábado, às 19h!”</strong></div>';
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
      case 2:
        return '<div class="bilhete"><small>Exemplo · Usuário nina</small><strong>github.com/<b>nina</b></strong>Use seus dados somente no site do GitHub.</div>';
      case 3:
        return (
          '<div class="bilhete"><small>Simulação · Caixa da Nina</small>' +
          botao('carta', 'Abrir mensagem de exemplo', true) +
          '</div>'
        );
      case 4:
        return `<div class="config"><small>Simulação · nina / cinema-na-praca</small><label>Visibilidade <select data-priv><option>Public</option><option>Private</option></select></label><label><input type="checkbox" data-readme> Add README</label><span data-lista>Pasta vazia</span></div>`;
      case 5:
        return '<div class="bilhete"><small>Repository name · Nome do repositório</small><strong>cinema-na-praca</strong>Private · Add README</div>';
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
          : i === 3
            ? bot('carta').textContent === 'Mensagem aberta'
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
    b.textContent = git
      ? [
          'Comparar versões',
          'Criar minha conta',
          'Já tenho conta',
          'Ensaiar com a Nina',
          'Fazer no GitHub',
          'Abri meu repositório',
          'Vi o README no GitHub · Concluir',
        ][i]
      : [
          'Abrir o convite',
          'Ver o arquivo',
          'Minha vez',
          'Comparar com o celular',
          'Ver a resposta do Davi',
          'Concluir aula',
        ][i];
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
    const ensaio = git ? i === 4 : i === 2 || i === 4;
    const acao = git ? 'Conferir a pasta' : i === 2 ? 'Ver a Nina corrigir' : 'Publicar na simulação';
    const tela = git && i >= 2;
    root.dataset.pausa = String(pausa);
    root.innerHTML = `<div class="estreia" data-passo="${i}">
  <div class="est-palco ${tela ? 'cabine' : ''}"><canvas data-palco width="${tela ? 480 : 360}" height="${tela ? 264 : 144}" aria-hidden="true"></canvas>
  <div class="est-legenda"><span>${git ? 'Bastidores' : 'Cinema na Praça'}</span><span>${i + 1} / ${etapas.length}</span></div></div>
  <div class="est-conteudo">
  <div class="bib-fala"><canvas data-nina width="14" height="14" aria-hidden="true"></canvas><div><small>Nina</small><h2 tabindex="-1"></h2></div></div>
  <p data-fala></p>
  <div class="est-objeto">${cena()}</div>
  <p role="status" data-retorno></p>
  <div class="bib-acoes">${item.url && item.acao ? link(item.url, item.acao) : ''}${git && i === 2 ? '<a href="https://github.com/login" target="_blank" rel="noopener">Já tenho conta · Entrar ↗</a>' : ''}${!git && fim() ? botao('baixar', 'Baixar index.html', true) : ''}${botao('seguir', ensaio ? acao : 'Continuar')}</div>
  </div></div>
  <div class="bib-rodape">${i ? botao('voltar', '← Voltar', true) : ''}${botao('pausa', pausa ? 'Animar cena' : 'Pausar cena', true)}<a href="?modo=texto">Caderno da aula</a></div>`;
    get('h2').textContent = item.title;
    get('[data-fala]').textContent = item.text;
    if ((!git && i === 0) || (git && i < 2) || (!git && i === 3)) bot('seguir').hidden = true;
    else if (!ensaio) liberar('');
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
        `<small>Cinema na Praça</small><h2 tabindex="-1">Aula concluída!</h2><p>${git ? 'O repositório está pronto. Vamos abrir uma cópia no seu computador.' : 'Seu cartaz já tem a hora certa. Como guardar a versão certa quando houver mais mudanças?'}</p><p role="status" data-registro></p><div class="bib-acoes">${git ? '' : botao('baixar', 'Baixar index.html', true)}<a class="bib-proxima" data-bib-proxima href="${destino}">${git ? 'Instalar as ferramentas' : 'Guardar versões no GitHub'} →</a></div>`;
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
      i = salvando || (!git && i === 2) ? 0 : i - 1;
      salvando = false;
      montar();
      return;
    }
    if (salvando) return;
    if (id === 'conferir') {
      get('.est-objeto').innerHTML = cartaz('Convite do Davi', '18');
      tempo = 0;
      pintar();
      bot('seguir').hidden = false;
      liberar(
        'No telão são 18h, uma hora antes do combinado. Este convite é uma página da web. Vamos abrir o arquivo que fornece esse horário.',
      );
      bot('seguir').textContent = 'Abrir o arquivo do convite';
      bot('seguir').focus();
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
      bot('seguir').hidden = false;
      liberar(
        hora === 19
          ? 'Você achou a hora certa. Mas por que existe outro arquivo chamado final-2? Vamos consultar o histórico.'
          : 'Essa cópia ainda diz 18h. Abra outra ou veja como descobrir a versão certa pelo histórico.',
      );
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
    if (id === 'carta') {
      tempo = 0;
      alvo.textContent = 'Mensagem aberta';
      aviso('Nina confirmou o e-mail dela. Use a mensagem enviada para você. Nunca compartilhe o código.');
      return;
    }
    if (id === 'abrir') {
      const doc = get('[data-doc]');
      doc.hidden = !doc.hidden;
      tempo = 0;
      pintar();
      return;
    }
    if (id !== 'seguir') return;
    if (!git && i === 0) {
      i = 2;
      montar();
      return;
    }
    if (!feito) {
      if (git) {
        if (get<HTMLSelectElement>('select').value !== 'Private')
          return aviso(
            'Public deixaria o código aberto. Escolha Private para guardar o rascunho com acesso restrito.',
          );
        if (!get<HTMLInputElement>('[data-readme]').checked)
          return aviso('A pasta está vazia. Ative Add README para começar com um arquivo.');
        liberar('A pasta da Nina está privada e já tem uma apresentação. Agora repita neste navegador.');
      } else if (i === 2) {
        atualizarHora('19');
        if (!pausa) {
          get('.codigo b').animate(
            [{ background: '#6cb8ff', color: '#06132a' }, { background: 'transparent' }],
            900,
          );
          get('.convite').animate(
            [
              { transform: 'translateY(-9px)', opacity: 0.45 },
              { transform: 'translateY(0)', opacity: 1 },
            ],
            { delay: 300, duration: 500 },
          );
        }
        liberar(
          'Só o texto dentro das marcas aparece na página. O navegador usa as marcas para organizar o parágrafo.',
        );
      } else {
        atualizarHora('19');
        if (!pausa)
          get('.convite:last-child').animate(
            [
              { transform: 'translateY(-20px)', opacity: 0 },
              { transform: 'translateY(0)', opacity: 1 },
            ],
            650,
          );
        liberar('O navegador do Davi recebeu a nova página. O endereço do convite continua igual.');
      }
      return;
    }
    if (fim()) void concluir();
    else {
      i++;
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
