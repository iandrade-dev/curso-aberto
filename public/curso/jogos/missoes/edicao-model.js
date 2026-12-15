export const takes = [
  { id:'A', name:'Vinheta do canal', line:'Um selo de abertura ocupa a tela.', tint:0xaf8bcb },
  { id:'B', name:'Papel já na mesa', line:'A mão mostra as dobras sem explicar o desafio.', tint:0x79bfc4 },
  { id:'C', name:'Ponte + peso', line:'Ponte e peso no mesmo quadro: dá para ver logo o teste.', tint:0xf2cc85 },
  { id:'D', name:'Peso descendo', line:'O peso se aproxima da ponte.', tint:0xe59b73 },
  { id:'E', name:'Ponte sustenta', line:'A ponte sustenta o peso sem ceder.', tint:0x8bcca1 },
  { id:'F', name:'Valeu por assistir', line:'Entra a tela de despedida.', tint:0x9eafc2 },
];
export const original = ['A','B','C','E'];
export const timeOf = (seconds) => Math.max(0,Math.min(3,Math.floor(seconds/2)));
export const lookup = (id) => takes.find(t=>t.id===id);
export function place(timeline,index,take) {
  const before=timeline.indexOf(take), result=[...timeline];
  if (before!==-1) result[before]=result[index];
  result[index]=take;
  return result;
}
export function simulate(order) {
  if(order.length!==4 || new Set(order).size!==4 || order.some(id=>!lookup(id))) throw new TypeError('Monte quatro planos diferentes.');
  let remaining=100, promised=false, proved=false, detail=false;
  const points=[100], notes=[];
  order.forEach((id,i)=>{
    let loss;
    if(id==='C'){loss=proved?14:3; promised=true; notes.push('O teste fica claro no quadro.');}
    else if(id==='D'){loss=promised&&!proved?4:12; detail=true; notes.push(promised?'O peso avança depois que o desafio está claro.':'O peso se move sem o contexto do desafio.');}
    else if(id==='E'){loss=promised?(detail?2:6):16; proved=true; notes.push(promised?'O resultado responde à promessa.':'O resultado aparece antes de o desafio ficar claro.');}
    else if(id==='A'){loss=16; notes.push('A vinheta consome tempo sem mostrar o teste.');}
    else if(id==='B'){loss=promised?7:13; notes.push(promised?'A preparação explica o que está em jogo.':'O papel aparece, mas o público ainda não vê o teste.');}
    else{loss=proved&&promised?5:18; notes.push(proved&&promised?'O encerramento vem depois da prova.':'O corte encerra antes de completar a história.');}
    if(i===3 && !proved){loss+=14;notes[i]+=' O vídeo não entrega a prova.';}
    remaining-=loss; points.push(remaining);
  });
  return {points,notes,end:remaining,complete:promised&&proved};
}
