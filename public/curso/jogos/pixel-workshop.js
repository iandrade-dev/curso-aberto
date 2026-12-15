import {EDL, DURATION, atTime, shots} from './pixel-recipes.js';

const MOVES = new Set([-1, 1]);
const DEFAULT_ORDER = Object.freeze([...EDL.a]);
export const EDIT_KEY = 'chaminha:corte-ab:ordem:v2';
export const PLAN_KEY = 'chaminha:retencao:plano:v1';

export function validOrder(value) {
 return Array.isArray(value) && value.length === DEFAULT_ORDER.length &&
   new Set(value).size === value.length && value.every(id => Object.hasOwn(shots, id));
}
export function normalizeOrder(value) {
 return [...(validOrder(value) ? value : DEFAULT_ORDER)];
}
export function shiftShot(input, id, direction) {
 const order = normalizeOrder(input);
 const from = order.indexOf(id), to = from + direction;
 if (from < 0 || !MOVES.has(direction) || to < 0 || to >= order.length) return order;
 [order[from], order[to]] = [order[to], order[from]];
 return order;
}
export function editMarks(input) {
 const order = normalizeOrder(input);
 let at = 0;
 return order.map(id => {
  const mark = {id, at, name:shots[id].name, duration:shots[id].duration};
  at += mark.duration;
  return mark;
 });
}
export function assessEdit(input) {
 const marks = editMarks(input);
 const wick = marks.find(({id})=>id==='wick');
 const glow = marks.find(({id})=>id==='glow');
 return {
  cluesFirst: wick.at===0,
  proofLast: glow.at===DURATION-glow.duration,
  wickAt: wick.at,
  glowAt: glow.at,
 };
}
export function playbackStep(kind, t, reduced, order = DEFAULT_ORDER) {
 const sequence = kind === 'own' ? normalizeOrder(order) : kind;
 if (t >= DURATION) return 0;
 if (!reduced) return Math.max(0, t);
 // Pass the exact boundary: decimal additions can be represented with tiny errors.
 const current = atTime(sequence,t);
 return Math.min(DURATION,current.end+.000001);
}
export function continuousPlaybackAllowed(reduced){return !reduced}

export const planValues = Object.freeze({
 edit:['transition','hook','all'],
 groups:['shared','different'],
 measure:['conditional','views','end'],
});
export function normalizePlan(value) {
 return Object.fromEntries(Object.entries(planValues).map(([key,options])=>[key,options.includes(value?.[key])?value[key]:'']));
}
export function assessPlan(value) {
 const {edit,groups,measure}=normalizePlan(value);
 if(!edit||!groups||!measure)return {ready:false,pass:false,reasons:[]};
 const reasons=[];
 if(edit==='hook')reasons.push('Seu gancho já segura mais pessoas até 3 s. Teste primeiro a passagem de 3 a 8 s.');
 if(edit==='all')reasons.push('Se alterar gancho, imagem e transição juntos, não dá pra separar o papel da transição.');
 if(groups==='different')reasons.push('Se cada versão receber um público ou uma origem diferente, a diferença não pode ser atribuída à edição.');
 if(measure==='views')reasons.push('Visualizações totais não dizem quantas pessoas atravessaram a passagem.');
 if(measure==='end')reasons.push('Chegar ao fim é um resultado útil, mas não localiza se a passagem melhorou. Use o intervalo de 3 a 8 s como métrica principal.');
 return {ready:true,pass:!reasons.length,reasons};
}
export function loadLocal(storage,key,normalize) {
 try{return normalize(JSON.parse(storage?.getItem(key)??'null'));}catch{return normalize(null);}
}
export function saveLocal(storage,key,value) {
 try{storage?.setItem(key,JSON.stringify(value));return Boolean(storage);}catch{return false;}
}
