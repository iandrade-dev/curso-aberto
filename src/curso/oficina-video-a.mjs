// Pranchas do roteiro de Vídeo, encaixadas à esquerda do visor comum da bancada.
const c={fundo:0x233742, sombra:0x314751, metal:0x536575, papel:0xe7d5af, claro:0xffe7b3,
  pagina:0xf4e3c0, ocre:0xbd9275, laranja:0xe2a766, azul:0x7eacbd, verde:0x88b4a0,
  roxo:0x96809c, vermelho:0xac6868, noite:0x26303a, tinta:0x434954};

function caneta(d){
  const x=15,y=71,t={z:.91};
  return {
    r:(a,b,w,h,cor)=>d.rect(x+a,y+b,w,h,cor,t),
    o:(a,b,rx,ry,cor)=>d.ellipse(x+a,y+b,rx,ry,cor,t),
    p:(pts,cor)=>d.poly(pts.map(([a,b])=>[a+x,b+y]),cor,t),
    l:(a,b,u,v,e,cor)=>d.line(a+x,b+y,u+x,v+y,e,cor,t),
    t:(a,b,v,cor=c.claro,n=1)=>d.text(x+a,y+b,String(v),cor,n),
  };
}
function numeros(s){return (s.match(/\d+/g)||[]).map(Number);}
function prancha(g){
  g.r(2,4,173,125,c.sombra);g.r(0,1,173,123,c.ocre);g.r(4,4,165,116,c.fundo);
}
function folha(g,x,y,w,h){g.r(x+2,y+3,w,h,c.sombra);g.r(x,y,w,h,c.papel);g.r(x+2,y+2,w-5,2,c.pagina);}
function faixa(g,texto,cor=c.verde){g.r(13,101,147,15,cor);g.t(17,105,texto,c.noite);}
function gota(g,x,y,cor=c.azul){g.p([[x,y-9],[x+5,y-2],[x+5,y+4],[x+2,y+7],[x-2,y+7],[x-5,y+4],[x-5,y-1]],cor);}
function etiqueta(g,x,y,w,s,borrada=false){
 g.p([[x,y+7],[x+8,y],[x+w,y],[x+w,y+34],[x+8,y+34],[x,y+27]],c.papel);g.o(x+8,y+17,2,2,c.fundo);
 if(borrada){g.o(x+w/2+4,y+18,w/4,6,c.metal);g.o(x+w/2+10,y+19,w/6,10,c.metal);g.l(x+18,y+16,x+w-8,y+17,2,c.noite);}
 else g.t(x+15,y+13,s,c.noite);
}
function ficha(g,x,y){g.o(x,y+2,7,4,c.sombra);g.o(x,y,7,4,c.azul);g.r(x-3,y-1,6,1,c.claro);}
function vaso(g,x,y,quebra=false){
 g.o(x,y+35,25,5,c.noite);g.r(x-17,y,34,7,c.ocre);g.p([[x-15,y+7],[x+15,y+7],[x+10,y+31],[x-10,y+31]],c.laranja);
 if(quebra){g.l(x,y+8,x-3,y+15,2,c.noite);g.l(x-3,y+15,x+2,y+20,2,c.noite);g.l(x+2,y+20,x,y+29,2,c.noite);}
}
function planta(g,x,y){g.l(x,y,x,y-28,3,c.verde);g.p([[x,y-16],[x-14,y-29],[x-17,y-19],[x,y-12]],c.verde);
g.p([[x,y-20],[x+16,y-38],[x+20,y-26],[x,y-17]],c.verde);}
function nicho(g,{caso,i,e}){
 if(caso){
  const n=numeros(e.painel[i===0?0:1])[0];
  if(i===0){for(let j=0;j<n;j++){const x=34+j*45;g.o(x,38,8,9,c.papel);g.p([[x-13,63],[x-10,51],[x+9,51],[x+14,63]],c.verde);}
    etiqueta(g,34,68,102,'',true);faixa(g,n+' PESSOAS');}
  else{for(let j=0;j<n;j++){const x=22+11*j,y=23+5*j;folha(g,x,y,71,42);g.r(x+10,y+11,22,16,c.verde);g.o(x+13,y+30,5,5,c.tinta);g.o(x+38,y+30,7,7,c.tinta);}
   faixa(g,n+' REPOSTAGENS',c.ocre);}return;
 }
 if(i===2){
  g.p([[62,28],[94,19],[119,32],[86,43]],c.claro);
  g.p([[62,28],[86,43],[85,69],[62,55]],c.azul);g.p([[86,43],[119,32],[117,59],[85,69]],c.metal);
  g.o(89,79,40,7,c.azul);faixa(g,e.painel[1],c.azul);return;
 }
 if(i===0){g.p([[31,40],[58,28],[91,37],[62,51]],c.ocre);g.p([[31,40],[62,51],[62,80],[31,66]],c.laranja);g.p([[62,51],[91,37],[91,66],[62,80]],c.ocre);}
 else{vaso(g,54,48);planta(g,54,48);}
 etiqueta(g,76,50,74,i===0?'CAIXA':'MUDA');gota(g,107,36);faixa(g,e.painel[0]);
}
function auditoria(g,{caso,i,e}){
 if(caso){
  folha(g,29,16,113,78);
  // A mesma marca acompanha o original e o recorte; a segunda filmagem troca o papel.
  if(i<2)g.p([[135,16],[142,16],[142,36],[129,32]],c.fundo);
  const x=i===2?88:71;g.o(x,58,22,13,c.azul);g.o(x-4,54,8,4,c.papel);
  if(i===1){g.r(41,26,27,3,c.tinta);g.r(41,26,3,14,c.tinta);g.r(109,76,19,3,c.tinta);}
  faixa(g,e.painel[0],i===2?c.verde:c.papel);return;
 }
 const valores=numeros(e.painel[1]),escala=40;
 folha(g,12,13,145,83);g.t(20,19,'VISTAS EM MIL',c.noite);
 for(let j=0;j<valores.length;j++){const y=35+j*17;g.r(24,y,Math.round(valores[j]/escala*90),10,c.metal);g.t(120,y+1,valores[j],c.noite);}
 faixa(g,e.painel[0],i===2?c.ocre:c.azul);
}
function ponte(g,plana,comCarga=true){
 const a=31,b=136,y=49;
 g.r(a-9,y+8,16,37,c.ocre);g.r(b-6,y+8,16,37,c.ocre);
 g.r(a-13,y+4,23,8,c.laranja);g.r(b-10,y+4,23,8,c.laranja);
 if(plana){
  g.l(a,y+2,57,y+12,3,c.papel);g.l(57,y+12,83,comCarga?y+33:y+11,3,c.papel);g.l(83,comCarga?y+33:y+11,110,y+12,3,c.papel);g.l(110,y+12,b+2,y+2,3,c.papel);
 }else{
  for(let x=a;x<b;x+=10){g.p([[x,y+3],[x+5,y-6],[Math.min(x+10,b+2),y+3]],c.claro);g.l(x+5,y-6,Math.min(x+10,b+2),y+3,2,c.ocre);}
 }
 if(comCarga){const lugares=plana?[[60,88],[84,91],[107,88]]:[[64,38],[84,38],[104,38]];for(const [x,yy] of lugares)ficha(g,x,yy);}
}
function apuracao(g,{caso,i,e}){
 if(!caso){ponte(g,i===0);faixa(g,e.painel[1]);return;}
 for(const [j,p] of e.painel.entries()) {
  const q=numeros(p)[0],x=23+j*70;
  folha(g,x,62,56,26);g.t(x+23,73,j?'B':'A',c.noite);
  for(let n=0;n<q;n++)gota(g,x+13+(n%2)*19,26+Math.floor(n/2)*20);
 }
 faixa(g,'MESMO PAPEL',c.papel);
}
function embalagem(g,{caso,i,e}){
 if(caso){vaso(g,86,49,i===0);if(i===0)g.o(86,86,24,5,c.azul);else planta(g,86,49);faixa(g,e.painel[1]);return;}
 if(i<2){
  if(i===0){folha(g,15,27,58,47);g.p([[95,71],[105,37],[115,71],[125,37],[135,71],[144,37],[151,71]],c.papel);
    for(let n=0;n<3;n++)ficha(g,66+17*n,86);}
  else{ponte(g,false,false);for(let n=0;n<3;n++)ficha(g,55+n*18,25);}
 }else{for(let n=0;n<5;n++){g.l(24+n*29,83,24+n*29,52,3,c.verde);g.o(24+n*29,46,9,9,n%2?c.roxo:c.laranja);}}
 faixa(g,e.painel[1],i===2?c.roxo:c.papel);
}
function roteiro(g,{caso,i,e}){
 if(caso){
  etiqueta(g,12,39,65,'A');etiqueta(g,87,39,68,'B',true);
  if(i===1){g.r(85,19,74,72,c.fundo);g.p([[104,89],[92,59],[94,40],[102,43],[110,55],[111,30],[117,31],[122,56],[126,33],[132,36],[135,69],[145,81],[135,95]],c.ocre);}
  faixa(g,e.painel[1]);return;
 }
 if(i===0){g.p([[28,81],[42,28],[61,80],[79,28],[98,80],[116,28],[141,81]],c.papel);g.t(38,88,'DETALHE DA DOBRA',c.claro);}
 else{
  ponte(g,false,false);g.r(24,83,123,10,c.laranja);for(let n=0;n<15;n++)g.r(28+n*8,84,1,n%2?3:6,c.tinta);
 }
 faixa(g,e.painel[1]);
}
function montagem(g,{caso,i,e}){
 if(caso){
  etiqueta(g,30,35,111,'B',true);
  if(i===0){g.r(46,32,85,42,c.noite);g.t(55,48,'ETIQUETA B',c.claro);}
  else{g.r(14,15,86,15,c.noite);g.t(22,19,'ETIQUETA B',c.claro);}
 }else if(i===0){g.r(24,41,19,44,c.ocre);g.r(128,41,19,44,c.ocre);g.l(67,45,94,45,3,c.papel);g.l(96,40,102,45,3,c.papel);g.l(102,45,96,50,3,c.papel);}
 else ponte(g,true);
 faixa(g,e.painel[1]);
}
const desenhos={
 'tube-nicho':nicho,'tube-auditoria':auditoria,'tube-apuracao':apuracao,
 'tube-embalagem':embalagem,'tube-roteiro':roteiro,'tube-montagem':montagem,
};
export function desenharVideoA(d,{id,etapa,indice,experimento}={}) {
 if(!Object.hasOwn(desenhos,id)||!experimento||!Number.isInteger(indice)||indice<0)return false;
 const g=caneta(d);prancha(g);desenhos[id](g,{caso:etapa==='caso',i:indice,e:experimento});return true;
}
