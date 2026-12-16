const test = [
  { code: 'A', label: 'Plano aberto', starts: 1200, finishes: 540 },
  { code: 'B', label: 'Plano fechado', starts: 800, finishes: 480 },
];
const challenge = [
  { code: 'C', label: 'Abertura C', starts: 200, finishes: 140 },
  { code: 'D', label: 'Abertura D', starts: 300, finishes: 180 },
];
const stages = [
  {
    id: 'watch', chapter: 'Sala de edição · Simulação', title: 'Qual abertura repetir?',
    guide: 'Você filmou uma folha que muda de cor sob a luminária. Abra os dois cortes para ver o que o público tinha de esperar até o segundo 9.',
    next: 'Ver as fitas',
  },
  {
    id: 'compare', chapter: 'As fitas', title: 'Iguale a escala das fitas',
    guide: 'A teve mais chegadas e mais inícios. Use a régua para comparar o que aconteceria com 100 inícios em cada fita.',
    next: 'Escolher o corte',
  },
  {
    id: 'choose', chapter: 'Sua escolha', title: 'Qual abertura você testaria de novo?',
    guide: 'Agora as duas fitas começam com 100. Qual deixou mais fotogramas acesos até a mudança de luz? Escolha a fita.',
    next: 'Ir para o desafio',
  },
  {
    id: 'challenge', chapter: 'Desafio', title: 'E se o vídeo fosse outro?',
    guide: 'Compare as novas fitas. Em qual abertura uma parte maior de quem deu play viu a ponte de papel aguentar o peso?',
    next: 'Ver o resultado',
  },
  {
    id: 'done', chapter: 'Montagem concluída', title: 'Abertura B na próxima gravação',
    guide: 'Você escolheu o corte com a maior parte do público chegando ao momento certo. Repita o teste com B em uma nova gravação para ver se a vantagem se mantém.',
    next: 'Recomeçar',
  },
];

const byId = (id) => document.getElementById(id);
const position = byId('position');
const progress = byId('progress');
const title = byId('title');
const next = byId('next');
const back = byId('back');
const lever = byId('equalize');
const hint = byId('hint');
const monitors = [...document.querySelectorAll('[data-watch]')];
const panels = [...document.querySelectorAll('[data-stage]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const format = new Intl.NumberFormat('pt-BR');
const ratio = (cut) => 100 * cut.finishes / cut.starts;
const winner = (cuts) => cuts.reduce((best, cut) => ratio(cut) > ratio(best) ? cut : best);
const reelTrays = [byId('compare-reels'), byId('choose-reels'), byId('challenge-reels')];

let step = 0;
let seen = [false, false];
let clips = [0, 0];
let equalized = false;
let choices = [null, null];
let challengeRuler = false;
let challengeTried = false;

function makeReel(cut, onSelect) {
  const reel = document.createElement(onSelect ? 'button' : 'div');
  reel.className = 'reel';
  if (onSelect) {
    reel.type = 'button';
    reel.setAttribute('aria-pressed', 'false');
    reel.addEventListener('click', () => onSelect(cut.code));
  }
  reel.innerHTML = `
    <span class="reel-head">
      <span class="reel-name"><b class="cut-letter" data-letter="${cut.code}">${cut.code}</b><span>${cut.label}</span></span>
      <span class="reel-count"></span>
    </span>
    <span class="film" aria-hidden="true">
      <span class="film-base"></span><span class="film-mark"></span>
    </span>`;
  return reel;
}

const reelGroups = [test, test, challenge].map((cuts, index) => {
  const group = cuts.map((cut) => makeReel(cut, index > 0 ? (code) => choose(index - 1, code) : null));
  reelTrays[index].append(...group);
  return group;
});

function renderReels(index, cuts, ruler) {
  const largestStart = Math.max(...cuts.map((cut) => cut.starts));
  cuts.forEach((cut, i) => {
    const reel = reelGroups[index][i];
    const base = ruler ? 100 : 100 * cut.starts / largestStart;
    const mark = ruler ? ratio(cut) : 100 * cut.finishes / largestStart;
    reel.style.setProperty('--base', `${base}%`);
    reel.style.setProperty('--mark', `${mark}%`);
    reel.querySelector('.reel-count').textContent = ruler
      ? `${format.format(mark)} de 100`
      : `${format.format(cut.finishes)} / ${format.format(cut.starts)}`;
    const summary = ruler
      ? `${format.format(mark)} de 100 inícios chegaram ao momento marcado`
      : `${format.format(cut.finishes)} chegaram, de ${format.format(cut.starts)} inícios`;
    reel.setAttribute('aria-label', `${cut.label}, corte ${cut.code}. ${summary}`);
    if (index) reel.setAttribute('aria-pressed', String(choices[index - 1] === cut.code));
  });
}

function say(node, message, tone = '') {
  node.textContent = message;
  node.dataset.tone = tone;
}

function renderComparison() {
  renderReels(0, test, equalized);
  byId('scale-mode').textContent = equalized ? 'Por 100 inícios' : 'Contagem do teste';
  byId('scale-key').innerHTML = equalized
    ? '<span class="key-light"></span> Cada fotograma aceso vale 5 chegadas'
    : '<span class="key-light"></span> Chegaram ao segundo 9';
  lever.setAttribute('aria-pressed', String(equalized));
  say(byId('compare-feedback'), equalized
    ? 'Em A, 540 ÷ 1.200 = 0,45. Mantendo essa proporção, são 45 chegadas a cada 100 inícios.'
    : 'A fita inteira mostra quem deu play. O trecho aceso mostra quem ficou até a luz mudar.');
}

function renderChallenge() {
  renderReels(2, challenge, challengeRuler);
  byId('challenge-mode').textContent = challengeRuler ? 'Por 100 inícios' : 'Contagem do teste';
  byId('challenge-key').innerHTML = challengeRuler
    ? '<span class="key-light"></span> Cada fotograma aceso vale 5 chegadas'
    : '<span class="key-light"></span> Viram a ponte aguentar o peso';
  hint.hidden = !challengeTried || challengeRuler;
}

function renderNavigation() {
  next.disabled = ![
    seen.every(Boolean),
    equalized,
    choices[0] === winner(test).code,
    choices[1] === winner(challenge).code,
    true,
  ][step];
  back.hidden = step === 0;
}

function goTo(target) {
  step = target;
  const view = stages[step];
  for (const panel of panels) panel.hidden = panel.dataset.stage !== view.id;
  byId('chapter').textContent = view.chapter;
  title.textContent = view.title;
  byId('guide').textContent = view.guide;
  position.textContent = `${step + 1} / ${stages.length}`;
  progress.value = step + 1;
  progress.setAttribute('aria-valuetext', `Etapa ${step + 1} de ${stages.length}, ${view.chapter}`);
  byId('next-label').textContent = view.next;
  byId('next-symbol').textContent = view.id === 'done' ? '↻' : '→';
  renderNavigation();
  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if (view.id === 'done') void showAccountProgress();
}

const lessonId = 'piloto-retencao';

const accountBox = byId('finish-account');
const accountMessage = byId('account-feedback');
const saveButton = byId('save-progress');
const accountLink = byId('account-link');

function clearAccountProgress() {
  accountBox.hidden = saveButton.hidden = accountLink.hidden = true;
  accountMessage.textContent = '';
}

function rememberLocalCompletion() {
  try {
    const key = 'chaminha-v3-done';
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    const completed = Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : [];
    localStorage.setItem(key, JSON.stringify([...new Set([...completed, lessonId])]));
  } catch {
    // Storage can be blocked while the lesson itself remains playable.
  }
}

const config = fetch('/curso/config.json').then(r => r.json()).catch(() => ({ contas: false }));
async function showAccountProgress() {
  clearAccountProgress();
  accountBox.hidden = accountLink.hidden = false;
  if (!(await config).contas) {
    rememberLocalCompletion();
    return;
  }
  accountLink.href = '/curso/conta/';
  accountLink.textContent = 'Meu progresso';
  try {
    const api = '/api/curso/v1';
    const response = await fetch(api + '/session', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const { account } = await response.json();
    if (!account) {
      rememberLocalCompletion();
      accountLink.textContent = 'Entrar para guardar a conclusão';
      return;
    }
    const saved = await fetch(api + '/progress/' + lessonId, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: account.username }),
    });
    if (!saved.ok) throw new Error();
    accountMessage.textContent = 'Aula guardada na sua conta. Saldo de ' + (await saved.json()).coins + ' moedas.';
  } catch {
    accountMessage.textContent = 'Não foi possível salvar na conta. Confira sua sessão.';
    saveButton.hidden = false;
  }
}
saveButton.addEventListener('click', showAccountProgress);

function play(index) {
  const button = monitors[index];
  if (clips[index]) return;
  const timecode = button.querySelector('.timecode');
  button.dataset.state = 'playing';
  button.setAttribute('aria-disabled', 'true');
  const began = performance.now();
  const duration = motion.matches ? 0 : 1000;

  const tick = (now) => {
    const time = duration ? Math.min((now - began) / duration, 1) : 1;
    timecode.textContent = `00:0${Math.floor(time * 9)}`;
    if (time < 1) {
      clips[index] = requestAnimationFrame(tick);
      return;
    }
    clips[index] = 0;
    seen[index] = true;
    button.dataset.state = 'watched';
    button.removeAttribute('aria-disabled');
    button.setAttribute('aria-label', `Rever corte ${test[index].code}. A folha fica dourada no segundo 9.`);
    say(byId('watch-feedback'), seen.every(Boolean)
      ? 'Nos dois cortes, a folha fica dourada no segundo 9. Esse é o ponto em que vamos contar quem ainda estava assistindo.'
      : `No corte ${test[index].code}, a folha fica dourada no segundo 9. Abra o outro corte para comparar.`);
    renderNavigation();
  };
  clips[index] = requestAnimationFrame(tick);
}

function choose(round, code) {
  const cuts = round === 0 ? test : challenge;
  const correct = code === winner(cuts).code;
  choices[round] = code;
  if (round === 0) {
    renderReels(1, test, true);
    say(byId('choose-feedback'), correct
      ? 'Corte B separado. De cada 100 inícios, 60 chegariam à mudança de luz, contra 45 no corte A.'
      : 'As duas fitas começam com 100. O trecho aceso mais comprido representa mais chegadas nessa mesma escala. Compare as fitas e tente de novo.',
    correct ? 'good' : 'retry');
  } else {
    challengeTried = true;
    if (correct) challengeRuler = true;
    renderChallenge();
    say(byId('challenge-feedback'), correct
      ? 'C leva mais gente até o momento da ponte para cada 100 inícios. São 70 de 100 no C e 60 de 100 no D.'
      : 'D teve mais chegadas e também teve mais inícios. Use a régua para comparar os trechos acesos com o mesmo ponto de partida.',
    correct ? 'good' : 'retry');
  }
  renderNavigation();
}

function reset() {
  clips.forEach(cancelAnimationFrame);
  clips = [0, 0];
  seen = [false, false];
  equalized = false;
  choices = [null, null];
  challengeRuler = false;
  challengeTried = false;
  monitors.forEach((button, index) => {
    delete button.dataset.state;
    button.removeAttribute('aria-disabled');
    button.setAttribute('aria-label', `Reproduzir corte ${test[index].code}, ${test[index].label.toLowerCase()}`);
    button.querySelector('.timecode').textContent = '00:00';
  });
  for (const id of ['watch-feedback', 'choose-feedback', 'challenge-feedback']) say(byId(id), '');
  renderComparison();
  renderReels(1, test, true);
  renderChallenge();
  goTo(0);
}

monitors.forEach((button, index) => button.addEventListener('click', () => play(index)));
lever.addEventListener('click', () => {
  equalized = !equalized;
  renderComparison();
  renderNavigation();
});
hint.addEventListener('click', () => {
  challengeRuler = true;
  renderChallenge();
  say(byId('challenge-feedback'), 'Com 100 inícios em cada fita, compare o trecho aceso e escolha de novo.');
  document.querySelector('#challenge-reels button').focus();
});
back.addEventListener('click', () => goTo(step - 1));
next.addEventListener('click', () => step === stages.length - 1 ? reset() : goTo(step + 1));
renderComparison();
renderReels(1, test, true);
renderChallenge();
