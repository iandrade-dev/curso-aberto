// Mesa de revisão de vídeo. Cada cartão mostra a evidência do ensaio aberto.
const c = {
  frame: 0xac896e, fundo: 0x243641, frio: 0x82aabc, quente: 0xedbf89,
  papel: 0xe7d8ba, tinta: 0x384955, verde: 0x92b9a5, rosa: 0xc88f87,
};
function prancheta(d) {
  const x=15, y=74, plano={z:.92};
  return {
    rect:(a,b,w,h,cor)=>d.rect(x+a,y+b,w,h,cor,plano),
    line:(a,b,u,v,w,cor)=>d.line(x+a,y+b,x+u,y+v,w,cor,plano),
    oval:(a,b,ra,rb,cor)=>d.ellipse(x+a,y+b,ra,rb,cor,plano),
    text:(a,b,t,cor=c.papel)=>d.text(x+a,y+b,t,cor,1),
    poly:(p,cor)=>d.poly(p.map(([a,b])=>[x+a,y+b]),cor,plano),
  };
}
function som(g,etapa,i) {
  g.rect(10,23,148,62,c.tinta);g.line(14,54,153,54,1,c.frio);
  const duracoes = etapa==='guia' ? (i===0 ? [45,6,42] : [45,27,42]) : (i===0 ? [18,5,18,5,31] : [18,16,33]);
  let x=18;
  for(const [n,w] of duracoes.entries()) {
    if(n%2===0) for(let j=0;j<w;j+=3) {
      const h = 3+(j*7%14);
      g.rect(x+j,54-h,2,2*h,i===0?c.quente:c.verde);
    }
    x+=w;
  }
  g.text(14,90,etapa==='guia' ? (i===0?'SEM PAUSA':'COM PAUSA') : (i===0?'DUAS DUAS':'DUAS XICARAS'));
}
function acesso(g,etapa,i) {
  const liberado=etapa==='caso'||i===0;
  g.oval(24,50,9,9,c.quente);g.rect(14,62,20,15,c.frio);
  g.line(37,54,65,54,2,c.frio);
  g.rect(68,24,81,59,c.papel);g.rect(72,30,73,46,c.fundo);
  if(liberado) g.poly([[96,39],[96,66],[120,52]],c.verde);
  else {g.oval(110,49,9,10,c.rosa);g.oval(110,49,6,7,c.fundo);g.rect(96,50,28,18,c.rosa);}
  g.text(13,90,etapa==='guia' ? (i===0?'CONVITE':'SEM CONTA') : (i===0?'ORGANIZADOR':'LINK REPASSADO'));
}
function numeros(g,etapa,i) {
  if(etapa==='guia') {
    const larguras=i===0?[35,18]:[35,120];
    for(const [n,w] of larguras.entries()) {
      const y=34+n*26;g.text(12,y,n===0?'A':'B');g.rect(26,y-2,w,11,n===0?c.frio:c.quente);
    }
    g.text(12,90,i===0?'NAVEGACAO':'BUSCA');
  } else {
    g.rect(12,25,144,60,c.tinta);
    if(i===0) {
      g.poly([[20,68],[43,42],[74,58],[45,72]],c.quente);
      g.poly([[53,67],[83,39],[116,61],[89,76]],c.papel);
      g.line(70,64,86,46,2,c.frio);
    } else {
      g.rect(51,31,68,46,c.papel);for(let j=0;j<4;j++)g.rect(55,37+j*10,59,1,c.tinta);
      for(let j=0;j<3;j++)g.rect(58+j*22,36,1,37,c.tinta);
    }
    g.text(14,90,i===0?'00:20':'00:24');
  }
}
function pastas(g,etapa,i) {
  const folhas=(etapa==='guia' ? i===0 : i===1) ? 2 : 1;
  for(let n=0;n<folhas;n++){
    const x=20+n*49,y=29+n*8;g.rect(x,y,61,48,n?c.frio:c.papel);
    for(let j=0;j<(n||folhas===2?3:1);j++)g.rect(x+6,y+10+j*8,34-j*4,2,c.tinta);
  }
  g.text(14,90,etapa==='guia'?(i===0?'LEGENDA':'ESCOLHA DA PROVA'):(i===0?'SO MP4':'PROJETO E MP4'));
}
const instrumentos={'tube-voz':som,'tube-publicacao':acesso,'tube-analytics':numeros,'tube-escala':pastas};
export function desenharVideo(d,{id,etapa,indice,experimento}={}) {
  if(!Object.hasOwn(instrumentos,id)||!experimento||!Number.isInteger(indice)||indice<0)return false;
  const g=prancheta(d);g.rect(2,3,174,121,c.tinta);g.rect(0,0,174,121,c.frame);g.rect(3,3,168,115,c.fundo);
  g.rect(10,10,23,2,c.frio);instrumentos[id](g,etapa,indice,experimento);
  return true;
}
