import { desenharVideoFinais } from './oficina-video-finais.mjs';
import { desenharVideo } from './oficina-video-revisao.mjs';
import { desenharVideoA } from './oficina-video-a.mjs';
import { desenharWeb } from './oficina-web.mjs';
import { desenharAmostra } from './oficina-amostra.mjs';

// Bancada em pixels. O instrumento muda de posição quando o aluno troca a amostra.
// O visor HTML usa os resultados da mesma ação e mantém acentos legíveis no celular.
const paletas = {
  terminal:[0x356074,0x88b8ba], arquivo:[0x846452,0xe4b782], grafico:[0x386b62,0xa6c6a0],
  camera:[0x63576b,0xd3a092], ilha:[0x545c7a,0xa6abc5], mesa:[0x886745,0xddc390], som:[0x70585f,0xdfac80],
};

export function desenharOficina(d, estado = {}) {
  const tipo = estado.objeto || 'mesa';
  const i = estado.indice ?? -1;
  const [tinta, clara] = paletas[tipo];
  const base = 0x1c2b3a, metal = 0x4f6268, luz = 0xffce86, papel = 0xe7d7b0;
  const r = (x,y,w,h,c,z=.6) => d.rect(x,y,w,h,c,{z});
  const poly = (p,c,z=.6) => d.poly(p,c,{z});
  const oval = (x,y,a,b,c,z=.7) => d.ellipse(x,y,a,b,c,{z});
  const l = (x,y,xx,yy,w,c,z=.65) => d.line(x,y,xx,yy,w,c,{z});
  const marca = i < 0 ? 0 : i + 1;
  // Oficina ao entardecer: janela, persianas, contraluz do poste e tampo com espessura.
  r(0,0,480,270,0x293647,.1);
  r(0,0,195,141,0x475369,.13);
  for (let j=0;j<5;j++) r(0,23*j+7,190,15,[0x535671,0x686176,0x896e78,0xa27d79,0xb48c7d][j],.15);
  poly([[0,94],[22,82],[39,89],[65,71],[84,85],[113,66],[143,84],[163,74],[192,98],[192,145],[0,145]],0x4d5564,.2);
  for (const x of [0,92,182]) r(x,0,7,142,0x34414c,.26);
  r(0,132,197,10,0x222f3c,.27);
  r(0,141,199,4,metal,.27);
  r(203,0,277,159,0x364454,.2);
  for (const x of [217,273,329,385,441]) r(x,8,2,26,0x41515e,.22);
  r(229,30,246,5,0x52616b,.25);
  r(237,35,233,4,0x273849,.25);
  poly([[0,170],[480,147],[480,238],[0,259]],0x9e7761,.4);
  poly([[0,186],[480,163],[480,168],[0,192]],0xb79270,.43);
  poly([[0,253],[480,231],[480,270],[0,270]],0x614f4d,.46);
  l(0,255,480,233,3,0xcca486,.46);
  // O mostrador pertence à própria mesa. A faixa de lâmpadas mostra qual amostra está aberta.
  poly([[220,190],[456,181],[468,197],[225,213]],0x675953,.49);
  r(236,177,194,11,0x2b3941,.54);
  r(322,154,22,30,metal,.55);
  r(212,66,240,103,0x26333d,.58);
  r(216,61,235,103,metal,.6);
  r(221,65,225,94,0x192e38,.62);
  r(227,72,213,15,tinta,.64);
  r(230,91,207,62,0x16292e,.64);
  for(let n=0;n<(estado.quantidade || 2);n++) r(233+n*12,77,8,4,i===n?luz:clara,.67);
  r(430,76,6,4,luz,.68);
  const x = 17 + marca*3;
  if (desenharVideoFinais(d, estado) || desenharVideo(d, estado) || desenharVideoA(d, estado) || desenharWeb(d, estado) || desenharAmostra(d, estado)) {
    d.light(61,113,74,.18,0xa5c4db);
  } else if (tipo === 'terminal') {
    r(x+22,95,138,82,base); r(x+26,99,130,70,tinta); r(x+32,106,118,54,0x1f3947);
    l(x+42,120,x+48,125,3,clara); l(x+48,125,x+42,130,3,clara);
    r(x+56,134,30,3,clara); r(x+91,134,8,3,luz);
    poly([[x+22,177],[x+160,177],[x+181,203],[x+6,203]],0x698089);
    for(let n=0;n<3;n++) r(x+30-n*2,183+n*5,112+n*4,2,0x414f5a);
  } else if (tipo === 'arquivo') {
    r(x+18,101,142,93,base); r(x+23,105,131,15,tinta);
    for(let n=0;n<3;n++) {
      const avanco=i===n ? 13 : 0;
      poly([[x+22-avanco,125+n*21],[x+151-avanco,125+n*21],[x+156,131+n*21],[x+27,132+n*21]],clara);
      r(x+22-avanco,130+n*21,130,16,tinta);
      r(x+68-avanco,134+n*21,34,6,base);
    }
  } else if (tipo === 'camera') {
    l(x+93,157,x+60,211,6,metal);l(x+93,157,x+130,207,6,metal);l(x+91,157,x+94,207,5,base);
    r(x+29,110,96,46,base);r(x+37,102,45,10,metal);
    r(x+34,115,85,33,tinta);r(x+44,122,27,13,0x2c3d46);
    r(x+50,126,15,5,clara);r(x+111,118,33,27,metal);
    poly([[x+140,119],[x+160,111],[x+160,151],[x+140,144]],base);r(x+157,114,4,34,clara);
    oval(x+102,127,4,4,marca?luz:metal);
  } else if (tipo === 'som') {
    oval(x+80,199,38,8,base);r(x+75,156,8,42,metal);
    l(x+56,144,x+56,158,4,metal); l(x+55,158,x+79,171,5,metal);l(x+79,171,x+103,158,5,metal);
    r(x+58,105,43,45,tinta);oval(x+79,105,22,18,clara);oval(x+79,147,21,13,tinta);
    for(let n=0;n<6;n++) r(x+63,101+n*6,32,2,base);
    poly([[x+116,162],[x+156,159],[x+168,198],[x+124,201]],metal);
    l(x+135,169,x+143,190,3,base);r(x+133+marca,170+marca*4,11,5,luz);
  } else if (tipo === 'ilha') {
    r(x+20,106,128,61,base);r(x+25,111,118,48,tinta);
    r(x+30,118,108,5,clara);
    for(const [offset,w,c] of [[0,29,0xd6a580],[30,36,0x93b7ae],[68,24,0xb19bb5]]) r(x+33+offset,137,w,12,c);
    r(x+34+marca*19,128,3,27,luz);
    poly([[x+10,177],[x+146,167],[x+166,194],[x+22,205]],metal);
    for(let n=0;n<5;n++) r(x+29+n*23,184-n*2,16,7,n===i?luz:base);
  } else if (tipo === 'grafico') {
    poly([[x+17,94],[x+145,99],[x+153,183],[x+25,182]],base);
    poly([[x+23,99],[x+140,103],[x+146,176],[x+30,177]],papel);
    // Lupa e folha quadriculada: nenhum traço inventa uma medida da experiência.
    for(let n=0;n<4;n++) l(x+34,116+n*12,x+134,119+n*12,1,0xbbaf9c);
    for(let n=0;n<7;n++) l(x+39+n*13,112,x+41+n*13,169,1,0xc2b69e);
    const centro=x+67+marca*10; oval(centro,143,17,17,base);oval(centro,143,13,13,0x9dbab3);
    l(centro+11,156,centro+29,179,6,tinta);
  } else {
    poly([[x+17,162],[x+145,149],[x+163,185],[x+32,200]],papel);
    poly([[x+27,163],[x+139,153],[x+144,165],[x+32,177]],clara);
    for(let n=0;n<3;n++) l(x+40,181+n*4,x+102,175+n*4,2,0xb5a98e);
    l(x+134,137,x+91+marca*5,177,5,0xd19a62);l(x+135,136,x+128,143,5,base);
  }
  d.light(392,91,116,.22,0xf3c693);d.light(66,118,85,.18,0xa5c4db);
}
