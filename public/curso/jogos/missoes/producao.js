import { setupRenderer, svgSurface } from '../pixel-visual.js';

const format = [
 { id:'voice', name:'Narração própria', detail:'Você tem dois minutos de voz gravada. O vídeo pode mostrar só a bancada.', cost:6, time:7 },
 { id:'caption', name:'Texto na tela', detail:'Dispensa locutor. Reserve tempo para revisar a leitura no celular.', cost:2, time:10 },
 { id:'guest', name:'Voz convidada', detail:'A amostra já existe, mas a pessoa só grava na segunda-feira.', cost:4, time:6 },
];
const starts = [
 { id:'bench', name:'A luminária e o cartão', detail:'Take seu. Mão entra pela esquerda, câmera parada.', cost:4, time:6, axis:'left', own:true },
 { id:'reverse', name:'Luminária vista do outro lado', detail:'Take seu. Mão entra pela direita.', cost:3, time:4, axis:'right', own:true },
 { id:'viral', name:'Abertura de um canal de fora', detail:'Arquivo baixado, publicação não autorizada.', cost:0, time:2, axis:'left', own:false },
];
const ends = [
 { id:'compare', name:'Com e sem cartão, mesmo quadro', detail:'Seu teste. Câmera fixa, mão pela esquerda. Dá para ver a sombra mudar.', cost:5, time:7, axis:'left', proof:true },
 { id:'reverseCompare', name:'Com e sem cartão, ângulo inverso', detail:'Seu teste no outro lado. Câmera fixa, mão pela direita.', cost:7, time:11, axis:'right', proof:true },
 { id:'beauty', name:'Foto final do objeto iluminado', detail:'Foto sua. Mostra o resultado, mas não o que mudou.', cost:2, time:3, axis:'any', proof:false },
];
const groups={format,start:starts,end:ends};
const form=document.querySelector('#assembly');
const q=id=>document.getElementById(id);
for (const [key,options] of Object.entries(groups)) {
 for (const item of options) {
  const label=document.createElement('label');
  label.className='option';
  label.innerHTML=`<input type="radio" name="${key}" value="${item.id}"><span><b>${item.name}</b><small>${item.detail}</small></span><span class="price">R$ ${item.cost}<br>${item.time} min</span>`;
  q(`${key}-options`).append(label);
 }
}
let state={}, frame='start', previewTimers=[], draw;
const svg=q('fallback'), canvas=q('pixel');
function read() {
 const values=new FormData(form);
 return Object.fromEntries(Object.entries(groups).map(([key,options])=>[key,options.find(x=>x.id===values.get(key))]));
}
function score(s) {
 const chosen=Object.values(s).filter(Boolean);
 const cost=chosen.reduce((n,x)=>n+x.cost,0);
 const time=chosen.reduce((n,x)=>n+x.time,0);
 const missing=[];
 if (!s.format) missing.push('Escolha como o vídeo vai falar.');
 if (!s.start) missing.push('Escolha o primeiro plano.');
 if (!s.end) missing.push('Escolha o plano do resultado.');
 const issues=[];
 if (s.format?.id==='guest') issues.push('A voz convidada não está disponível hoje. Use sua voz ou texto na tela.');
 if (s.start && !s.start.own) issues.push('A abertura não tem autorização para publicação. Use um take seu.');
 if (s.end && !s.end.proof) issues.push('A foto final não prova o efeito. Mostre o mesmo quadro com e sem o cartão.');
 if (s.start && s.end?.proof && s.start.axis!==s.end.axis) issues.push('A mão troca de lado no corte. Use dois planos do mesmo ângulo.');
 if (cost>16) issues.push(`Passou R$ ${cost-16} do orçamento.`);
 if (time>25) issues.push(`Passou ${time-25} min da janela de produção.`);
 return {cost,time,issues:[...missing,...issues]};
}
function picture() {
 const shot=state[frame];
 const axis=shot?.axis || 'left';
 const mirror=axis==='right';
 const dark=0x132638, wall=0x213947, panel=0x365464, floor=0x221e2b, walnut=0x7c4b47;
 const tan=0xedb189, amber=0xfdc17f, chalk=0xfff4d9, blue=0x77b6c2;
 const commands=[];
 const rect=(x,y,w,h,c,em=0)=>commands.push(['r',mirror?320-x-w:x,y,w,h,c,em]);
 rect(0,0,320,160,dark);
 for(let y=8;y<100;y+=16)rect(0,y,320,1,0x2c424b);
 rect(24,17,74,40,wall); rect(28,21,66,32,0x3a575b);
 rect(31,25,59,24,panel); rect(58,25,4,24,wall); rect(31,34,59,3,wall);
 rect(230,28,68,37,wall); rect(234,33,60,28,0x162f42);
 for(let i=0;i<5;i++){rect(239+i*10,48-i%3*3,5,9+i%3*3,blue);}
 rect(0,110,320,50,floor);rect(0,109,320,14,walnut);rect(0,109,320,3,tan);rect(0,123,320,6,0x452c3b);
 rect(24,129,12,31,0x593940);rect(284,129,12,31,0x593940);
 rect(72,103,53,6,0x26232c);rect(94,63,8,42,0x4e6880);rect(97,62,28,6,0x4e6880);
 rect(119,61,12,18,0x56797a);rect(114,68,24,9,0x658c83);rect(111,77,33,4,amber,.4);
 const cone=shot?.id==='beauty'?0x665266:0x64515a;
 for(let i=0;i<7;i++)rect(110-i*3,82+i*4,34+i*6,4,cone);
 if (frame==='end' && shot?.proof) {
   rect(136,89,178,17,0x3d313e);
   rect(158,97,31,10,0x3a414e);rect(242,97,31,10,0xc99869);
   rect(164,84,13,19,0x587886);rect(249,84,13,19,0xb1ded1);
   rect(194,104,12,3,0x4f4649);rect(277,104,12,3,0xd9a876);
   rect(213,81,4,25,chalk,.25);
 } else {
   rect(153,102,66,5,0x553d41);
   rect(177,86,14,19,frame==='end'?0xafdec9:blue);rect(179,87,4,15,0x466b72);
   const card=shot?.id==='beauty'?0xfcebc3:chalk;
   rect(216,73,7,34,0xac926d);rect(219,73,9,33,card,.18);
   if (shot && frame==='start') {
     rect(0,94,43,15,0x4b6483);
     rect(43,96,69,10,tan);rect(106,92,13,15,tan);rect(116,94,19,5,tan);
     if(!shot.own){rect(0,0,320,10,0x975c5b);rect(0,150,320,10,0x975c5b);}
   }
 }
 rect(256,137,44,10,0x2d4557);rect(260,139,6,5,blue);rect(269,139,22,2,0x7d95a4);
 return {commands};
}

const mode=document.createElement('span');
let render=()=>svgSurface(svg,picture().commands);
render();
setupRenderer({canvas,svg,mode,getPicture:picture,name:'Producao'}).then(drawer=>{draw=drawer; render=()=>draw({picture:picture()});render();});

function stop() {
 for (const t of previewTimers) window.clearTimeout(t);
 previewTimers=[];
 q('play').textContent='Assistir ao ensaio';
}
function show(which) {
 frame=which;
 const start=state.start, end=state.end;
 q('shot-text').textContent = which==='start'
  ? (start ? `${start.name}. ${state.format?.id==='caption'?'Texto:':'Fala:'} “O que muda se eu colocar um cartão ao lado da lâmpada?”` : 'Escolha a cena de abertura para ver a amostra.')
  : (end?.proof ? 'Mesmo objeto, mesmo ângulo. O cartão rebate luz para o lado que estava na sombra.' : end ? 'A foto tem luz, mas não mostra a diferença.' : 'Escolha o plano que mostra o resultado.');
 Array.from(q('timeline').children).forEach((node,i)=>{
  node.textContent = i===0 ? `1. ${start?.name||'Apresentar o teste'}` : `2. ${end?.name||'Mostrar o resultado'}`;
  if((i===0&&which==='start')||(i===1&&which==='end'))node.setAttribute('aria-current','step');
  else node.removeAttribute('aria-current');
 });
 const visual = state[which];
 svg.setAttribute('aria-label',visual?`Bancada ilustrada: ${visual.name}`:'Bancada ilustrada com luminária e papel branco');
 render();
}
function update(which='start') {
 stop();
 state=read();
 q('play').disabled=!(state.start&&state.end);
 const t=score(state);
 q('totals').textContent=`R$ ${t.cost} de 16 · ${t.time} de 25 min`;
 q('feedback').replaceChildren();
 delete q('feedback').dataset.state;
 show(which);
}
form.addEventListener('change',e=>update(e.target.name==='end'?'end':'start'));
form.addEventListener('reset',()=>queueMicrotask(()=>update()));
form.addEventListener('submit',e=>{
 e.preventDefault();
 const s=score(state), feedback=q('feedback');
 feedback.replaceChildren();
 const title=document.createElement('strong');
 if(s.issues.length){
  feedback.dataset.state='revise';
  title.textContent='Ainda não fecha';
  const list=document.createElement('ul');
  for(const item of s.issues){
   const row=document.createElement('li');row.textContent=item;list.append(row);
  }
  feedback.append(title,list);
 } else {
  feedback.dataset.state='ready';
  title.textContent='Piloto viável';
  const summary=document.createElement('span');
  summary.textContent=`Você sai com dois planos seus em sequência, prova visível e ${state.format.id==='caption'?'texto que dá para revisar':'voz disponível hoje'}. Total: R$ ${s.cost} e ${s.time} min. A série pode repetir a mesma bancada com uma pergunta nova.`;
  feedback.append(title,summary);
  try{localStorage.setItem('iandrade-missao:producao','done');}catch{}
 }
});
q('play').addEventListener('click',()=>{
 if(previewTimers.length){stop();return;}
 if(!state.start||!state.end)return;
 show('start');
 q('play').textContent='Parar ensaio';
 previewTimers.push(window.setTimeout(()=>show('end'),1900),window.setTimeout(stop,4400));
});
update();
