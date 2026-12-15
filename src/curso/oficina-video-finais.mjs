// Pranchas de revisão editorial, no espaço de inspeção à esquerda da bancada.
const cor = {
  fundo:0x293b47, grafite:0x40505a, metal:0x627784, papel:0xf2dfb8, vinco:0xc7ad89,
  ouro:0xe7b677, azul:0x8ab4c4, verde:0x92bda0, vinho:0xb87a79, roxo:0xaa96b3,
};
function prancheta(d) {
  const x=14,y=69,z={z:.92};
  const g={
    r:(a,b,w,h,c)=>d.rect(x+a,y+b,w,h,c,z),
    l:(a,b,v,w,e,c)=>d.line(x+a,y+b,x+v,y+w,e,c,z),
    o:(a,b,rx,ry,c)=>d.ellipse(x+a,y+b,rx,ry,c,z),
    p:(pts,c)=>d.poly(pts.map(([a,b])=>[a+x,b+y]),c,z),
    t:(a,b,s,c=cor.papel)=>d.text(x+a,y+b,String(s),c,1),
  };
  g.r(3,6,171,124,cor.grafite);g.r(0,2,171,124,cor.vinco);g.r(4,6,163,116,cor.fundo);
  return g;
}
function rodape(g,texto,destaque=cor.azul) {
  g.r(10,104,150,13,cor.grafite);g.r(10,104,4,13,destaque);g.t(19,108,texto);
}
function folha(g,x,y,w,h,c=cor.papel) {
  g.p([[x,y],[x+w-9,y],[x+w,y+9],[x+w,y+h],[x,y+h]],c);
  g.p([[x+w-9,y],[x+w-9,y+9],[x+w,y+9]],cor.vinco);
}
function ficha(g,x,y) {
  g.o(x,y+1,5,3,cor.grafite);g.o(x,y,5,3,cor.azul);g.r(x-2,y-1,4,1,cor.papel);
}
function ponte(g,x,y,sanfona) {
  g.r(x,y+1,8,23,cor.vinco);g.r(x+45,y+1,8,23,cor.vinco);
  if(sanfona) {
    for(let n=0;n<6;n++) {
      g.p([[x+n*8,y+1],[x+n*8+4,y-5],[x+n*8+8,y+1]],cor.papel);
      g.l(x+n*8+4,y-5,x+n*8+8,y+1,1,cor.vinco);
    }
    for(const a of [11,24,37]) ficha(g,x+a,y-8);
  } else {
    g.l(x+2,y,x+24,y+14,2,cor.papel);g.l(x+24,y+14,x+49,y,2,cor.papel);
    for(const [a,b] of [[17,7],[26,10],[35,6]])ficha(g,x+a,y+b);
  }
}
function escala(g,{etapa,experimento,indice}) {
  const [a,b]=experimento.painel;
  if(etapa==='caso') {
    const minutos=Number(a.match(/\d+/)[0]), duracao=90;
    g.r(14,20,73,65,cor.metal);g.r(18,24,65,56,cor.papel);
    g.r(23,32,54,18,cor.azul);g.t(24,38,'CAPA',cor.fundo);
    if(indice===0) {
      g.r(23,57,55,11,cor.vinco);g.r(64,57,14,11,cor.vinho);
      g.l(68,59,75,66,2,cor.fundo);g.l(75,59,68,66,2,cor.fundo);
    } else {
      g.r(23,57,52,9,cor.verde);g.r(27,59,43,3,cor.fundo);
    }
    g.t(95,28,'TEMPO SEU');g.r(95,43,57,12,cor.grafite);g.r(95,43,Math.round(57*minutos/duracao),12,cor.ouro);
    g.t(95,63,minutos+' MIN');rodape(g,b,indice===0?cor.vinho:cor.verde);
  } else {
    const tarefas=a.match(/\d+/g).map(Number), ganho=Number(b.match(/\d+/)[0]);
    const total=tarefas.reduce((s,n)=>s+n,ganho),cores=[cor.azul,cor.roxo,cor.ouro];
    g.t(16,19,'TEMPO DAS LEGENDAS');let x=16;
    for(const [j,n] of tarefas.entries()) {const w=Math.round(138*n/total);g.r(x,37,w-1,20,cores[j]);x+=w;}
    g.r(x,37,154-x,20,cor.verde);
    g.t(16,68,'GANHO');g.r(16,81,138,9,cor.grafite);g.r(16,81,Math.round(138*ganho/total),9,cor.verde);
    // O marcador é o mínimo combinado de 45 minutos sobre os 100 originais.
    g.r(16+Math.round(138*45/total),77,2,18,cor.papel);
    rodape(g,b,cor.verde);
  }
}
function notaMusical(g,x,y,c) {
  g.l(x,y,x,y-18,3,c);g.l(x,y-18,x+13,y-21,3,c);g.l(x+13,y-21,x+13,y-3,3,c);
  g.o(x-3,y,5,3,c);g.o(x+10,y-3,5,3,c);
}
function direitos(g,{etapa,indice,experimento}) {
  const [a,b]=experimento.painel;
  if(etapa==='guia') {
    if(indice<2) {
      const tinta=indice===0?cor.ouro:cor.verde;
      g.o(46,54,27,26,cor.metal);g.o(46,54,20,20,cor.grafite);g.o(46,54,7,7,tinta);
      folha(g,76,16,75,79);g.t(82,29,indice===0?'RECIBO':'TERMO',cor.fundo);
      g.r(82,45,53,3,cor.vinco);g.r(82,54,44,3,cor.vinco);
      if(indice===1){g.l(91,74,98,81,3,cor.fundo);g.l(98,81,117,65,3,cor.fundo);}
      else {g.r(88,67,37,12,cor.ouro);g.r(91,72,29,2,cor.fundo);}
    } else {
      g.r(20,17,130,76,cor.metal);g.r(24,21,122,68,cor.grafite);
      notaMusical(g,38,49,cor.ouro);g.t(61,38,'DOBRA');g.l(36,61,136,61,1,cor.metal);
      g.t(39,72,'PAPELARIA',cor.azul);
    }
  } else if(indice===0) {
    g.p([[18,32],[18,23],[61,23],[69,31],[145,31],[145,83],[18,83]],cor.ouro);
    folha(g,31,20,64,57);folha(g,78,28,62,52,cor.azul);
    g.r(25,53,124,38,cor.vinco);g.t(36,67,'PASTA DO PDF',cor.fundo);
  } else {
    g.t(17,18,'PEDIDOS');g.t(93,18,'USOS');
    for(let i=0;i<4;i++) {
      const x=18+(i%2)*24,y=33+Math.floor(i/2)*27;
      folha(g,x,y,19,22);g.r(x+4,y+9,10,2,cor.grafite);
    }
    for(let i=0;i<2;i++) {folha(g,94+i*26,35,21,39,cor.verde);g.r(99+i*26,48,12,2,cor.fundo);}
  }
  rodape(g,etapa==='guia' && indice===2?a:b,cor.verde);
}
function trilha(g,y,recorte=false) {
  g.r(15,y,141,14,cor.grafite);g.r(19,y+2,133,10,cor.azul);
  const perfil=[3,6,4,9,7,4,3,5,8,6,3,4,9,7,4,6,8,5,3,2];
  for(const [i,altura] of perfil.entries())g.r(21+i*6,y+7-Math.floor(altura/2),3,altura,cor.fundo);
  if(recorte) {
    g.r(64,y+2,45,10,cor.roxo);
    for(let j=0;j<7;j++)g.r(67+j*6,y+4,2,5+j%2,cor.fundo);
    g.r(63,y-3,2,20,cor.ouro);g.r(109,y-3,2,20,cor.ouro);
  }
}
function parecer(g,{etapa,indice,experimento}) {
  const [a,b]=experimento.painel;
  if(etapa==='guia') {
    g.r(17,15,136,70,cor.metal);g.r(21,19,128,62,cor.grafite);
    if(indice===0) {
      for(let x=26;x<145;x+=12)g.r(x,22,1,54,cor.metal);
      for(let y=24;y<76;y+=11)g.r(25,y,119,1,cor.metal);
    } else {g.r(27,24,5,5,cor.vinho);g.t(36,24,'REC');}
    ponte(g,59,49,true);
    if(indice===1)notaMusical(g,131,71,cor.ouro);
    trilha(g,85,indice===1);rodape(g,b);
  } else {
    if(indice<2) {
      g.r(18,16,136,52,cor.metal);g.r(22,20,128,44,cor.papel);
      g.o(56,43,8,7,cor.azul);g.o(70,43,8,7,cor.azul);g.o(56,43,4,3,cor.papel);g.o(70,43,4,3,cor.papel);
      g.l(60,42,94,29,2,cor.grafite);g.l(64,41,99,50,2,cor.grafite);
      trilha(g,75,indice===1);
    } else {
      folha(g,26,15,117,54);g.p([[36,48],[47,26],[59,48]],cor.ouro);g.t(45,35,'!',cor.fundo);
      g.t(64,37,'CONTENT ID',cor.fundo);trilha(g,78,true);
    }
    rodape(g,indice===2?a:b,indice===0?cor.verde:cor.ouro);
  }
}
function projeto(g,{etapa,indice,experimento}) {
  const [a,b]=experimento.painel;
  if(etapa==='guia') {
    if(indice<2) {
      for(const x of [13,88]) {g.r(x,25,69,57,cor.metal);g.r(x+3,28,63,51,cor.grafite);}
      ponte(g,19,47,false);
      if(indice===1)ponte(g,94,47,true);
      else {g.r(103,50,39,3,cor.metal);g.r(118,43,5,17,cor.metal);}
      g.t(18,88,'PLANA');g.t(93,88,'SANFONA');
    } else {
      folha(g,21,15,129,81);g.t(29,23,'RUBRICA',cor.fundo);
      for (const [j,n] of [2,2,1,2,2].entries()) {
        for(let i=0;i<2;i++)g.r(31+j*22,70-i*16,13,11,i<n?cor.verde:cor.vinco);
      }
    }
    rodape(g,b,indice===0?cor.ouro:cor.verde);
  } else {
    const segundos=indice===0?1:4;
    g.r(19,19,131,58,cor.metal);g.r(23,23,123,50,cor.papel);
    g.r(35,37,95,19,cor.ouro);
    for(let i=0;i<17;i++)g.r(39+i*5,37,1,i%4===0?10:5,cor.fundo);
    g.t(39,61,'100%',cor.fundo);
    g.t(17,85,'TELA');g.r(46,83,72,11,cor.grafite);g.r(46,83,18*segundos,11,cor.verde);
    if(indice===2){g.o(136,82,5,6,cor.roxo);g.l(136,87,136,94,2,cor.roxo);g.r(131,94,11,2,cor.roxo);}
    rodape(g,b,indice===2?cor.roxo:cor.azul);
  }
}
const pranchas = {
  'tube-escala-conta':escala, 'tube-direitos':direitos, 'tube-publicar-ou-nao':parecer, 'tube-projeto':projeto,
};
export function desenharVideoFinais(d,estado={}) {
  const f=pranchas[estado.id];
  if(!f || !estado.experimento || !Number.isInteger(estado.indice) || estado.indice<0)return false;
  f(prancheta(d),estado);return true;
}
