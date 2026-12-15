import { projetor } from './projecao';
import { retrato } from './nina';
import { praca } from './cinema-cena';
import '../styles/cinema.css';

export function montarCinema(root: HTMLElement, usuario: string, salvar: () => Promise<string>) {
  const roteiro = {
    abertura: 'Cinema na praça',
    convite: 'Uma noite de estreia',
    mensagem: 'O telefone de Davi',
    caminho: 'Dois aparelhos',
    arquivo: 'Prepare seu projeto',
    terminal: 'Ligue o servidor',
    navegador: 'Visite o cartaz',
    cabine: 'Teste na cabine',
    sessao: 'Ensaio geral',
    fim: 'Aula concluída',
  };
  type Cena = keyof typeof roteiro;
  const cenas = Object.keys(roteiro) as Cena[];
  let cena: Cena = 'abertura',
    conectado = false;
  const chave = 'curso.web.' + usuario + '.web-ambiente';
  try {
    const anterior = localStorage.getItem(chave) as Cena;
    if (anterior !== 'fim' && cenas.includes(anterior)) cena = anterior;
  } catch {}
  const desenhar = projetor();
  let ligado = false,
    aparelho = '',
    abriu = false;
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
  const mais = (t: string, txt: string) => `<details><summary>${t}</summary><p>${txt}</p></details>`;
  const proximo = (t: string) => b('proximo', t);
  const intro = () => ['abertura', 'convite', 'mensagem', 'sessao', 'fim'].includes(cena);
  function fala() {
    switch (cena) {
      case 'abertura':
        return 'Na praça, Davi está montando o projetor. Antes de chamar as famílias, ele quer conferir o cartaz no celular. O programa que entrega a página, o servidor, está ligado no meu computador.';
      case 'convite':
        return 'Eu já liguei um programa no meu computador que entrega a página ao navegador. Copiei o endereço que ele me deu. Será que o Davi consegue abrir também?';
      case 'mensagem':
        return 'Preparei o cartaz no computador. Antes de publicar, mandei o endereço pro Davi conferir o horário. No meu computador abriu. No celular dele…';
      case 'caminho':
        return 'Diga “aqui” e aponte para o chão. Se o Davi fizer isso lá na cabine, vai apontar para outro lugar. localhost é o “aqui” de cada aparelho.';
      case 'arquivo':
        return 'Agora é com você. Na aula passada, abrimos o arquivo direto do disco. Hoje o navegador vai pedir esse arquivo a um programa chamado servidor. Preparei um bem pequeno para você.';
      case 'terminal':
        return 'O Node.js que você instalou vai executar o programa. A porta 3000 é o número que o navegador usa para encontrar esse servidor no seu computador.';
      case 'navegador':
        return 'Deixe o terminal aberto. Na mesma máquina, abra o endereço abaixo. O servidor vai ler public/index.html e devolver o seu cartaz. Confira o título e teste o botão.';
      case 'cabine':
        return 'O Davi levou uma cópia dos arquivos para o computador da cabine. O servidor dele ainda está desligado. Faça o cartaz abrir usando localhost.';
      case 'sessao':
        return 'Funcionou na cabine! O Davi pode ensaiar a projeção. Para as famílias abrirem o cartaz de casa, ainda precisamos publicar o site.';
      case 'fim':
        return 'Deixe o servidor ligado para a próxima aula. Vamos ver o que ele responde quando alguém procura uma sala que não existe.';
    }
  }
  function palco() {
    const legenda =
      cena === 'abertura'
        ? '18h · Ensaio'
        : cena === 'convite'
          ? 'Davi · Projeção'
          : cena === 'mensagem'
            ? '18h02 · Mensagem'
            : '18h15 · Ensaio';
    return `<div class="cine-palco"><canvas width="360" height="144" aria-hidden="true"></canvas>
      <div class="cine-legenda">${legenda}</div>
      ${cena === 'convite' ? '<span class="cine-davi">Davi ↓</span>' : ''}
      ${cena === 'mensagem' ? '<div class="cine-aviso"><small>Celular do Davi</small><code>localhost:3000</code><strong>Sem resposta</strong></div>' : ''}
    </div>`;
  }
  function mesa() {
    if (cena === 'cabine' || cena === 'caminho')
      return '<canvas data-localhost width="360" height="144" aria-hidden="true" style="width:100%;image-rendering:pixelated"></canvas>';

    const painel = (titulo: string, html: string) =>
      `<div class="cine-device pc"><small>${titulo}</small><div class="cine-visor">${html}</div></div>`;
    if (cena === 'arquivo')
      return painel(
        'VS Code · cinema-na-praca',
        '<code>README.md<br>servidor.mjs<br>public/<br>└ index.html</code>',
      );
    if (cena === 'terminal')
      return painel(
        'Terminal · Exemplo',
        '<code>node servidor.mjs</code><span class="cine-ok">Abra http://localhost:3000/ · Ctrl+C para parar.</span>',
      );
    return painel(
      'Exemplo da Nina',
      '<div class="cine-url">localhost:3000</div><div class="cine-cartaz"><span>Cinema na Praça</span><strong>O avião de papel</strong><span>Sábado · 19h</span></div>',
    );
  }
  function bancada() {
    switch (cena) {
      case 'abertura':
        return (
          '<h2>Um link para a cabine</h2><p>No meu computador, localhost:3000 abre o cartaz. Veja onde o celular procura a página ao receber esse endereço.</p>' +
          b('enviar', 'Enviar localhost:3000 ao Davi')
        );
      case 'convite':
        return (
          '<div class="cine-bilhete"><small>Davi · Cabine de projeção</small><h2>“Nina, me manda o cartaz?”</h2><p>“Quero conferir a hora antes que as famílias saiam de casa.”</p></div>' +
          proximo('Ver o que aconteceu')
        );
      case 'mensagem':
        return (
          '<h2>“Nina, não abriu!”</h2><p>O endereço está escrito igual nos dois aparelhos. Onde cada um vai procurar o cartaz?</p>' +
          proximo('Seguir o pedido')
        );
      case 'caminho':
        return (
          '<h2>O mesmo endereço</h2><p>' +
          (conectado
            ? 'O celular procurou nele mesmo. O servidor ficou no computador da Nina.'
            : 'Na máquina da Nina, o servidor já está ligado. Veja o que acontece ao mudar de aparelho.') +
          '</p><div class="cine-controles">' +
          b('trocar', conectado ? 'Voltar ao computador' : 'Testar no celular', conectado) +
          proximo('Ligar meu servidor') +
          '</div>'
        );
      case 'arquivo':
        return (
          '<h2>Baixe o servidor da aula</h2><p>Salve <a href="/curso/kit/servidor.mjs" download="servidor.mjs">servidor.mjs ↓</a> na pasta cinema-na-praca, ao lado de README.md. Se foi para Downloads, mova o arquivo para lá. Deixe só o cartaz dentro de public.</p>' +
          mais(
            'O que esse programa faz?',
            'Abra o arquivo no VS Code. A função createServer recebe o pedido. readFile lê o cartaz e end envia a resposta. O programa escuta apenas em localhost.',
          ) +
          proximo('Arquivo no lugar')
        );
      case 'terminal':
        return (
          '<h2>Abra Terminal → Novo Terminal</h2><p>No VS Code, com a pasta cinema-na-praca aberta, digite <code>node servidor.mjs</code> e pressione Enter. Compare a mensagem com o exemplo.</p>' +
          mais(
            'Não apareceu o endereço?',
            'Se aparecer MODULE_NOT_FOUND, confira a pasta e o nome do arquivo. Se node não for reconhecido, reveja a instalação na aula 3 e reinicie o editor. Se a porta estiver ocupada por outra execução sua, pare a anterior com Ctrl+C.',
          ) +
          proximo('Apareceu o endereço')
        );
      case 'navegador':
        return (
          '<h2>Teste no seu computador</h2><p><a href="http://localhost:3000/" target="_blank" rel="noopener noreferrer">Abrir meu cartaz ↗</a></p>' +
          mais(
            'O cartaz não abriu?',
            'Sem conexão? Rode node servidor.mjs e mantenha o terminal aberto. Viu 404? Confira o nome public/index.html e salve o arquivo.',
          ) +
          proximo('Vi meu cartaz · Testar na cabine')
        );
      case 'cabine':
        return (
          '<h2>localhost:3000</h2><p>Servidor da cabine · ' +
          (ligado ? 'ligado' : 'parado') +
          '</p><div class="cine-controles">' +
          b('energia', ligado ? 'Parar servidor' : 'Ligar servidor', true) +
          b('pc', 'Abrir no computador', true) +
          b('fone', 'Abrir no celular', true) +
          (abriu ? proximo('Iniciar ensaio') : '') +
          '</div>'
        );
      case 'sessao':
        return (
          '<h2>O avião de papel</h2><p>Os desenhos saíram do papel e ganharam a tela da praça.</p>' +
          proximo('Concluir aula')
        );
      case 'fim':
        return '<h2>Aula concluída!</h2><p role="status" data-registro></p><a data-bib-proxima class="bib-proxima" hidden>Próxima aula →</a>';
    }
  }
  function pintar() {
    const local = root.querySelector<HTMLCanvasElement>('[data-localhost]');
    if (local) {
      const demo = cena === 'caminho',
        fone = demo ? conectado : aparelho === 'fone';
      const resposta = demo || ligado;
      const atual = fone ? 1 : 0;
      desenhar(
        local,
        {
          tipo: 'local',
          rotulos: ['Computador', 'Celular'],
          valores: [
            !resposta ? 'parado' : fone ? 'ligado' : demo || abriu ? '19h' : 'ligado',
            fone ? 'offline' : '—',
          ],
          ...(demo || aparelho ? { origem: atual, destino: atual, volta: !fone && resposta } : {}),
        },
        tempo,
        pausa ? 2 : tempo - inicio,
      );
    }
    const nina = root.querySelector<HTMLCanvasElement>('.bib-fala canvas');
    if (nina) retrato(nina, pausa ? 0 : tempo - inicio);
    const arte = root.querySelector<HTMLCanvasElement>('.cine-palco canvas');
    if (arte) praca(arte, tempo, cena === 'sessao' || cena === 'fim');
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
      aviso.textContent = 'Não foi possível salvar. Confira se o navegador permite salvar dados.';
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
 <div class="bib-rodape">${abertura || cena === 'fim' ? '<small>Cinema na Praça</small>' : b('voltar', '← Voltar', true)}
 ${b('pausa', pausa ? 'Animar cena' : 'Pausar cena', true)}<a href="?modo=texto">Caderno da aula</a></div></div>`;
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
    conectado = false;
    feedback = '';
    render();
  }
  function clique(e: MouseEvent) {
    const alvo = (e.target as HTMLElement).closest('button');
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
      cena = 'caminho';
      conectado = true;
      feedback = 'O celular procurou o servidor dentro dele mesmo. Compare com o computador da Nina.';
      render();
      return;
    }
    if (acao === 'voltar' && cena === 'caminho') {
      cena = 'abertura';
      conectado = false;
      feedback = '';
      render();
      return;
    }
    if (acao === 'proximo') return ir(1);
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
        ? 'A porta 3000 está aberta no computador. Teste o endereço.'
        : 'Nenhum programa atende na porta 3000.';
    }
    if (acao === 'pc' || acao === 'fone') {
      aparelho = acao;
      abriu = ligado && aparelho === 'pc';
      feedback = abriu
        ? 'O navegador encontrou o servidor na mesma máquina. Sábado · 19h.'
        : aparelho === 'fone'
          ? 'O telefone procurou nele mesmo. Não há servidor no celular.'
          : 'O pedido ficou no computador. Falta ligar o servidor da cabine.';
    }
    if (acao === 'trocar') {
      conectado = !conectado;
      feedback = conectado
        ? 'Celular · nenhum servidor respondeu.'
        : 'Computador da Nina · o servidor entregou o cartaz das 19h.';
    }
    render(false);
    const foco =
      root.querySelector<HTMLElement>('[data-acao="' + acao + '"]') ||
      root.querySelector<HTMLElement>('[data-acao="proximo"]');
    foco?.focus({ preventScroll: true });
    if (feedback) get('[data-retorno]').scrollIntoView({ block: 'nearest' });
    else if (foco) foco.scrollIntoView({ block: 'nearest' });
  }
  root.addEventListener('click', clique);
  render(false);
  if (!pausa) frame = requestAnimationFrame(animar);
  return () => {
    vivo = false;
    cancelAnimationFrame(frame);
    root.removeEventListener('click', clique);
    root.replaceChildren();
  };
}
