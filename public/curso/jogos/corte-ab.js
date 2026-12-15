import {DURATION, atTime, displayTime, shots, EDL} from './pixel-recipes.js';
import {EDIT_KEY, assessEdit, continuousPlaybackAllowed, editMarks, loadLocal, normalizeOrder, playbackStep, saveLocal, shiftShot} from './pixel-workshop.js';
import {tapePicture, setupRenderer, svgSurface} from './pixel-visual.js';

const $=q=>document.querySelector(q), fit=matchMedia('(prefers-reduced-motion: reduce)');
const svg=$('#fallback'),time=$('#time'),play=$('#play');
let kind='a', position=0, running=false, raf=0, zero=0;
const localStore=(()=>{try{return localStorage}catch{return null}})();
let order=loadLocal(localStore,EDIT_KEY,normalizeOrder);
const playKind=()=>kind==='own'?order:kind;
const picture=()=>tapePicture(atTime(playKind(),position));
let visual=({picture:p})=>svgSurface(svg,p.commands);
function renderStrip(){
 const holder=$('#scene-strip');
 const sequence=kind==='own'?order:EDL[kind];
 holder.replaceChildren(...editMarks(sequence).map(({id,at,name})=>{
  const li=document.createElement('li'),btn=document.createElement('button'),tag=document.createElement('span');
  const thumb=document.createElementNS('http://www.w3.org/2000/svg','svg');
  thumb.setAttribute('viewBox','0 0 320 160');thumb.setAttribute('aria-hidden','true');
  svgSurface(thumb,tapePicture(atTime(playKind(),at+.001)).commands);
  btn.type='button';btn.dataset.shot=id;
  btn.setAttribute('aria-label','Ir para '+name+' em '+displayTime(at)+' s');
  tag.textContent=displayTime(at)+' s';btn.append(thumb,tag);li.append(btn);
  btn.onclick=()=>{position=at;motionSetting();draw();};
  return li;
 }));
}
function draw(){
 const shot=atTime(playKind(),position);visual({picture:tapePicture(shot),time:position});
 time.value=position;
 document.querySelectorAll('#scene-strip [data-shot]').forEach(btn=>{const state=String(btn.dataset.shot===shot.id);if(btn.getAttribute('aria-current')!==state)btn.setAttribute('aria-current',state);});
 const now=displayTime(position);
 const label=now+' segundos: '+shot.name;
 if($('#tempo').textContent!==now+' s')$('#tempo').textContent=now+' s';
 if(time.getAttribute('aria-valuetext')!==label)time.setAttribute('aria-valuetext',label);
 document.querySelectorAll('#edit-list [data-shot]').forEach(v=>{const next=String(kind==='own'&&v.dataset.shot===shot.id);if(v.dataset.current!==next)v.dataset.current=next});
 if($('#shot').textContent!==shot.name)$('#shot').textContent=shot.name;
 if($('#description').textContent!==shot.subtitle)$('#description').textContent=shot.subtitle;
}
function stop(){
 running=false;cancelAnimationFrame(raf);play.textContent=position>=DURATION?'Rever corte':'Reproduzir';
 play.setAttribute('aria-label',play.textContent);
}
function tick(now){
 if(!running)return;
 position=Math.min(DURATION,(now-zero)/1000);
 draw();if(position>=DURATION)stop();else raf=requestAnimationFrame(tick);
}
function go(){
 if(!continuousPlaybackAllowed(fit.matches)){position=playbackStep(kind,position,true,order);draw();return}
 if(running){stop();return;}
 if(position>=DURATION)position=0;
 play.textContent='Pausar';play.setAttribute('aria-label','Pausar corte');running=true;zero=performance.now()-position*1000;raf=requestAnimationFrame(tick);
}
function motionSetting(){
 stop();
 document.body.dataset.motion=fit.matches?'reduced':'full';
 if(fit.matches){play.textContent='Próximo plano';play.setAttribute('aria-label','Ver próximo plano sem animação');}
}
function renderEditList(focus) {
 const marks=editMarks(order);
 const html=marks.map(({id,name,at,duration},idx)=>
  '<li data-shot="'+id+'"><div><strong>'+(idx+1)+'. '+name+'</strong><small>'+displayTime(at)+'–'+displayTime(at+duration)+' s</small></div>'+
  '<div class="edit-moves"><button type="button" data-id="'+id+'" data-move="-1" aria-label="Antecipar '+name+'" '+(idx===0?'disabled':'')+'>Subir</button>'+
  '<button type="button" data-id="'+id+'" data-move="1" aria-label="Atrasar '+name+'" '+(idx===marks.length-1?'disabled':'')+'>Descer</button></div></li>').join('');
 $('#edit-list').innerHTML=html;
 if(focus){
  const next=$('#edit-list [data-id="'+focus.id+'"][data-move="'+focus.direction+'"]:enabled') ??
    $('#edit-list [data-id="'+focus.id+'"]:enabled');
  next?.focus({preventScroll:true});
 }
}
function chooseCut(next){
 kind=next;position=0;motionSetting();renderStrip();draw();
 for(const id of ['a','b'])$('#cut-'+id).setAttribute('aria-pressed',String(id===kind));
 $('#view-label').textContent=kind==='own'?'Sua montagem':kind==='a'?'Corte A':'Corte B';
}
function saveOrder(){
 saveLocal(localStore,EDIT_KEY,order);
}
$('#edit-list').addEventListener('click',ev=>{
 const button=ev.target.closest('[data-move]');
 if(!button||button.disabled)return;
 const {id,move}=button.dataset;
 const direction=Number(move);
 order=shiftShot(order,id,direction);
 saveOrder();
 renderEditList({id,direction});
 $('#move-status').textContent=shots[id].name+' agora é o plano '+(order.indexOf(id)+1)+' de '+order.length+'.';
 $('#edit-feedback').hidden=true;
 if(kind==='own'){position=0;motionSetting();renderStrip();draw();}
});
$('#check-edit').onclick=()=>{
 const result=assessEdit(order), out=$('#edit-feedback');
 out.hidden=false;
 if(result.cluesFirst&&result.proofLast)out.textContent='Passou no desafio: a faísca aparece aos 0 s e a revelação começa aos 6 s. Você manteve 8 s. Agora veja sua montagem e observe se o plano aberto ainda ajuda a entender onde estamos.';
 else if(!result.cluesFirst&&!result.proofLast)out.textContent='A pista começa em '+displayTime(result.wickAt)+' s e a revelação aparece em '+displayTime(result.glowAt)+' s. Antecipe o close do pavio para a primeira posição e deixe a revelação na quarta.';
 else if(!result.cluesFirst)out.textContent='O final ficou preservado. Mas a faísca só aparece em '+displayTime(result.wickAt)+' s. Coloque o close no pavio na primeira posição.';
 else out.textContent='Sua primeira pista já aparece aos 0 s. Agora adie a revelação para a quarta posição: hoje ela começa aos '+displayTime(result.glowAt)+' s e ainda há outro plano depois dela.';
};
$('#reset-edit').onclick=()=>{
 order=normalizeOrder(null);saveOrder();renderEditList();$('#edit-feedback').hidden=true;
 $('#move-status').textContent='Ordem inicial restaurada.';
 if(kind==='own'){position=0;motionSetting();renderStrip();draw();}
};
$('#preview-edit').onclick=()=>{
 chooseCut('own');
 $('.scene').scrollIntoView({block:'nearest',behavior:'auto'});
 play.focus({preventScroll:true});
 if(!fit.matches)go();
};
renderEditList();
for(const choice of ['a','b'])$('#cut-'+choice).onclick=()=>chooseCut(choice);
play.onclick=go;
time.oninput=()=>{position=Number(time.value);motionSetting();draw()};
fit.addEventListener?.('change',motionSetting);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop();});
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-answer]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
 const fb=$('#feedback');
 fb.hidden=false;
 fb.textContent=b.dataset.answer==='b'?'Sim: a faísca aparece logo na abertura. O A dá mais contexto, mas só mostra a pista aos 2,4 s. Isso não prova que o B vai reter mais; é uma hipótese pro seu teste.':'Veja os primeiros quadros de novo. No A, a abertura é só da oficina. No B, a primeira pista é a faísca, antes do plano aberto. Os dois entregam a mesma prova aos 6 s.';
});
motionSetting();renderStrip();draw();
setupRenderer({canvas:$('#pixel'),svg,mode:$('#mode'),getPicture:picture,name:'corte'}).then(drawer=>{visual=drawer;draw()});
