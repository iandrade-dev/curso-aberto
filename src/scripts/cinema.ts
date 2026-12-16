import { projetor } from './projecao';
import { retrato } from './nina';
import { praca } from './cinema-cena';
import '../styles/cinema.css';

export function montarCinema(root: HTMLElement, usuario: string, salvar: () => Promise<string>) {
  const roteiro = {
    abertura: 'Cinema na praça',
    caminho: 'Dois aparelhos',
    terminal: 'Uma prévia local',
    cabine: 'Ensaio de projeção',
    fim: 'Aula concluída',
  };
  type Cena = keyof typeof roteiro;
  const cenas = Object.keys(roteiro) as Cena[];
  let cena: Cena = 'abertura',
    conectado = false;
  const chave = 'curso.web.' + usuario + '.web-ambiente';
  try {
    const anterior = localStorage.getItem(chave);
    if (anterior === 'convite' || anterior === 'mensagem') cena = 'caminho';
    else if (anterior === 'arquivo' || anterior === 'navegador') cena = 'terminal';
    else if (anterior === 'sessao') cena = 'cabine';
    else if (anterior && anterior !== 'fim' && cenas.includes(anterior as Cena)) cena = anterior as Cena;
  } catch {}
  conectado = cena === 'caminho';
  const desenhar = projetor();
  let ligado = false,
    aparelho = '',
    abriu = false,
    comparou = false;
  let porta = cena === 'terminal' ? '3001' : '3000';
  const telas = ['PC 1', 'PC 2'];
  const indiceProjetor = Math.floor(Math.random() * 2);
  const portas = [
    String(3100 + Math.floor(Math.random() * 80)),
    String(4100 + Math.floor(Math.random() * 80)),
  ];
  let tempo = 0,
    inicio = 0,
    ultimo = 0,
    frame = 0,
    vivo = true;
  let pausa = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let feedback = '',
    salvo = '',
    gravando = false;
  const get = (s: string) => root.querySelector<HTMLElement>(s)!;
  const b = (id: string, t: string, sec = false) =>
    `<button type="button" data-acao="${id}" class="${sec ? 'sec' : ''}">${t}</button>`;
  const intro = () => cena === 'abertura' || cena === 'fim';
  function fala() {
    switch (cena) {
      case 'abertura':
        return 'O Davi vai projetar o cartaz na praça. Ele quer conferir o horário no celular. No meu computador, o programa que entrega a página já está ligado. Vamos mandar o endereço que funciona aqui.';
      case 'caminho':
        return 'Quando o navegador lê localhost, procura um servidor no próprio aparelho. Veja em qual tela o pedido encontra o programa que entrega o cartaz. Esse programa é o servidor.';
      case 'terminal':
        return 'Copiei a pasta do cartaz para a cabine. O arquivo sozinho não atende pedidos. O Node.js executa o servidor e o terminal mostra a porta, o número que vem depois dos dois pontos.';
      case 'cabine':
        return 'A equipe abriu duas prévias em portas diferentes. Uma é o rascunho da edição. A outra está no computador ligado ao projetor. Coloque o cartaz das 19h na tela da praça.';
      case 'fim':
        return 'O Davi conferiu o horário na tela. A prévia ainda é local. Para as famílias consultarem de casa, vamos precisar de um endereço público.';
    }
  }
  function palco() {
    return `<div class="cine-palco"><canvas width="360" height="144" aria-hidden="true"></canvas>
      <div class="cine-legenda">${cena === 'fim' ? 'Em projeção · Sábado às 19h' : '18h · Ensaio'}</div></div>`;
  }
  function mesa() {
    let dados = ['Nina · servidor ligado', 'Davi · sem servidor'];
    if (cena === 'terminal')
      dados = [ligado ? 'Servidor na porta 3000' : 'Servidor parado', 'Celular sem servidor'];
    if (cena === 'cabine')
      dados = telas.map(
        (tela, i) =>
          `<strong>${tela}</strong><br>${i === indiceProjetor ? 'Projetor' : 'Rascunho'}<br><code>porta ${portas[i]}</code>`,
      );
    return `<canvas data-localhost width="360" height="144" aria-hidden="true"></canvas>
      <div class="cine-telas">${dados.map((d) => '<div>' + d + '</div>').join('')}</div>`;
  }
  function navegador() {
    return `<form class="cine-controles" data-endereco>
      <label>Porta do navegador<span>localhost:<input name="porta" aria-label="Porta do navegador" inputmode="numeric" maxlength="5" required pattern="[0-9]+" value="${porta}">/</span></label>
      ${
        cena === 'terminal'
          ? '<button data-acao="pc">Abrir no computador</button>'
          : telas.map((nome, i) => `<button data-acao="tela${i}">Abrir no ${nome}</button>`).join('')
      }
    </form>`;
  }
  function bancada() {
    switch (cena) {
      case 'abertura':
        return (
          '<h2>Um link para a cabine</h2><p>Prévia da Nina · Sábado às 19h</p>' +
          b('enviar', 'Enviar localhost:3000 ao Davi')
        );
      case 'caminho':
        return (
          '<h2>localhost:3000</h2><div class="cine-controles">' +
          b('trocar', conectado ? 'Abrir no computador da Nina' : 'Repetir no celular', comparou) +
          (comparou ? b('montar', 'Preparar a prévia na cabine') : '') +
          '</div>'
        );
      case 'terminal':
        return (
          '<h2>Terminal da cabine</h2><p>Simulação · A pasta contém <code>servidor.mjs</code> e <code>public/index.html</code>.</p>' +
          b('energia', ligado ? 'Ctrl+C · Parar servidor' : 'Executar node servidor.mjs', true) +
          navegador() +
          (abriu ? b('ensaio', 'Testar a projeção') : '')
        );
      case 'cabine':
        return (
          '<h2>Qual prévia vai ao telão?</h2>' +
          navegador() +
          (abriu ? b('projetar', 'Projetar o cartaz das 19h') : '')
        );
      case 'fim':
        return '<h2>O avião de papel</h2><p role="status" data-registro></p><a data-bib-proxima class="bib-proxima" hidden>Próxima aula →</a>';
    }
  }
  function pratica() {
    return `<details class="cine-pratica"><summary>Repetir no seu computador com Node.js</summary>
      <ol><li>Baixe <a href="/curso/kit/servidor.mjs" download>servidor.mjs</a> na pasta cinema-na-praca, ao lado da pasta public. Confira se o cartaz está em public/index.html.</li>
      <li>No VS Code, abra essa pasta e escolha Terminal → Novo terminal. Execute <code>node servidor.mjs</code>. Deixe o terminal aberto.</li>
      <li>Na mesma máquina, <a href="http://localhost:3000/" target="_blank" rel="noopener noreferrer">abra localhost:3000</a>. Confira o horário. Pare com Ctrl+C e recarregue para comparar. Ligue de novo para a aula seguinte.</li></ol>
      <p>Se aparecer MODULE_NOT_FOUND, confira a pasta e o nome do arquivo. Se a porta estiver ocupada, pare a execução anterior com Ctrl+C. Uma resposta 404 indica que o servidor respondeu. Confira o caminho do cartaz.</p></details>`;
  }
  function pintar() {
    const local = root.querySelector<HTMLCanvasElement>('[data-localhost]');
    if (local) {
      const demo = cena === 'caminho';
      const final = cena === 'cabine';
      const atual = demo ? Number(conectado) : Number(aparelho === 'tela1');
      const teste = demo || !!aparelho;
      const resposta = final ? porta === portas[atual] : demo ? !conectado : abriu;
      const valores = final ? portas.map((p) => ':' + p) : [demo || ligado ? ':3000' : 'parado', '—'];
      if (teste)
        valores[atual] = resposta ? (final && atual !== indiceProjetor ? '18h' : '19h') : 'sem resposta';
      desenhar(
        local,
        {
          tipo: 'local',
          rotulos: final ? telas : [demo ? 'Nina' : 'Cabine', 'Celular'],
          valores,
          ...(teste ? { origem: atual, destino: atual, volta: resposta } : {}),
        },
        tempo,
        pausa ? 2 : tempo - inicio,
      );
    }
    const nina = root.querySelector<HTMLCanvasElement>('.bib-fala canvas');
    if (nina) retrato(nina, pausa ? 0 : tempo - inicio);
    const arte = root.querySelector<HTMLCanvasElement>('.cine-palco canvas');
    if (arte) praca(arte, tempo, cena === 'fim');
  }
  function animar(ms: number) {
    if (!vivo || pausa) return;
    if (ms - ultimo > 70) {
      tempo += Math.min(ms - ultimo, 120) / 1000;
      ultimo = ms;
      pintar();
    }
    frame = requestAnimationFrame(animar);
  }
  async function registrar() {
    if (gravando) return;
    gravando = true;
    const aviso = get('[data-registro]'),
      link = root.querySelector<HTMLAnchorElement>('[data-bib-proxima]')!;
    aviso.textContent = 'Salvando progresso…';
    try {
      salvo = await salvar();
      if (!vivo) return;
      try {
        localStorage.removeItem(chave);
      } catch {}
      aviso.textContent = salvo;
      link.href =
        root.closest('article')?.querySelector<HTMLAnchorElement>('[data-proxima-aula]')?.href ||
        '/curso/#trilha-web';
      link.hidden = false;
    } catch {
      if (!vivo) return;
      aviso.textContent = 'Não foi possível salvar. Confira sua sessão e tente novamente.';
      aviso.insertAdjacentHTML('afterend', b('salvar', 'Tentar salvar novamente'));
    } finally {
      gravando = false;
    }
  }
  function render(foco = true) {
    if (cena !== 'fim') {
      try {
        localStorage.setItem(chave, cena);
      } catch {}
    }
    const indice = cenas.indexOf(cena);
    const manualAberto = !!root.querySelector('.cine-pratica[open]');
    const abertura = cena === 'abertura';
    root.dataset.pausa = String(pausa);
    root.innerHTML = `<div class="cinema" data-passo="${cena}">
 ${intro() ? palco() : ''}
 <div class="bib-fala"><canvas width="14" height="14" aria-hidden="true"></canvas><div><small>${indice + 1} / ${cenas.length} · ${roteiro[cena]}</small><p tabindex="-1"><strong>Nina</strong> · ${fala()}</p></div></div>
 <progress aria-label="Progresso da aula" value="${indice + 1}" max="${cenas.length}"></progress>
 <div class="${intro() ? 'cine-intro' : 'cine-lab'}">
 ${intro() ? '' : `<div class="cine-aparelho">${mesa()}</div>`}
 <div class="cine-instrucao">${bancada()}<div data-retorno role="status">${feedback}</div></div>
 </div>
 ${['terminal', 'cabine', 'fim'].includes(cena) ? pratica() : ''}
 <div class="bib-rodape">${abertura || cena === 'fim' ? '<small>Cinema na Praça</small>' : b('voltar', '← Voltar', true)}
 ${b('pausa', pausa ? 'Animar cena' : 'Pausar cena', true)}<a href="?modo=texto">Caderno da aula</a></div></div>`;
    if (manualAberto) root.querySelector('.cine-pratica')?.setAttribute('open', '');
    inicio = tempo;
    pintar();
    if (foco) {
      const falaAtual = get('.bib-fala p');
      falaAtual.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    }
    if (cena === 'fim') void registrar();
  }
  function ir(delta: number) {
    cena = cenas[cenas.indexOf(cena) + delta];
    ligado = abriu = false;
    aparelho = '';
    conectado = cena === 'caminho';
    comparou = false;
    porta = cena === 'terminal' ? '3001' : '3000';
    feedback = '';
    render();
  }
  function clique(e: MouseEvent) {
    const alvo = (e.target as HTMLElement).closest('button');
    const form = alvo?.closest('form');
    if (form) {
      e.preventDefault();
      if (!form.reportValidity()) return;
    }
    if (!alvo) return;
    const acao = alvo.dataset.acao;
    if (acao === 'pausa') {
      pausa = !pausa;
      root.dataset.pausa = String(pausa);
      cancelAnimationFrame(frame);
      if (!pausa) frame = requestAnimationFrame(animar);
      else pintar();
      alvo.textContent = pausa ? 'Animar cena' : 'Pausar cena';
      return;
    }
    if (acao === 'enviar') {
      comparou = false;
      cena = 'caminho';
      conectado = true;
      feedback =
        'Sem resposta. O celular procurou o servidor dentro dele mesmo. Compare com o computador da Nina.';
      render();
      return;
    }
    if ((acao === 'montar' && comparou) || (acao === 'ensaio' && abriu) || (acao === 'projetar' && abriu))
      return ir(1);
    if (acao === 'voltar') return ir(-1);
    if (acao === 'salvar') {
      alvo.remove();
      void registrar();
      return;
    }
    feedback = '';
    if (acao === 'energia') {
      ligado = !ligado;
      abriu = false;
      aparelho = '';
      feedback = ligado
        ? 'O servidor está ligado. Use no navegador a porta mostrada no computador.'
        : 'Nenhum programa atende na porta 3000.';
    }
    if (acao === 'pc' || acao === 'tela0' || acao === 'tela1') {
      aparelho = acao;
      const i = Number(acao === 'tela1');
      const final = cena === 'cabine';
      const ativa = final ? portas[i] : '3000';
      abriu = (final || ligado) && porta === ativa && (!final || i === indiceProjetor);
      feedback =
        !final && !ligado
          ? 'Sem resposta. Os arquivos estão na pasta, mas o programa está parado.'
          : porta !== ativa
            ? 'Sem resposta na porta ' +
              porta +
              '. Compare o número digitado com a porta em que esse computador atende.'
            : !abriu
              ? 'A edição respondeu com a prévia das 18h. Veja qual computador alimenta o projetor.'
              : 'O servidor leu public/index.html e devolveu o cartaz. Sábado às 19h.';
    }
    if (acao === 'trocar') {
      conectado = !conectado;
      comparou = true;
      feedback = conectado
        ? 'Celular · nenhum servidor respondeu.'
        : 'Computador da Nina · o servidor entregou o cartaz das 19h.';
    }
    render(false);
    const foco =
      root.querySelector<HTMLElement>('[data-acao="' + acao + '"]') ||
      root.querySelector<HTMLElement>('[data-acao="montar"]');
    foco?.focus({ preventScroll: true });
    if (feedback) get('[data-retorno]').scrollIntoView({ block: 'nearest' });
    else if (foco) foco.scrollIntoView({ block: 'nearest' });
  }
  function editar(e: Event) {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || input.name !== 'porta') return;
    porta = input.value.replace(/[^0-9]/g, '').slice(0, 5);
    input.value = porta;
    aparelho = '';
    abriu = false;
    feedback = '';
    get('[data-retorno]').textContent = feedback;
    root.querySelector('[data-acao="ensaio"],[data-acao="projetar"]')?.remove();
    pintar();
  }
  root.addEventListener('input', editar);
  root.addEventListener('click', clique);
  render(false);
  if (!pausa) frame = requestAnimationFrame(animar);
  return () => {
    vivo = false;
    cancelAnimationFrame(frame);
    root.removeEventListener('click', clique);
    root.removeEventListener('input', editar);
    root.replaceChildren();
  };
}
