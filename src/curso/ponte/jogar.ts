import { curta } from './curta';
import { criarCidade, type Cidade } from './cidade';
import { retrato } from '../../scripts/nina';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const cidade = criarCidade(el('cidade')),
  nina = el<HTMLCanvasElement>('nina');
const caminho = el<HTMLInputElement>('caminho'),
  enviar = el<HTMLButtonElement>('enviar');
const caixa = document.querySelector<HTMLDialogElement>('#ponte dialog')!;
const painel = el('painel'),
  legenda = el('legenda'),
  texto = el('texto');
const inicio = texto.textContent!;
const paginas = [
  {
    url: '/estreia',
    titulo: 'Cartaz da estreia',
    conteudo: 'O avião de papel · Sábado, às 19h. A entrada é gratuita.',
  },
  {
    url: '/ingressos',
    titulo: 'Bilheteria',
    conteudo: 'Fileira B · Lugares 7 e 8 reservados para a família do Davi.',
  },
  {
    url: '/curta',
    titulo: 'Filme de abertura',
    conteudo: 'O avião de papel · Uma animação feita com os desenhos das crianças da praça.',
  },
];
const metas = [
  'Encontre o cartaz da estreia',
  'Busque os ingressos na bilheteria',
  'Faça o filme chegar ao navegador',
  'Sessão aberta · Explore à vontade',
];
const estado: Cidade = {
  ponte: 0,
  energia: true,
  tela: '',
  festa: false,
  chuva: false,
};
const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
let parado = reduzido.matches,
  som = false,
  ponteAlta = false;
let tempo = 0,
  fala = 0,
  ultimo = 0,
  etapa = 0,
  livre = false;
let audio: AudioContext | undefined;
type Pedido = {
  url: string;
  codigo: number;
  motivo: string;
  recebido: boolean;
};
let atual: Pedido | undefined;
let fase: 'ida' | 'volta' | 'queda' = 'ida',
  progresso = 0;
const log: Pedido[] = [];
const novojogo = 'ponte:partida:v1';
function tocar(notas: number[]) {
  if (!som || !window.AudioContext) return;
  audio ??= new AudioContext();
  void audio.resume();
  notas.forEach((frequencia, i) => {
    const osc = audio!.createOscillator(),
      volume = audio!.createGain(),
      t = audio!.currentTime + i * 0.09;
    osc.type = 'triangle';
    osc.frequency.value = frequencia;
    volume.gain.setValueAtTime(0.085, t);
    volume.gain.exponentialRampToValueAtTime(0.001, t + 0.21);
    osc.connect(volume).connect(audio!.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}
function dizer(msg: string) {
  texto.textContent = msg;
  fala = tempo;
}
function etiqueta(s: string) {
  legenda.hidden = !s;
  legenda.textContent = s;
}
function atualizar() {
  const prontos = el('bilhetes');
  [...prontos.children].forEach((e, j) => e.classList.toggle('ganho', j < etapa));
  prontos.setAttribute('aria-label', etapa + ' de 3 ingressos conquistados');
  el('objetivo').textContent = metas[etapa];
  el('contagem').textContent = String(log.length);
  el('vitoria').hidden = etapa !== 3 || livre;
  el('dica').hidden = (!log.length && !etapa) || etapa === 3;
  el('travessia').toggleAttribute('data-off', ponteAlta);
  el('cinema').toggleAttribute('data-off', !estado.energia);
  el('travessia').setAttribute(
    'aria-label',
    'Conexão ' + (ponteAlta ? 'interrompida' : 'ativa') + ', abrir controles',
  );
  el('cinema').setAttribute(
    'aria-label',
    'Servidor ' + (estado.energia ? 'ligado' : 'desligado') + ', examinar cinema',
  );
  enviar.disabled = !!atual;
  enviar.textContent = atual ? 'Em trânsito…' : log.length || etapa ? 'Enviar pedido →' : 'Abrir link →';
  caminho.readOnly = !!atual;
  estado.festa = etapa === 3 && estado.energia;
  estado.chuva = etapa === 2 && !estado.energia;
  desenhar();
}
function guardar() {
  try {
    localStorage.setItem(
      novojogo,
      JSON.stringify({
        etapa,
        ponteAlta,
        energia: estado.energia,
        url: caminho.value,
        livre,
        premio: !!caixa.dataset.premio,
      }),
    );
  } catch {}
}
function desenhar() {
  cidade(estado, tempo);
  retrato(nina, tempo - fala);
  if (!el('vitoria').hidden) curta(el('curta'), tempo);
}
function limpar() {
  estado.viagem = undefined;
  estado.tela = '';
  atual = undefined;
  etiqueta('');
  fase = 'ida';
  progresso = 0;
}
function mostrar(titulo: string, conteudo: string) {
  el('nome').textContent = titulo;
  painel.innerHTML = conteudo;
  if (!caixa.open) caixa.showModal();
  caixa.scrollTop = 0;
}
const botao = (id: string, label: string, forte = false) =>
  `<button type="button" data-item="${id}" class="${forte ? 'principal' : ''}">${label}</button>`;
const pagina = (url: string) => paginas.find((p) => p.url === url);
function bilhete(p: (typeof paginas)[number]) {
  return `<div class="cartaz-papel"><small>Cinema na Praça · ${p.url}</small><strong>${p.titulo}</strong><p>${p.conteudo}</p></div>`;
}
function resumo(p: Pedido) {
  return (
    'GET ' +
    p.url +
    '\n' +
    (p.recebido
      ? '← HTTP ' + p.codigo + (p.codigo === 404 ? ' · Página não encontrada' : ' · OK')
      : '× Sem resposta no navegador') +
    (p.motivo ? '\n' + p.motivo : '')
  );
}
function resultado(p: Pedido) {
  log.unshift(p);
  if (log.length > 24) log.pop();
  limpar();
  const doc = pagina(p.url);
  if (!p.recebido) {
    estado.tela = '!';
    etiqueta('Sem resposta');
    dizer(
      etapa === 2
        ? 'O que estava apagado ou bloqueado quando o pedido parou?'
        : p.motivo + ' Desta vez não veio nem um 404. Abra Conexão e tente de novo.',
    );
    tocar([220, 147]);
  } else if (!doc) {
    estado.tela = '404';
    etiqueta('← 404 · Página não encontrada');
    dizer(
      etapa === 2
        ? 'Voltou uma resposta. O link do Davi é antigo. Onde está o filme agora?'
        : 'O site respondeu! O servidor do cinema recebeu o pedido, mas não encontrou essa página. É isso que o 404 significa aqui. Abra Servidor e procure o cartaz.',
    );
    tocar([440, 330, 294]);
  } else {
    estado.tela = '200';
    etiqueta('← 200 · ' + doc.titulo);
    if (doc === paginas[etapa]) {
      etapa++;
      tocar([392, 494, 587, 784]);
      dizer(
        [
          '',
          'O código 200 confirma que o cartaz abriu. O site estava no ar. O Davi pode mandar /estreia no lugar de /cartaz.',
          'Os ingressos chegaram. Você recuperou a conexão sem trocar o endereço.',
          'O filme chegou! Você corrigiu o endereço e restabeleceu a comunicação.',
        ][etapa],
      );
      const msg = [
        '',
        'Davi reservou dois lugares pra família. Quando você abre a bilheteria, o Wi-Fi cai. Será que aparece outro 404?',
        'Uma tempestade atingiu a cidade. Davi mandou um link antigo para o filme. Descubra o que precisa de conserto.',
        'A cidade acendeu. Agora você pode brincar com a rede e testar o que acontece se a resposta se perder no caminho.',
      ][etapa];
      const conteudo =
        '<p class="recibo">GET ' +
        doc.url +
        ' → HTTP 200</p>' +
        bilhete(doc) +
        '<p>' +
        texto.textContent +
        '</p>' +
        '<p>' +
        msg +
        '</p>' +
        botao('proxima', ['', 'Abrir a bilheteria', 'Projetar o filme', 'Ver a estreia'][etapa], true);
      mostrar(doc.titulo + ' · ' + etapa + ' de 3', conteudo);
      caixa.dataset.premio = 'sim';
    } else {
      dizer(
        etapa === 3
          ? doc.conteudo
          : 'Esse endereço funciona. Você abriu “' + doc.titulo + '”. Ainda falta cumprir o pedido da Nina.',
      );
      tocar([523, 659]);
    }
  }
  atualizar();
  guardar();
}
function proxima() {
  if (!caixa.dataset.premio) return;
  delete caixa.dataset.premio;
  if (etapa === 1) {
    ponteAlta = true;
    caminho.value = '/ingressos';
    dizer('O Wi-Fi caiu. A ponte aberta mostra que a conexão foi interrompida. Observe onde o pedido para.');
  } else if (etapa === 2) {
    estado.energia = false;
    caminho.value = '/trailer';
    dizer('A chuva caiu bem na hora do filme. O link que o Davi tinha era /trailer. Faça a sessão começar.');
  } else {
    dizer('O cinema está lotado. Tente desconectar a rede depois que o pedido chegar ao servidor.');
  }
  if (parado) estado.ponte = Number(ponteAlta);
  estado.tela = '';
  etiqueta('');
  atualizar();
  guardar();
  if (etapa === 3) {
    el('livre').focus({ preventScroll: true });
    el('vitoria').scrollIntoView({
      block: 'nearest',
      behavior: parado ? 'instant' : 'smooth',
    });
  } else enviar.focus({ preventScroll: true });
}
function cair(motivo: string) {
  if (!atual) return;
  atual.motivo = motivo;
  fase = 'queda';
  progresso = 0;
  etiqueta('Conexão interrompida');
}
function avancar(dt: number) {
  estado.ponte +=
    Math.sign(Number(ponteAlta) - estado.ponte) *
    Math.min(Math.abs(Number(ponteAlta) - estado.ponte), dt * 1.25);
  if (!atual || !estado.viagem) return;
  const v = estado.viagem;
  progresso = Math.min(1, progresso + dt / (fase === 'queda' ? 0.7 : 2.25));
  if (fase === 'queda') {
    v.queda = progresso * 67;
    if (progresso >= 1) resultado(atual);
    return;
  }
  const x = 112 + 208 * (fase === 'ida' ? progresso : 1 - progresso);
  v.x = x;
  if (ponteAlta && x > 145 && x < 287) {
    cair(
      fase === 'ida'
        ? 'Sem conexão, o pedido nem chegou ao servidor.'
        : 'O servidor respondeu, mas a falha de conexão interrompeu a volta.',
    );
    return;
  }
  if (progresso < 1) return;
  if (fase === 'ida') {
    if (!estado.energia) {
      atual.motivo = 'O pedido chegou ao cinema com o servidor desligado.';
      resultado(atual);
      return;
    }
    atual.codigo = pagina(atual.url) ? 200 : 404;
    v.volta = true;
    v.status = atual.codigo;
    fase = 'volta';
    progresso = 0;
    etiqueta('← ' + atual.codigo + ' · Resposta voltando');
    tocar([659]);
  } else {
    atual.recebido = true;
    resultado(atual);
  }
}
function instantaneo() {
  estado.ponte = Number(ponteAlta);
  for (let i = 0; atual && i < 150; i++) avancar(0.06);
  desenhar();
}
function pedir() {
  if (atual) return;
  const url = caminho.value.trim();
  if (!/^\/?[\p{L}\d_./-]*$/u.test(url) || url.startsWith('//')) {
    dizer('Escreva só o caminho depois de cine.example. Ele começa com uma barra, como /cartaz.');
    caminho.focus();
    return;
  }
  caminho.value = url.startsWith('/') ? url : '/' + url;
  atual = { url: caminho.value, codigo: 0, motivo: '', recebido: false };
  estado.tela = '';
  estado.viagem = { x: 112, volta: false, status: 0, queda: 0 };
  etiqueta('GET ' + (atual.url.length > 22 ? atual.url.slice(0, 19) + '…' : atual.url) + ' →');
  dizer(
    'O envelope representa o pedido do navegador. O servidor do cinema é quem entrega as páginas. Veja se ele responde.',
  );
  tocar([440, 660]);
  atualizar();
  if (parado) instantaneo();
}
function quadro(ms: number) {
  if (!parado && !caixa.open && !document.hidden && ms - ultimo > 50) {
    const dt = Math.min(0.09, (ms - ultimo) / 1000);
    ultimo = ms;
    tempo += dt;
    avancar(dt);
    desenhar();
  }
  requestAnimationFrame(quadro);
}
function abrirCinema() {
  const paginasLocais = paginas
    .map((p, i) => botao('pagina' + i, p.titulo + '<small>' + p.url + '</small>'))
    .join('');
  mostrar(
    'Servidor do cinema',
    '<p>O servidor é o programa que entrega as páginas do cinema. Ele procura o caminho depois de <b>cine.example</b>. Escolha uma página para testar.</p>' +
      botao(
        'energia',
        estado.energia ? '● Ligado · Desligar servidor' : '○ Desligado · Ligar servidor',
        !estado.energia,
      ) +
      '<p>Catálogo de páginas</p>' +
      (atual ? '<small>Espere a viagem acabar para trocar o endereço.</small>' : paginasLocais),
  );
}
function abrirPonte() {
  mostrar(
    'Conexão de rede',
    '<p>A ponte representa a conexão entre os dois lados. O envelope precisa passar por aqui na ida e na volta.</p>' +
      botao('ponte', ponteAlta ? 'Reconectar Wi-Fi' : 'Desconectar Wi-Fi', true),
  );
}
function abrirCasa() {
  const p = log[0];
  mostrar(
    'Seu navegador',
    '<p>O navegador é o programa que você usa para abrir sites. Ele pede arquivos e monta a página que você vê. Aqui aparece a última entrega.</p>' +
      (p
        ? '<pre></pre>' + (p.recebido && p.codigo === 200 ? bilhete(pagina(p.url)!) : '')
        : '<p>Nenhum pedido enviado ainda.</p>'),
  );
  if (p) painel.querySelector('pre')!.textContent = resumo(p);
}
function diario() {
  mostrar(
    'Diário de bordo',
    '<p>As viagens mais recentes aparecem primeiro. Compare o que aconteceu na ida e na volta.</p>',
  );
  if (!log.length) painel.append('Nenhuma viagem nesta visita.');
  for (const p of log) {
    const pre = document.createElement('pre');
    pre.textContent = resumo(p);
    painel.append(pre);
  }
}
function instrucoes() {
  mostrar(
    'Como jogar',
    '<p>Você está na margem esquerda. À direita fica o cinema. Abra o link para enviar um envelope e siga o trajeto.</p><p>Toque nos nomes acima dos prédios para investigar. Pode mudar o caminho na barra, ligar e desligar o servidor ou desconectar a rede no meio de uma viagem.</p><p>Encontre o cartaz, busque os ingressos e faça o filme chegar. Os três bilhetes ficam guardados neste navegador. Este piloto não usa a sua conta.</p><p>Use Tab e Enter pelo teclado. Com as animações pausadas, as entregas são instantâneas.</p>' +
      botao('fechar', 'Voltar à cidade', true),
  );
}
function pausa() {
  el('icone').setAttribute('d', parado ? 'M6 4l13 8-13 8Z' : 'M8 5v14M16 5v14');
  el('pausa').title = parado ? 'Animar cidade' : 'Pausar animação';
  el('pausa').setAttribute('aria-label', el('pausa').title);
  if (parado) instantaneo();
}
el('som').onclick = () => {
  som = !som;
  el('som').setAttribute('aria-pressed', String(som));
  el('som').setAttribute('aria-label', som ? 'Desativar som' : 'Ativar som');
  el('ondas').setAttribute('d', som ? 'M16 8q4 4 0 8M19 5q7 7 0 14' : 'M16 9l6 6m0-6-6 6');
  tocar([392, 523, 659]);
};
el('pausa').onclick = () => {
  parado = !parado;
  pausa();
};
reduzido.onchange = () => {
  parado = reduzido.matches;
  pausa();
};
el('testar').onclick = () => {
  const real = el<HTMLDetailsElement>('real');
  real.open = true;
  real.scrollIntoView({ block: 'nearest' });
  real.querySelector('button')!.focus();
};
const codigos = new Set<number>();
for (const botao of document.querySelectorAll<HTMLButtonElement>('[data-arquivo]')) {
  botao.onclick = async () => {
    const url = botao.dataset.arquivo === 'cartaz' ? '/curso/ponte/cartaz.txt' : '/curso/ponte/sessao.txt';
    const saida = botao.nextElementSibling!;
    botao.disabled = true;
    saida.textContent = 'Enviando…';
    try {
      const resp = await fetch(url, { cache: 'no-store', credentials: 'omit' });
      const conteudo =
        resp.status === 404
          ? 'Esse arquivo não foi encontrado.'
          : resp.ok
            ? (await resp.text()).slice(0, 150)
            : 'O site devolveu outro código.';
      saida.textContent = 'HTTP ' + resp.status + '\n' + conteudo;
      codigos.add(resp.status);
      el('descoberta').hidden = !(codigos.has(404) && codigos.has(200));
    } catch {
      saida.textContent = 'Nenhuma resposta recebida. Confira sua conexão e tente de novo.';
    } finally {
      botao.disabled = false;
    }
  };
}
el('navegar').onsubmit = (e) => {
  e.preventDefault();
  pedir();
};
el('ajuda').onclick = instrucoes;
el('historico').onclick = diario;
el('fechar').onclick = () => caixa.close();
caixa.onclose = proxima;
el('cinema').onclick = abrirCinema;
el('travessia').onclick = abrirPonte;
el('casa').onclick = abrirCasa;
el('cidade').onclick = (e) => {
  const a = el('cidade').getBoundingClientRect();
  const x = (e.clientX - a.left) / a.width;
  if (x < 0.33) abrirCasa();
  else if (x > 0.67) abrirCinema();
  else abrirPonte();
};
el('reset').onclick = () =>
  mostrar(
    'Recomeçar a história?',
    '<p>Isso apaga os três bilhetes e o diário desta partida.</p>' +
      botao('reiniciar', 'Recomeçar do zero', true) +
      botao('fechar', 'Continuar jogando'),
  );
el('livre').onclick = () => {
  livre = true;
  atualizar();
  guardar();
  caminho.focus();
};
el('dica').onclick = () =>
  mostrar(
    'Uma pista da Nina',
    '<p>' +
      [
        'Abra o Servidor e encontre o cartaz no catálogo. Toque no nome para levar o caminho à barra. Depois envie o pedido.',
        'Abra Conexão, reconecte o Wi-Fi e envie o mesmo pedido de novo.',
        'Confira se a conexão está ativa e se o servidor tem energia. Depois procure o filme de abertura no catálogo. O nome do caminho mudou.',
      ][etapa] +
      '</p>' +
      botao('fechar', 'Tentar de novo', true),
  );
painel.onclick = (e) => {
  const id = (e.target as Element).closest<HTMLButtonElement>('[data-item]')?.dataset.item;
  if (!id) return;
  caixa.close();
  if (id === 'ponte') {
    ponteAlta = !ponteAlta;
    if (parado) estado.ponte = Number(ponteAlta);
    dizer(
      ponteAlta
        ? 'Wi-Fi desconectado. Os pedidos e as respostas ficam bloqueados.'
        : 'Wi-Fi conectado. Envie o mesmo pedido e compare o resultado.',
    );
    tocar([185, 247]);
  }
  if (id === 'energia') {
    estado.energia = !estado.energia;
    dizer(
      estado.energia
        ? 'As luzes voltaram. O servidor já consegue receber pedidos.'
        : 'O servidor parou de atender. E se você pedir uma página que existe?',
    );
    tocar(estado.energia ? [330, 494] : [294, 196]);
  }
  if (id.startsWith('pagina') && !atual) {
    const p = paginas[Number(id.slice(6))];
    caminho.value = p.url;
    dizer(
      'O destino continua sendo cine.example. Agora o caminho é ' + p.url + '. Envie o pedido para testar.',
    );
    enviar.focus({ preventScroll: true });
  }
  if (id === 'reiniciar') {
    limpar();
    etapa = 0;
    log.length = 0;
    estado.energia = true;
    estado.ponte = 0;
    ponteAlta = livre = false;
    caminho.value = '/cartaz';
    dizer(inicio);
    abertura(true);
  }
  if (id === 'proxima') {
    proxima();
    if (etapa === 1) pedir();
  } else {
    atualizar();
    guardar();
  }
};
try {
  const salvo = JSON.parse(localStorage.getItem(novojogo) || 'null');
  if (salvo && [0, 1, 2, 3].includes(salvo.etapa) && typeof salvo.url === 'string') {
    etapa = salvo.etapa;
    estado.energia = !!salvo.energia;
    ponteAlta = !!salvo.ponteAlta;
    estado.ponte = Number(ponteAlta);
    caminho.value = salvo.url;
    livre = !!salvo.livre;
    if (salvo.premio && etapa) {
      caixa.dataset.premio = 'sim';
      proxima();
    } else if (etapa)
      dizer(
        [
          '',
          'Confira a conexão e tente buscar os ingressos na bilheteria.',
          'A noite virou e o cinema precisa de você. Descubra por que o filme não chega.',
          'Você já conquistou os três ingressos. Experimente interromper uma resposta no caminho de volta.',
        ][etapa],
      );
  }
} catch {}
function abertura(visivel: boolean) {
  el('ponte').classList.toggle('abertura', visivel);
  el('convite').hidden = !visivel;
  if (visivel) el('investigar').textContent = etapa ? 'Continuar investigação →' : 'Abrir o link do Davi →';
}
el('investigar').onclick = () => {
  abertura(false);
  caminho.focus({ preventScroll: true });
  if (etapa) return;
  pedir();
};
abertura(etapa > 0 || (!log.length && caminho.value === '/cartaz' && !ponteAlta && estado.energia));
pausa();
atualizar();
requestAnimationFrame(quadro);
