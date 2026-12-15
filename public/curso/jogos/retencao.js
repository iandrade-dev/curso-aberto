import {checkpoints, pct, pt, interval, dropRate} from './pixel-recipes.js';
import {PLAN_KEY, assessPlan, loadLocal, normalizePlan, saveLocal} from './pixel-workshop.js';
import {setupRenderer,svgSurface} from './pixel-visual.js';
const $=q=>document.querySelector(q), svg=$('#fallback'), canvas=$('#pixel');
let selected=1;
let render=({picture})=>svgSurface(svg,picture.commands);
const aCol=0xefda9e,bCol=0xb8eee3;
function picture(){
 const x=t=>38+Math.round(t/24*244),y=n=>133-Math.round(n/1000*108), p=checkpoints[selected], commands=[['r',0,0,320,160,0x13272a,0]];
 for(let i=0;i<5;i++)commands.push(['r',38,y(i*250),244,1,i%2===0?0x42625d:0x2d4949,0]);
 for(let i=0;i<4;i++){const l=checkpoints[i];commands.push(['r',x(l.t)-1,24,i===selected?2:1,110,i===selected?0x899c7d:0x3b5651,0]);}
 for(const [key,col] of [['a',aCol],['b',bCol]]){
  for(let j=0;j<checkpoints.length-1;j++){const [v,w]=[checkpoints[j],checkpoints[j+1]];commands.push(['l',x(v.t),y(v[key]),x(w.t),y(w[key]),3,col,0]);}
  for(const v of checkpoints)commands.push(['e',x(v.t),y(v[key]),3,3,col,60]);
  commands.push(['e',x(p.t),y(p[key]),5,5,col,100]);
 }
 return {commands};
}
function draw(){
 const p=checkpoints[selected],delta=interval(selected);
 render({picture:picture()});
 $('#moment').textContent=p.t+' s · '+p.label;
 $('#measure-a').textContent=pct(p.a)+'% · '+pt(p.a);
 $('#measure-b').textContent=pct(p.b)+'% · '+pt(p.b);
 $('#interval').textContent=delta?'Entre '+delta.from+' e '+delta.to+' s, saíram '+pt(delta.a)+' do A e '+pt(delta.b)+' do B.':'Aqui, cada corte tem 1.000 espectadores.';
 document.querySelectorAll('#moments button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===selected)));
}
document.querySelectorAll('#moments button').forEach(b=>b.onclick=()=>{selected=Number(b.dataset.t);draw()});
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-answer]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
 const fb=$('#feedback');fb.hidden=false;
 fb.textContent=b.dataset.answer==='b'?'É a primeira hipótese pra testar. O B passa 3 s com 90 pessoas a mais, perde 230 até 8 s (A perdeu 120) e chega ao fim com 20 a menos. Veja o que muda naquele trecho antes de refazer tudo.':'Antes de refazer a abertura, compare 3 e 8 s: no primeiro ponto, o B segura mais gente. É na transição seguinte que ele perde a vantagem.';
});
const mode=document.createElement('p');mode.className='mode';mode.textContent='Gráfico interativo';$('#interval').after(mode);
draw();setupRenderer({canvas,svg,mode,getPicture:picture,name:'retencao'}).then(drawer=>{render=drawer;draw()});

const form=$('#plan'), outcome=$('#plan-feedback');
const localStore=(()=>{try{return localStorage}catch{return null}})();
function values(){return Object.fromEntries(new FormData(form).entries())}
function updateFields(data){
 for(const [name,value] of Object.entries(data))form.elements.namedItem(name).value=value;
}
updateFields(loadLocal(localStore,PLAN_KEY,normalizePlan));
form.addEventListener('change',()=>{
 saveLocal(localStore,PLAN_KEY,normalizePlan(values()));
 outcome.hidden=true;
});
form.addEventListener('submit',ev=>{
 ev.preventDefault();
 const result=assessPlan(values());
 if(!result.ready)return;
 outcome.replaceChildren();outcome.hidden=false;
 const title=document.createElement('strong');
 title.textContent=result.pass?'Teste com comparação útil.':'Ajuste o plano antes de rodar.';
 outcome.append(title);
 if(result.pass){
  const text=document.createElement('p');
  text.textContent='Compare o abandono no intervalo de 3 a 8 s entre quem chegou aos 3 s. Exemplo atual: A perdeu '+dropRate(checkpoints[1].a,checkpoints[2].a)+'% e B perdeu '+dropRate(checkpoints[1].b,checkpoints[2].b)+'%. O teste ainda não rodou; não dá pra prometer melhora.';
  outcome.append(text);
 }else{
  const notes=document.createElement('ul');
  for(const reason of result.reasons){const item=document.createElement('li');item.textContent=reason;notes.append(item)}
  outcome.append(notes);
 }
});
form.addEventListener('reset',()=>{
 saveLocal(localStore,PLAN_KEY,normalizePlan(null));
 outcome.hidden=true;
});
