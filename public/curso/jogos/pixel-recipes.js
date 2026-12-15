export const DURATION = 8;
export const shots = Object.freeze({
  wide: {duration:2.4, name:'Plano aberto', subtitle:'A oficina está escura.'},
  wick: {duration:2.1, name:'Close no pavio', subtitle:'Uma faísca toca o pavio.'},
  cup:  {duration:1.5, name:'A pista', subtitle:'Repare no vidro que cobre a chama.'},
  glow: {duration:2.0, name:'A revelação', subtitle:'O vidro espalha a luz pela bancada.'},
});
export const EDL = Object.freeze({a:['wide','wick','cup','glow'], b:['wick','wide','cup','glow']});
export function atTime(kind, t){
 const order=Array.isArray(kind)?kind:(EDL[kind]??EDL.a);
 t=Math.max(0,Math.min(DURATION,Number(t)||0));
 let start=0;
 for (const id of order){
  const end=start+shots[id].duration;
  if(t<end||id===order.at(-1))return {id,start,end,p:Math.min(1,(t-start)/shots[id].duration),...shots[id]};
  start=end;
 }
}
export const checkpoints=Object.freeze([
 {t:0, a:1000,b:1000,label:'Início'},
 {t:3, a:730,b:820,label:'Primeira promessa'},
 {t:8, a:610,b:590,label:'Transição para a explicação'},
 {t:24,a:460,b:440,label:'Final'},
]);
export const pct=n=>Number.isInteger(n/10)?n/10:(n/10).toFixed(1).replace('.',',');
export const pt=n=>n.toLocaleString('pt-BR');
export function interval(i){if(i<=0)return null;const a=checkpoints[i-1],b=checkpoints[i];return {a:a.a-b.a,b:a.b-b.b,from:a.t,to:b.t};}

export function dropRate(start,end) {
 if(!(start>0) || end<0 || end>start) return '—';
 return new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1}).format((start-end)/start*100);
}
export const displayTime=t=>Number(t.toFixed(1)).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
