'use strict';

const versions = {
  baseline: 'Versão atual',
  order: 'Guardar pelo pedido',
  till: 'Guardar pelo caixa',
  retry: 'Desligar o reenvio',
};
const tills = {
  A41: { id: 'A41', name: 'Luminária', till: 'Caixa 2' },
  B12: { id: 'B12', name: 'Abajur', till: 'Caixa 2' },
};
const zones = {
  terminal: { title: 'Terminal', position: [58, 151] },
  bench: { title: 'Bancada', position: [156, 157] },
  test: { title: 'Máquina de testes', position: [228, 157] },
  exit: { title: 'Saída', position: [275, 117] },
};
const $ = id => document.getElementById(id);
const controls = $('controls');
const spots = [...document.querySelectorAll('[data-zone]')];
let zone = 'terminal';
let state = initialState();

function initialState() {
  return { seen: false, patch: 'baseline', retry: null, new: null, done: false };
}

// Pure local simulation. Every operation starts with an empty order ledger.
// A reply can be lost after saving or before the request reaches the server.
function simulate(patch, requests) {
  const known = new Set();
  const printed = [];
  let skipped = 0;
  requests.forEach(({ order, retry = false, reaches = true }) => {
    if (!reaches || (retry && patch === 'retry')) return;
    const key = patch === 'order' ? order.id : patch === 'till' ? order.till : null;
    if (key && known.has(key)) {
      skipped += 1;
      return;
    }
    if (key) known.add(key);
    printed.push(order);
  });
  return { printed, skipped };
}

function display(message, printed = []) {
  $('result').textContent = message;
  const receipts = $('receipts');
  receipts.replaceChildren(...printed.map(order => {
    const slip = document.createElement('span');
    slip.textContent = '#' + order.id + ' ' + order.name;
    return slip;
  }));
  receipts.hidden = !printed.length;
  paint();
}
function paint() {
  $('evidence').textContent = state.seen ? '#A41 saiu duas vezes' : 'Ainda não';
  $('retry').textContent = state.retry === null ? 'Não rodou' : state.retry ? 'Passou' : 'Falhou';
  $('new').textContent = state.new === null ? 'Não rodou' : state.new ? 'Passou' : 'Falhou';
  $('version').textContent = versions[state.patch];
  $('runner').setAttribute('transform', 'translate(' + zones[zone].position.join(' ') + ')');
  $('logLamp').setAttribute('fill', state.seen ? '#f1c768' : '#aad3cb');
  $('testLamp').setAttribute('fill', state.retry === false || state.new === false ? '#f1a58c' : state.retry && state.new ? '#9fe0c0' : '#9f8069');
  $('doorLamp').setAttribute('fill', state.done ? '#9fe0c0' : '#a77559');
}

function openZone(key, focus = false) {
  zone = key;
  spots.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.zone === key)));
  $('zoneTitle').textContent = zones[key].title;
  buildControls();
  paint();
  if (focus) $('zoneTitle').focus();
}
function buildControls() {
  const content = document.createElement('p');
  const list = document.createElement('div');
  list.className = 'controls-list';
  const button = (label, action, options = {}) => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = label;
    if (options.primary) btn.className = 'primary';
    if (options.pressed !== undefined) btn.setAttribute('aria-pressed', String(options.pressed));
    btn.addEventListener('click', action);
    list.append(btn);
    return btn;
  };
  if (zone === 'terminal') {
    content.textContent = 'Aqui tu roda a versão que deu problema. A primeira chamada gravou o pedido sem devolver resposta.';
    button('Repetir o incidente', () => {
      const { printed } = simulate('baseline', [{ order: tills.A41 }, { order: tills.A41, retry: true }]);
      state.seen = true;
      display('14h32: #A41 foi gravado. O caixa não viu a resposta e reenviou #A41. O mesmo pedido virou duas fichas. Leva esse caso para a bancada.', printed);
    }, { primary: true });
  } else if (zone === 'bench') {
    content.textContent = 'Aplica uma mudança na cópia de teste. A impressora da loja não recebe nada daqui.';
    Object.keys(versions).slice(1).forEach(patch => {
      button(versions[patch], () => {
        if (state.patch !== patch) {
          state.patch = patch;
          state.retry = null; state.new = null; state.done = false;
          list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === versions[patch])));
          display(versions[patch] + ' aplicada. A versão mudou: roda os dois testes desta cópia.');
        }
      }, { pressed: state.patch === patch });
    });
  } else if (zone === 'test') {
    content.textContent = 'Cada ensaio roda com a fila vazia. Conferir só o incidente pode esconder uma compra que deixou de sair.';
    button('Reenviar o mesmo pedido', checkRetry, { primary: true });
    button('Fazer outra compra neste caixa', checkNext);
  } else {
    content.textContent = 'Entrega o que tu consegue demonstrar: incidente reproduzido e dois ensaios passando na mesma versão.';
    button('Entregar a mudança', finish, { primary: true });
  }
  controls.replaceChildren(content, list);
}

function checkRetry() {
  const late = simulate(state.patch, [{ order: tills.A41 }, { order: tills.A41, retry: true }]);
  const lost = simulate(state.patch, [{ order: tills.A41, reaches: false }, { order: tills.A41, retry: true }]);
  state.retry = late.printed.length === 1 && lost.printed.length === 1;
  const note = 'Resposta atrasada: ' + late.printed.length + ' ficha(s). Primeira chamada não chegou: ' + lost.printed.length + ' ficha(s). ';
  display(note + (state.retry ? 'Passou: em ambos os casos, a oficina recebe exatamente uma ficha.' : 'Falhou: reenvio precisa recuperar uma compra perdida sem repetir uma já gravada.'), (late.printed.length !== 1 ? late : lost).printed);
}
function checkNext() {
  const { printed } = simulate(state.patch, [{ order: tills.A41 }, { order: tills.B12 }]);
  state.new = printed.length === 2;
  display(state.new ? 'Passou: o Caixa 2 emitiu #A41 e #B12. Dois pedidos diferentes, duas fichas.' : 'Falhou: o Caixa 2 aceitou #A41, mas #B12 não saiu. O caixa não identifica uma compra.', printed);
}
function finish() {
  if (!state.seen || !state.retry || !state.new) {
    const missing = [];
    if (!state.seen) missing.push('reproduzir a falha no Terminal');
    if (!state.retry) missing.push('passar o teste de reenvio');
    if (!state.new) missing.push('passar o teste de compra nova');
    display('A mudança não saiu. Falta: ' + missing.join('; ') + '.');
    return;
  }
  state.done = true;
  try { localStorage.setItem('iandrade-missao:codigo', 'done'); } catch {}
  display('Mudança entregue na simulação. Antes: #A41 saía duas vezes. Agora: sai uma, mesmo com reenvio; #B12 sai normalmente no mesmo caixa. Guarda esse registro com a entrega.');
}
spots.forEach(button => button.addEventListener('click', () => openZone(button.dataset.zone)));
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.matches('input, textarea, select, [contenteditable]')) return;
  const key = Number(event.key) - 1;
  if (['1', '2', '3', '4'].includes(event.key)) {
    event.preventDefault();
    openZone(spots[key].dataset.zone, true);
  }
});
$('reset').addEventListener('click', () => {
  state = initialState();
  openZone('terminal', true);
  display('Nova rodada. No terminal, repete a operação que o caixa relatou.');
});
openZone('terminal');
