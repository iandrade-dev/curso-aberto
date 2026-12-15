import {setupRenderer,svgSurface} from '../pixel-visual.js';
import {original,lookup,takes,place,simulate,timeOf} from './edicao-model.js';
import {room,film} from './edicao-art.js';
const $=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
const svgNode=(tag,attrs={})=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
const make=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e;};
const button=(label,fn)=>{const b=make('button',label);b.type='button';b.addEventListener('click',fn);return b;};
let pos=1, selected=null, order=Array(4).fill(null), collected=new Set(), frame=0, projection='mine', anim=null, then=null;
const still=svgNode('svg',{viewBox:'0 0 320 160'});$('film-pixel').append(still);
let draw=({picture})=>svgSurface($('fallback'),picture.commands);
const stations=takes.map((t,i)=>{
  const b=button(t.id,()=>go(i));b.className='station';b.setAttribute('aria-label','Plano '+t.id+': '+t.name);$('stations').append(b);return b;
});
const slotButtons=[];
const slots=order.map((_,i)=>{
  const line=make('li'), b=button('',()=>setSlot(i));b.className='slot';slotButtons.push(b);
  const moves=make('div'); moves.className='move';
  const prev=button('↑',()=>swap(i,-1)), next=button('↓',()=>swap(i,1));
  prev.setAttribute('aria-label','Antecipar espaço '+(i+1));next.setAttribute('aria-label','Atrasar espaço '+(i+1));
  moves.append(prev,next);line.append(b,moves);$('timeline').append(line);
  return {line,b,prev,next};
});
const trayBtns=takes.map(t=>{
  const b=button(t.id+' '+t.name,()=>{selected=t.id;update();tell(t.name+' selecionado. Escolha o espaço na linha do tempo.');});$('tray').append(b);return b;
});
function tell(s){$('status').textContent=s;}
function go(i){pos=(i+takes.length)%takes.length;update();}
function collect(){
  const t=takes[pos];collected.add(t.id);selected=t.id;update();tell(t.name+' na bandeja. Escolha o espaço na linha do tempo.');
}
function setSlot(i){
  if(!selected){const current=order[i];if(current){selected=current;update();tell(lookup(current).name+' selecionado. Escolha outro espaço para mover.');}else tell('Pegue ou selecione um plano primeiro.');return;}
  const name=lookup(selected).name;order=place(order,i,selected);selected=null;resetProjection();update();tell(name+' no espaço '+(i+1)+'.');
}
function swap(i,delta){
  const j=i+delta;if(j<0||j>=order.length||!order[i])return;
  [order[i],order[j]]=[order[j],order[i]];resetProjection();update();
  (delta<0?slots[j].prev:slots[j].next).disabled ? slotButtons[j].focus() : (delta<0?slots[j].prev:slots[j].next).focus();
  tell(lookup(order[j]).name+' no espaço '+(j+1)+'.');
}
function update(){
  stations.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===pos));b.classList.toggle('collected',collected.has(takes[i].id));});
  $('here').textContent='À frente: '+takes[pos].name+'.';$('collect').textContent=(collected.has(takes[pos].id)?'Selecionar':'Pegar')+' plano '+takes[pos].id;
  trayBtns.forEach((b,i)=>{b.hidden=!collected.has(takes[i].id);b.setAttribute('aria-pressed',String(selected===takes[i].id));});
  slots.forEach(({line,b,prev,next},i)=>{
    const t=lookup(order[i]); b.replaceChildren(make('small',i*2+'–'+(i*2+2)+' s'),document.createTextNode(t?t.id+' '+t.name:'Vazio'));
    b.setAttribute('aria-label','Espaço '+(i+1)+': '+(t?.name??'vazio'));
    line.style.setProperty('--clip',t?'#'+t.tint.toString(16):'var(--stroke)');
    prev.disabled=!t||i===0;next.disabled=!t||i===3;
  });
  $('compare').disabled=order.some(id=>!id);draw({picture:room(pos,collected)});
}
function stop(){if(anim!==null)cancelAnimationFrame(anim);anim=null;then=null;$('play').textContent='Reproduzir';}
function resetProjection(){stop();$('results').hidden=true;}
function paint(){
  const sequence=projection==='mine'?order:original, i=timeOf(frame), take=lookup(sequence[i]);
  if(!take)return;
  svgSurface(still,film(take.id,(frame%2)/2).commands);
  $('film-caption').textContent=take.id+' • '+take.line;
  $('scrub').value=String(frame);$('seconds').textContent=frame.toFixed(1).replace('.',',')+' s';
  $('insight').textContent=simulate(sequence).notes[i];
  $('original').setAttribute('aria-pressed',String(projection==='original'));
  $('mine').setAttribute('aria-pressed',String(projection==='mine'));
}
function graph(before,after){
  const v=svgNode('svg',{viewBox:'0 0 334 110',role:'img','aria-label':'Permanência simulada aos oito segundos: original '+before.end+', seu corte '+after.end+' de 100'});
  for(let y=15;y<=95;y+=20)v.append(svgNode('line',{x1:14,y1:y,x2:320,y2:y,stroke:'#41526a'}));
  const line=(points,color)=>svgNode('polyline',{points:points.map((n,i)=>(14+i*75)+','+(15+(100-n)*.8)).join(' '),fill:'none',stroke:color,'stroke-width':3});
  v.append(line(before.points,'#80c3d8'),line(after.points,'#f2cc85'));
  const labels=make('div');labels.className='legend';labels.append(make('span','Azul: original, '+before.end+'/100'),make('span','Mel: seu corte, '+after.end+'/100'));
  $('curve').replaceChildren(v,labels);
}
function compare(){
  const before=simulate(original), after=simulate(order), diff=after.end-before.end;
  const passed=after.complete&&diff>0;
  $('results').hidden=false;projection='mine';frame=0;stop();paint();graph(before,after);
  $('score').textContent=(passed?'Missão concluída. ':'')+'No modelo: '+(diff>=0?'+':'')+diff+' pontos no final.'+(!after.complete?' Falta mostrar a promessa ou a prova.':'');
  if(passed){try{localStorage.setItem('iandrade-missao:edicao','done');}catch{/* Comparação ainda funciona sem armazenamento. */}}
  $('result-title').focus();
}
$('stations').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight',' '].includes(e.key))return;
  e.preventDefault();
  const focused=stations.indexOf(e.target);
  const from=focused===-1?pos:focused;
  if(e.key===' '){go(from);collect();}
  else {go(from+(e.key==='ArrowLeft'?-1:1));stations[pos].focus();}
});
$('collect').addEventListener('click',collect);
$('compare').addEventListener('click',compare);
$('reset').addEventListener('click',()=>{selected=null;order=Array(4).fill(null);resetProjection();update();tell('Montagem limpa. Seus planos continuam na bandeja.');});
$('scrub').addEventListener('input',e=>{stop();frame=Number(e.target.value);paint();});
for(const id of ['original','mine'])$(id).addEventListener('click',()=>{stop();projection=id;frame=0;paint();});
$('play').addEventListener('click',()=>{
  if(anim!==null){stop();return;}
  if(frame>=8)frame=0;$('play').textContent='Pausar';
  function tick(t){if(then!==null)frame=Math.min(8,frame+(t-then)/1000);then=t;paint();if(frame<8)anim=requestAnimationFrame(tick);else stop();}
  anim=requestAnimationFrame(tick);
});
update();
setupRenderer({canvas:$('canvas'),svg:$('fallback'),mode:$('render-mode'),getPicture:()=>room(pos,collected),name:'ilha-edicao'}).then(renderer=>{draw=renderer;draw({picture:room(pos,collected)});});
