// Amostras em escala lógica 176 × 132, na área de inspeção à esquerda do visor.
const cor = {
  fundo:0x273a47, aco:0x4d626b, borda:0xc8a582, papel:0xf3dfb6, dobra:0xcbb38b,
  sombra:0x344856, tinta:0x243542, ouro:0xeab875, verde:0x8bbba7, azul:0x88b2c9,
  vermelho:0xbc8582, malva:0xa89eb8, vidro:0x1d3640,
};

function desenhista(d) {
  const x0 = 13, y0 = 69, estilo = {z:.92};
  return {
    r(x,y,w,h,c) { d.rect(x0+x,y0+y,w,h,c,estilo); },
    l(x,y,a,b,w,c) { d.line(x0+x,y0+y,x0+a,y0+b,w,c,estilo); },
    o(x,y,rx,ry,c) { d.ellipse(x0+x,y0+y,rx,ry,c,estilo); },
    p(pontos,c) { d.poly(pontos.map(([x,y])=>[x0+x,y0+y]),c,estilo); },
    t(x,y,texto,c=cor.papel,escala=1) { d.text(x0+x,y0+y,texto,c,escala); },
  };
}

function base(g) {
  g.r(3,7,172,123,cor.sombra); g.r(0,2,172,123,cor.borda);
  g.r(3,5,166,117,cor.fundo); g.r(5,119,162,3,cor.aco);
}
function folha(g,x,y,w,h,papel=cor.papel) {
  g.r(x+2,y+3,w,h,cor.sombra);
  g.p([[x,y],[x+w-10,y],[x+w,y+10],[x+w,y+h],[x,y+h]],papel);
  g.p([[x+w-10,y],[x+w-10,y+10],[x+w,y+10]],cor.dobra);
}
function barraDeJanela(g,x,y,w,h) {
  g.r(x+2,y+3,w,h,cor.sombra); g.r(x,y,w,h,cor.aco);
  g.r(x+3,y+3,w-6,h-6,cor.vidro); g.r(x+3,y+3,w-6,10,cor.azul);
  g.r(x+7,y+6,3,3,cor.tinta);g.r(x+13,y+6,3,3,cor.tinta);
}
function terminal(g,x,y,w,h) {
  g.r(x+2,y+3,w,h,cor.sombra);g.r(x,y,w,h,cor.aco);g.r(x+4,y+4,w-8,h-8,cor.vidro);
  g.t(x+7,y+9,'>',cor.verde);
}
function pasta(g,x,y,w,h,c=cor.ouro) {
  g.p([[x,y+7],[x,y],[x+w*.36,y],[x+w*.44,y+7],[x+w,y+7],[x+w,y+h],[x,y+h]],c);
  g.r(x+2,y+11,w-4,3,cor.dobra);
}
function seta(g,x,y,w,c=cor.ouro) {
  g.r(x,y-1,w-5,3,c);g.p([[x+w-8,y-5],[x+w,y],[x+w-8,y+6]],c);
}
function barraBaixa(g,s,c=cor.azul) {
  g.r(8,102,155,14,cor.sombra);g.r(8,102,3,14,c);g.t(16,106,s);
}
function luminaria(g,x,y,c) {
  g.r(x-2,y-2,8,8,cor.sombra);g.r(x,y,4,4,c);
}
function cartaoPerfil(g) {
  g.o(39,41,13,13,cor.ouro);g.p([[19,72],[20,63],[27,55],[49,55],[57,63],[59,72]],cor.azul);
  for(const y of [29,45,61]) {g.r(69,y,74,10,cor.aco);g.r(74,y+3,4,4,cor.papel);g.r(83,y+4,39,2,cor.papel);}
}
function arvore(g,rotulo) {
  pasta(g,13,18,34,26);g.t(53,28,rotulo);
  g.l(26,44,26,82,2,cor.azul);
  for(const [j,y] of [52,76].entries()) {
    g.l(26,y+4,45,y+4,2,cor.azul);folha(g,47,y-1,16,13);
    g.r(70,y+3,37+18*j,3,cor.dobra);
  }
}
function pagina(g,titulo,local) {
  barraDeJanela(g,14,16,141,78);g.r(20,33,128,53,cor.papel);
  g.t(26,41,titulo,cor.tinta);g.r(26,54,109,2,cor.dobra);
  if(local)g.t(26,65,local,cor.tinta);
  else {g.r(27,64,70,3,cor.azul);g.r(27,72,44,2,cor.aco);}
}
function repositorio(g,{indice,etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel, caso=etapa==='caso';
  if(!caso && indice===0){cartaoPerfil(g);g.t(19,84,rotulo,cor.azul);}
  else if(indice===(caso?0:1))arvore(g,rotulo);
  else pagina(g,rotulo,caso?resultado:'');
  barraBaixa(g,resultado);
}
function tranca(g,x,y) {
  g.o(x+11,y+9,10,10,cor.dobra);g.o(x+11,y+10,6,7,cor.vidro);
  g.r(x-1,y+11,24,19,cor.ouro);g.r(x+9,y+17,4,8,cor.tinta);
}
function computador(g) {
  barraDeJanela(g,18,19,132,70);
  g.p([[18,90],[150,90],[163,98],[9,98]],cor.aco);
}
function telefone(g) {
  g.r(42,11,80,85,cor.aco);g.r(47,15,70,72,cor.vidro);g.r(73,91,18,2,cor.dobra);
}
function ambiente(g,{indice,etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel;
  if(etapa==='caso') {
    if(indice===0) {
      barraDeJanela(g,18,20,137,72);tranca(g,37,43);g.t(73,54,'ENTRADA',cor.papel);
    } else {pagina(g,resultado);g.r(116,62,3,12,cor.ouro);g.r(99,73,42,3,cor.dobra);}
    barraBaixa(g,resultado);return;
  }
  if(indice===0) {
    computador(g);g.t(32,38,rotulo,cor.azul);g.t(31,61,resultado,cor.papel);
    // Requisição e resposta partem do próprio computador.
    g.l(100,49,128,49,2,cor.verde);g.l(128,49,128,69,2,cor.verde);g.l(128,69,116,69,2,cor.verde);
    g.p([[116,64],[109,69],[116,74]],cor.verde);
  } else {
    telefone(g);g.t(56,25,rotulo,cor.azul);g.l(58,46,100,46,2,cor.dobra);
    g.l(100,46,100,66,2,cor.dobra);g.l(100,66,85,66,2,cor.dobra);
    g.l(65,59,74,68,3,cor.vermelho);g.l(74,59,65,68,3,cor.vermelho);
  }
  barraBaixa(g,resultado);
}
function versoes(g,{indice,etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel;
  if(indice===0) {
    pasta(g,12,16,107,52,etapa==='caso'?cor.azul:cor.ouro);
    folha(g,28,27,123,66);g.t(37,36,etapa==='caso'?'LOCKFILE':'.nvmrc',cor.tinta);
    g.r(36,49,99,2,cor.dobra);g.t(37,59,resultado,cor.tinta);
  } else {
    terminal(g,13,17,145,78);g.t(35,29,rotulo,cor.verde);
    g.r(25,50,123,25,cor.sombra);g.t(35,60,resultado,cor.papel);luminaria(g,24,85,cor.verde);
  }
  barraBaixa(g,rotulo);
}
function localDoCartaz(g,x,y,patio) {
  if(patio) {
    g.r(x+11,y+12,3,14,cor.dobra);g.o(x+12,y+8,10,9,cor.verde);
    g.r(x+26,y+13,14,2,cor.dobra);g.r(x+25,y+20,17,3,cor.dobra);
    g.r(x+27,y+23,2,5,cor.aco);g.r(x+38,y+23,2,5,cor.aco);
  } else {
    g.p([[x,y],[x+41,y],[x+35,y+7],[x+8,y+7]],cor.vermelho);
    g.p([[x,y],[x+9,y],[x+6,y+22],[x,y+27]],cor.vermelho);
    g.p([[x+33,y],[x+42,y],[x+42,y+27],[x+36,y+22]],cor.vermelho);
    g.r(x+5,y+24,33,3,cor.dobra);
  }
}
function requisicao(g,{etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel;
  const codigo=(rotulo+' '+resultado).match(/\b(?:200|404)\b/)?.[0];
  barraDeJanela(g,8,25,56,60);
  if(etapa==='caso') localDoCartaz(g,15,46,resultado.includes('pátio'));
  else {
    g.r(17,47,36,19,codigo==='200'?cor.verde:cor.aco);
    if(codigo==='200')g.t(24,53,resultado.match(/\d+h/)?.[0] || '',cor.tinta);
    else if(codigo)g.t(23,53,codigo,cor.papel);
  }
  g.r(113,20,46,67,cor.sombra);
  for(let i=0;i<3;i++){g.r(116,24+i*19,39,15,cor.aco);luminaria(g,145,29+i*19,codigo?cor.verde:cor.vermelho);}
  seta(g,69,43,35,cor.dobra);
  if(codigo) {
    const c=codigo==='200'?cor.verde:cor.ouro;
    g.l(105,65,75,65,3,c);g.p([[75,59],[67,65],[75,70]],c);g.t(74,76,codigo);
  } else {
    g.l(76,62,85,71,3,cor.vermelho);g.l(85,62,76,71,3,cor.vermelho);
  }
  barraBaixa(g,rotulo);
}
function historico(g,{indice,etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel;
  const contato=etapa==='caso';
  g.l(25,34,25,78,3,cor.aco);
  for(const [j,y] of [38,73].entries()){
    g.o(25,y,7,7,indice===j?cor.ouro:cor.aco);
    if(indice===j)g.l(32,y,46,y,2,cor.ouro);
  }
  folha(g,47,17,112,77);g.t(54,26,rotulo,cor.tinta);
  if(!contato && indice===0) {
    g.r(54,44,95,14,cor.azul);g.r(54,65,95,14,cor.verde);
    g.t(60,48,'- AZUL',cor.tinta);g.t(60,69,'+ VERDE',cor.tinta);
  } else if(contato && indice===0) {
    g.r(65,44,74,33,cor.azul);
    g.l(65,44,102,63,2,cor.tinta);g.l(102,63,139,44,2,cor.tinta);
    g.l(65,77,87,60,2,cor.aco);g.l(139,77,117,60,2,cor.aco);
  } else {
    const valores=resultado.match(/\d+h?/g) || [];
    g.r(54,44,95,14,cor.vermelho);g.r(54,65,95,14,cor.verde);
    g.t(60,48,'- '+valores[0],cor.tinta);g.t(60,69,'+ '+valores[1],cor.tinta);
  }
  barraBaixa(g,resultado);
}
function commit(g,{indice,etapa,experimento}) {
  const [rotulo,resultado]=experimento.painel,caso=etapa==='caso';
  const solicitado=caso?'PROGRAMA':'HORARIOS',extra=caso?'IMAGEM':'ESTILO';
  // A área da esquerda mantém os arquivos de trabalho. Somente os ligados
  // à bandeja aparecem no pacote preparado para revisão.
  folha(g,10,18,58,31);g.t(15,31,solicitado,cor.tinta);
  folha(g,10,62,58,30,cor.azul);g.t(15,73,extra,cor.tinta);
  const incluiExtra=indice===0;
  seta(g,68,34,22,cor.verde);
  if(incluiExtra)seta(g,68,76,22,cor.azul);
  g.r(93,16,66,80,cor.sombra);g.r(96,19,60,74,cor.aco);
  folha(g,101,24,49,26);
  g.r(106,36,30,3,cor.tinta);
  if(incluiExtra){folha(g,101,58,49,24,cor.azul);g.r(106,69,28,3,cor.tinta);}
  g.r(94,88,64,6,cor.ouro);
  barraBaixa(g,caso?resultado:rotulo);
}

const amostras = {
  'web-repositorio':repositorio, 'web-ambiente':ambiente, 'web-versoes':versoes,
  'web-requisicao':requisicao, 'web-historico':historico, 'web-commit':commit,
};
export function desenharWeb(d,estado={}) {
  const desenhar = amostras[estado.id];
  if (!desenhar || !estado.experimento || !Number.isInteger(estado.indice) || estado.indice<0) return false;
  const g=desenhista(d);
  base(g);desenhar(g,estado);
  return true;
}
