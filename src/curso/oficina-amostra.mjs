// Objetos do ensaio. Coordenadas locais numa área de 176 × 132 px à esquerda do visor.
const pigmento = {
  noite: 0x21343e, sombra: 0x324750, tinta: 0x405663, claro: 0xffe5af, papel: 0xe1d2b5,
  folha: 0xf2e2bc, borda: 0xb99d79, carvao: 0x253742, ouro: 0xf1ba71, cobre: 0xbf8364,
  azul: 0x72a9bf, noiteAzul: 0x405b78, agua: 0x83b7a3, violeta: 0xa28da8, vinho: 0x8d5961,
};
const c = pigmento;

function pincel(d) {
  const X = 14, Y = 70, tinta = { z: .92 };
  return {
    r: (x,y,w,h,cor) => d.rect(X+x,Y+y,w,h,cor,tinta),
    l: (x,y,u,v,e,cor) => d.line(X+x,Y+y,X+u,Y+v,e,cor,tinta),
    o: (x,y,rx,ry,cor) => d.ellipse(X+x,Y+y,rx,ry,cor,tinta),
    p: (pontos,cor) => d.poly(pontos.map(([x,y])=>[X+x,Y+y]),cor,tinta),
    t: (x,y,s,cor=c.claro,tamanho=1) => d.text(X+x,Y+y,String(s),cor,tamanho),
  };
}

function numero(texto) {
  return (texto.match(/\d+(?:[,.]\d+)?/g) || []).map(n => Number(n.replace(',','.')));
}
function decimal(n) { return String(n).replace('.',','); }
function moldura(g, fundo=c.noite) {
  g.r(1,5,172,125,c.sombra); g.r(0,1,172,123,c.borda); g.r(3,4,166,116,fundo);
  g.r(3,119,166,3,c.cobre);
}
function papel(g,x,y,w,h) {
  g.r(x+3,y+3,w,h,c.sombra); g.r(x,y,w,h,c.papel);
  g.r(x+2,y+2,w-4,2,c.folha); g.r(x+w-3,y+4,2,h-6,c.borda);
}
function aba(g,x,y,rotulo,cor=c.ouro) {
  g.r(x,y,rotulo.length*6+8,12,cor); g.t(x+4,y+2,rotulo,c.carvao);
}
function teclado(g,x,y) {
  g.p([[x+10,y],[x+87,y],[x+97,y+10],[x,y+10]],c.borda);
  for(let i=0;i<3;i++) g.r(x+12-i*2,y+2+i*2,68+i*4,1,c.sombra);
}
function tela(g,x,y,w,h,portatil=false) {
  g.r(x+3,y+4,w,h,c.sombra); g.r(x,y,w,h,c.tinta); g.r(x+4,y+4,w-8,h-8,c.noite);
  if(portatil) teclado(g,x-1,y+h);
}
function documento(g,rotulo,valor,cor=c.agua) {
  papel(g,20,14,126,92); g.r(28,24,5,65,cor);
  g.t(40,26,rotulo,c.sombra); g.r(40,40,85,2,c.borda);
  g.t(40,49,valor,c.carvao);
  g.r(40,70,65,2,c.borda); g.r(40,77,47,2,c.borda);
}
function calendario(g,x,y,dia,hora) {
  papel(g,x,y,81,66); g.r(x,y,81,13,c.vinho);
  g.r(x+13,y-4,4,8,c.carvao); g.r(x+62,y-4,4,8,c.carvao);
  g.t(x+9,y+21,dia,c.carvao,2); g.t(x+9,y+42,hora,c.noiteAzul,2);
}
function tranca(g,x,y) {
  g.o(x+9,y+7,8,8,c.borda);g.o(x+9,y+8,4,5,c.noite);g.r(x,y+9,19,15,c.ouro);g.r(x+8,y+14,3,7,c.carvao);
}
function seta(g,x,y) { g.l(x,y,x+16,y,3,c.ouro);g.p([[x+16,y-6],[x+23,y],[x+16,y+6]],c.ouro); }

function ambiente(g,{caso,indice:i,experimento:e}) {
  moldura(g);
  if(!caso && i===0) {
    g.p([[16,38],[19,25],[58,25],[67,34],[123,34],[124,91],[16,91]],c.cobre);
    papel(g,29,43,116,53); g.t(39,51,'ESCALA.HTML',c.sombra);g.t(39,72,e.painel[1],c.carvao);return;
  }
  const tablet=i===2;
  const x=tablet?43:28, y=tablet?13:20,w=tablet?84:113,h=tablet?94:76;
  tela(g,x,y,w,h,!tablet);
  g.r(x+8,y+8,w-16,9,c.noiteAzul);g.r(x+12,y+11,23,2,c.azul);
  if(caso && i===1) {tranca(g,x+48,y+22);g.t(x+12,y+51,'ENTRE NA CONTA');return;}
  const versao=e.painel[0].match(/v\d+/i)?.[0] || '';
  g.t(x+9,y+23,versao,c.ouro,2);
  if(caso && i===2) {
    const quantidade=numero(e.painel[1])[0];
    for(let n=0;n<quantidade;n++)g.r(x+9+n%4*15,y+48+Math.floor(n/4)*10,11,6,c.agua);
  } else {
    g.r(x+8,y+45,w-16,14,c.noiteAzul);
    g.t(x+11,y+49,caso?'RESERVAS':e.painel[1],c.claro);
  }
  if(tablet)g.r(x+w/2-6,y+h-7,12,2,c.borda);
}

function memoria(g,{caso,indice:i,experimento:e}) {
  moldura(g,c.tinta);
  if(!caso) {
    if(i===0) { documento(g,'GUIA DE ONTEM','TESTAR TECLADO');aba(g,54,81,'TER 14H'); }
    if(i===1) { calendario(g,44,28,'QUA','09H');aba(g,48,101,'ESCALAS.JSON',c.agua); }
    if(i===2) { papel(g,28,24,112,73);g.p([[113,24],[139,24],[139,46]],c.ouro);g.t(38,35,'PENDENTE',c.carvao);g.r(39,58,13,13,c.tinta);g.r(42,61,7,7,c.papel);g.t(59,62,'TABLET',c.carvao); }
    return;
  }
  if(i===0){documento(g,'GUIA A','SALA 1',c.cobre);return;}
  if(i===1){documento(g,'GUIA B','SALAS.JSON',c.agua);seta(g,53,72);return;}
  papel(g,16,17,140,91);
  const sala=numero(e.painel[1])[0];
  for(let n=1;n<=3;n++) {
    const x=26+(n-1)*41;
    g.r(x,35,36,42,c.borda);g.r(x+2,37,32,38,n===sala?c.agua:c.folha);g.t(x+11,48,n,c.carvao,2);
    g.r(x+13,73,9,4,c.folha);
  }
  g.t(32,87,'MAPA DAS SALAS',c.sombra);
}

function instrumentos(g,{caso,indice:i}) {
  moldura(g);
  if(i===0) {
    documento(g,'PROCEDIMENTO',caso?'PAPEL A5':'USAR TECLADO',c.azul);
    g.t(40,81,caso?'CONFERIR TOTAL':'TAB  ENTER',c.carvao);return;
  }
  if(caso && i===1) {
    g.p([[19,43],[18,31],[56,31],[63,39],[139,39],[149,92],[24,92]],c.ouro);
    papel(g,48,48,76,41);g.t(57,65,'RECIBO.PDF',c.carvao);return;
  }
  if(caso) {
    papel(g,43,9,77,103);g.t(52,18,'RECIBO',c.carvao);
    for(let j=0;j<3;j++)g.r(53,41+j*9,48-j*6,2,c.borda);
    g.r(48,74,66,2,c.sombra);g.t(53,82,'R$ 18',c.carvao,2);return;
  }
  if(i===1) {
    tela(g,20,18,128,82);g.r(29,30,108,12,c.sombra);
    g.r(29,45,108,25,c.ouro);g.r(32,48,102,19,c.noite);g.t(39,54,'MEUS TURNOS',c.claro);
    aba(g,60,88,'TAB',c.azul);
  } else calendario(g,43,27,'TER','14H');
}

function metricas(g,{caso,indice:i,experimento:e}) {
  moldura(g); papel(g,8,12,151,97);
  const valores=numero(e.painel[1]);
  const nome=caso||i<2?'LCP':'TTFB';
  g.t(16,19,nome+' EM SEGUNDOS',c.sombra);
  const y=94, x=31, largura=109, limite=4;
  for(let n=0;n<=limite;n++) {
    const xx=x+Math.round(n*largura/limite);g.r(xx,34,1,59,c.borda);g.t(xx-2,98,n,c.tinta);
  }
  valores.forEach((v,j)=>{
    const h=valores.length===1?21:10, yy=valores.length===1?54:38+j*17;
    g.r(x,yy,Math.max(1,Math.round(v*largura/limite)),h,j===1?c.cobre:c.noiteAzul);
    if(!caso && i===2)g.t(18,yy+1,j===0?'A':'B',c.tinta);
  });
  g.r(x,y,largura,2,c.tinta);
  if(caso)aba(g,22,111,i===1?'WI-FI  CACHE':'4G  VAZIO',i===1?c.ouro:c.agua);
}

function celebracao(g,{caso,experimento:e}) {
  moldura(g);
  if(caso) {
    papel(g,17,31,137,67);g.t(24,39,'BILHETE',c.carvao);g.r(24,54,123,1,c.borda);
    for(const [i,w] of [3,2,5,2,3,6,2,5,3,2,4,5].entries())g.r(33+i*8,61,w,25,c.carvao);
    const coberto=e.painel[1]==='Código coberto';
    const x=coberto?90:140,y=coberto?72:29;
    g.o(x,y,21,14,c.cobre);g.o(x,y,17,10,c.vinho);g.l(x-6,y,x-1,y+5,3,c.claro);g.l(x-1,y+5,x+8,y-5,3,c.claro);
    return;
  }
  const n=numero(e.painel[0])[0], atraso=numero(e.painel[1])[0];
  g.l(14,28,157,28,2,c.borda);
  for(let j=0;j<n;j++) {
    const x=15+j*(137/Math.max(n-1,1));const y=28+Math.round(9*Math.sin(Math.PI*j/Math.max(n-1,1)));
    if(j)g.l(15+(j-1)*137/(n-1),28+Math.round(9*Math.sin(Math.PI*(j-1)/(n-1))),x,y,2,c.borda);
    g.p([[x-4,y+1],[x+5,y+1],[x+2,y+15]], [c.ouro,c.azul,c.violeta,c.agua][j%4]);
  }
  // As duas marcas de tempo têm a mesma escala; a etiqueta traz o instante observado.
  const x=24+Math.round(atraso*130);g.l(24,81,141,81,2,c.tinta);g.r(23,76,2,12,c.papel);
  g.r(x-2,72,5,19,c.ouro);g.t(22,100,'TOQUE',c.papel);g.t(95,100,decimal(atraso)+' S',c.ouro);
}

function entrega(g,{caso,indice:i,experimento:e}) {
  moldura(g,c.tinta);
  if(!caso && i===0) {
    papel(g,26,19,117,83);g.r(32,25,105,55,c.noiteAzul);g.o(51,40,7,7,c.ouro);
    g.p([[32,73],[64,51],[80,65],[105,42],[137,72],[137,80],[32,80]],c.azul);g.t(43,88,'FOTO DA ESCALA',c.carvao);
    return;
  }
  if(!caso && i===2){calendario(g,44,25,'TER','14H');aba(g,54,99,'V12',c.agua);return;}
  if(i===0 || !caso) {
    documento(g,caso?'NOTA DE REVISAO':'ENTREGA V12',caso?'VER ENTRADA':'MEUS TURNOS');
    aba(g,51,79,caso?'PORTAO 3':'VOLTAR: V11');return;
  }
  tela(g,32,19,106,87);const portao=numero(e.painel[1])[0];
  g.r(50,42,68,48,c.borda);g.r(55,47,58,43,c.noiteAzul);g.t(75,53,portao,c.claro,3);
  g.r(50,89,68,3,c.claro);aba(g,37,100,e.painel[0].replace('Prévia','PREVIA'),c.agua);
}

function folhaDaGota(g,{azul=false,trianguloADireita=false,etiqueta='',detalhe=false}) {
  g.r(8,12,155,96,azul?c.noiteAzul:0x896f61);
  g.p([[17,86],[41,28],[133,23],[155,80],[116,94]],azul?0x9aaabc:c.folha);
  g.l(18,86,115,94,2,azul?0x708da0:c.borda);
  const tx=trianguloADireita?123:51;
  g.p([[tx,54],[tx+11,71],[tx-11,71]],azul?0x577283:c.cobre);
  const raio=detalhe?23:16;
  g.o(90,72,raio+6,7,azul?0x758b9d:c.borda);
  g.o(84,56,raio,raio,azul?0x34455c:0xbba474);
  g.o(82,52,raio-3,raio-4,azul?0x4e6782:0xffe5a5);g.o(78,48,4,3,azul?0x7395ab:0xffefc5);
  if(etiqueta) {
    const centro=etiqueta==='centro';
    const x=centro?58:103,y=centro?36:17;
    g.r(x,y,centro?62:52,centro?45:14,c.noite);g.t(x+8,y+(centro?18:3),'LUZ',c.claro);
  }
}
function pauta(g,{caso,indice:i,experimento:e}) {
  moldura(g);
  if(!caso) {
    const azul=e.painel[0]==='LUZ AZUL';
    folhaDaGota(g,{azul});
    aba(g,40,104,azul?'LUZ AZUL':'LUZ BRANCA',azul?c.azul:c.papel);return;
  }
  papel(g,18,14,133,92);
  const ponta=e.painel[1].includes('inteira');
  const contorno=ponta?[[44,77],[46,58],[55,43],[79,32],[117,24],[108,52],[93,73],[69,83],[50,81]]:
    [[44,77],[46,58],[55,43],[79,32],[96,28],[92,37],[101,35],[99,43],[106,40],[101,59],[93,73],[69,83],[50,81]];
  g.p(contorno,c.noiteAzul);g.l(38,88,99,42,3,c.azul);
  for(let j=0;j<3;j++) {g.l(56+j*13,73-j*10,54+j*15,54-j*8,2,c.azul);g.l(55+j*13,75-j*10,73+j*12,73-j*8,2,c.azul);}
  aba(g,34,105,e.painel[0],i===0?c.agua:c.violeta);
}
function direcao(g,{caso,indice:i,experimento:e}) {
  moldura(g);
  if(!caso) {
    folhaDaGota(g,{trianguloADireita:e.painel[1].includes('direita'),detalhe:true});
    // Miniatura do quadro aberto, fixa como referência espacial.
    g.r(8,81,41,27,c.noite);g.r(11,84,35,20,c.papel);g.p([[20,88],[24,98],[15,98]],c.cobre);g.o(34,94,6,6,c.ouro);
    g.t(58,110,'CORTE PARA DETALHE',c.papel);return;
  }
  const janela=e.painel[1].includes('janela');
  g.r(8,12,155,93,0x997e70);g.r(13,17,40,51,c.sombra);g.r(16,20,34,45,c.azul);
  g.r(31,20,3,45,c.noiteAzul);g.r(16,40,34,3,c.noiteAzul);
  g.p([[8,84],[162,76],[162,106],[8,106]],0x796155);
  const x=janela?58:114, cor=i===0?c.azul:c.ouro;
  g.o(x,60,15,16,cor);g.o(x,60,9,10,0x94796b);
  g.p([[61,43],[111,43],[107,82],[100,87],[73,87],[67,81]],cor);
  g.o(86,43,25,6,c.papel);g.o(86,43,20,3,c.cobre);
  // A mão direita chega pelo lado da alça em cada tomada.
  const lado=janela?1:-1, pulso=janela?30:140;
  g.l(pulso,82,pulso+lado*19,68,9,c.cobre);g.l(pulso+lado*17,67,pulso+lado*29,58,5,c.cobre);
  g.t(38,109,'JANELA A ESQUERDA',c.papel);
}

function faixaDeVoz(g,{mistura=false,cortada=false,hora=false}) {
  g.r(12,17,148,85,c.noiteAzul);
  const picos=[5,9,4,14,18,9,15,6,11,19,14,6,8,10,4,12,16,8,10,4];
  const limite=cortada?12:picos.length;
  for(let i=0;i<limite;i++) g.r(19+i*6,46-picos[i],4,2*picos[i],c.agua);
  if(mistura) for(let i=0;i<4;i++) {const h=[12,24,25,13][i];g.r(84+i*7,45-h,6,h*2,c.ouro);}
  if(cortada){g.r(92,22,2,51,c.cobre);g.t(101,40,'CORTE',c.claro);}
  g.r(16,76,140,19,c.noite);
  const palavra=hora?(cortada?'COMECA AS...':'...DEZ HORAS'):(mistura?'... ...':'PONTA');
  g.t(22,82,palavra,c.claro);
}
function edicao(g,{caso,indice:i,experimento:e}) {
  moldura(g);if(caso){faixaDeVoz(g,{mistura:i===1});aba(g,25,106,i===0?'VOZ':'VOZ + TRILHA');return;}
  const etiqueta=['','centro','margem'][i];folhaDaGota(g,{etiqueta});
  aba(g,20,105,e.painel[0].split(' · ')[1] || 'PLANO',c.agua);
}
function exportacao(g,{caso,indice:i,experimento:e}) {
  moldura(g);
  if(caso) {faixaDeVoz(g,{hora:true,cortada:e.painel[1].includes('começa')});aba(g,30,105,i===0?'COPIA VERDE':'COPIA LILAS',i===0?c.agua:c.violeta);return;}
  folhaDaGota(g,{etiqueta:e.painel[1].includes('coberta')?'centro':'margem'});
  aba(g,25,105,e.painel[0],c.agua);
}

function barraDeCem(g,y,nome,parte,base,cor) {
  const largura=107,x=43;
  g.t(12,y+5,nome,c.claro);
  g.r(x,y,largura,17,c.tinta);
  g.r(x,y,Math.round(largura*parte/base),17,cor);
  for(let j=1;j<10;j++)g.r(x+Math.round(j*largura/10),y+12,1,5,c.noite);
  g.t(44,y+21,decimal(Math.round(parte/base*100))+' DE 100',cor);
}
function audiencia(g,{caso,indice:i,experimento:e}) {
  moldura(g);
  if(!caso && i===2) {
    g.t(17,16,'MESMA BASE',c.papel);
    const [a,b]=e.painel.map(x=>numero(x));
    barraDeCem(g,37,'BCA',a[0],a[1],c.papel);barraDeCem(g,78,'AZUL',b[0],b[1],c.azul);return;
  }
  const numeros=numero(e.painel[0]),base=caso?numeros[1]:numeros[0];
  const quantos=caso?numeros[0]:numero(e.painel[1])[0];
  const canal=caso?(i===0?'TURMA':'MURAL'):(i===0?'BRANCA':'AZUL');
  g.t(15,15,canal,c.claro,2);
  g.t(16,43,quantos+' DE '+base+' INICIOS',c.papel);
  barraDeCem(g,65,'',quantos,base,i===0?c.papel:c.azul);
}
function piloto(g,{caso,indice:i,experimento:e}) {
  moldura(g); const aberturaAzul=!caso && i!==0;
  if(caso) {
    papel(g,11,17,146,77);g.r(16,24,136,25,c.noiteAzul);g.t(22,33,'ENTRE NA OFICINA',c.claro);
    const horario=numero(e.painel[1])[0];
    g.o(48,68,14,14,c.sombra);g.o(48,68,11,11,c.papel);
    g.l(48,68,48,59,2,c.carvao);
    const angulo=(horario%12)*Math.PI/6;
    g.l(48,68,48+Math.sin(angulo)*8,68-Math.cos(angulo)*8,2,c.carvao);
    g.t(75,62,horario+'H',c.carvao,2);aba(g,31,101,e.painel[0].split(' · ')[0],c.agua);return;
  }
  const x=16,y=24,w=139,h=37,divisao=Math.round(w*3/24);
  g.r(x,y,w,h,c.sombra);g.r(x+2,y+2,divisao-2,h-4,aberturaAzul?c.azul:c.papel);
  g.r(x+divisao,y+2,w-divisao-2,h-4,c.agua);
  g.t(x,13,'0',c.papel);g.t(x+divisao+1,13,'3',c.papel);g.t(x+w-20,13,'24 S',c.papel);
  g.t(18,72,'VOZ',c.papel);g.r(50,73,99,5,c.agua);
  if(e.painel[1].includes('12')) {
    g.t(18,90,'SOM',c.papel);g.r(x+Math.round(w*12/24),86,5,12,c.ouro);g.t(94,88,'12 S',c.ouro);
  } else g.t(18,90,'SO A VOZ',c.agua);
}
const desenhos = {
  'ia-ambiente':ambiente, 'ia-memoria':memoria, 'ia-instrumentos':instrumentos,
  'ia-metricas':metricas, 'ia-guardrails':celebracao, 'ia-entrega':entrega,
  'imperio-da-referencia-a-pauta':pauta, 'imperio-direcao-de-cena':direcao,
  'imperio-edicao-em-camadas':edicao, 'imperio-pronto-para-publicar':exportacao,
  'imperio-audiencia-sem-planilha-fantasia':audiencia, 'imperio-piloto-uma-prova':piloto,
};
export function temAmostra(id) { return Object.hasOwn(desenhos,id); }

export function desenharAmostra(d,{id,etapa,indice,experimento}={}) {
  if(!temAmostra(id) || !experimento || !Number.isInteger(indice) || indice<0) return false;
  desenhos[id](pincel(d),{caso:etapa==='caso',indice,experimento});
  return true;
}
