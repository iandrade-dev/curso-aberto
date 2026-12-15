// Cena da feira em 480 × 270. As mesmas pinceladas alimentam o Pixelcore e o Canvas 2D.
function plano(d, x, y, escala, profundidade) {
  const px = v => Math.round(x + v * escala);
  const py = v => Math.round(y + v * escala);
  const tinta = { z: profundidade };
  return {
    r(a, b, w, h, cor, material = tinta) {
      d.rect(px(a), py(b), Math.max(1, px(a + w) - px(a)), Math.max(1, py(b + h) - py(b)), cor, material);
    },
    p(pontos, cor, material = tinta) {
      d.poly(pontos.map(([a, b]) => [px(a), py(b)]), cor, material);
    },
    e(a, b, rx, ry, cor, material = tinta) {
      d.ellipse(px(a), py(b), Math.max(1, Math.round(rx * escala)), Math.max(1, Math.round(ry * escala)), cor, material);
    },
    l(a, b, c, f, largura, cor) {
      d.line(px(a), py(b), px(c), py(f), Math.max(1, Math.round(largura * escala)), cor, tinta);
    },
  };
}

function horizonte(d) {
  const s = plano(d, 0, 0, 1, .11);
  // O céu segue o poente até o horizonte entre os telhados da praça.
  const ceu = [0x363954, 0x424665, 0x515276, 0x655e80, 0x786983, 0x897383, 0xa28085, 0xbd8f83, 0xd79f83, 0xe8b48d];
  ceu.forEach((cor, i) => {
    const proxima = ceu[Math.min(i+1, ceu.length-1)];
    for (let j=0; j<4; j++) {
      const canal = bits => Math.round(((cor >> bits) & 255) * (1-j/4) + ((proxima >> bits) & 255) * j/4);
      s.r(0,i*12+j*3,480,4,(canal(16)<<16) | (canal(8)<<8) | canal(0),{z:.04,flat:true});
    }
  });
  s.e(264, 84, 14, 14, 0xf7c89c, { z: .10, flat: true });
  s.r(222, 87, 71, 2, 0xdca88a);
  for (const [x, y, w] of [[24, 52, 32], [31, 50, 18], [147, 67, 32], [154, 65, 14], [334, 39, 52], [349, 36, 20]]) {
    s.r(x, y, w, 2, 0xad8994);
  }
  s.p([[0,107],[18,97],[34,98],[54,89],[67,92],[86,83],[99,87],[116,79],[136,89],[154,86],[181,100],[204,94],[231,98],[259,88],[280,94],[304,83],[324,85],[350,75],[371,83],[393,75],[419,84],[447,72],[480,76],[480,143],[0,143]], 0x866f80);
  s.p([[0,116],[33,105],[62,110],[96,100],[129,108],[162,98],[190,104],[222,102],[256,111],[294,100],[319,109],[355,95],[384,104],[414,92],[449,99],[480,88],[480,156],[0,156]], 0x675e72);

  const rua = plano(d, 0, 0, 1, .17);
  for (const [x,y,w,h,cor] of [[4,98,31,44,0x796b77],[37,105,29,36,0x8c797d],[73,111,26,33,0x997d78],[113,103,32,40,0x87747d],[145,112,27,35,0x99827f],[180,110,28,33,0x927d80],[211,112,42,34,0x9e8381],[271,109,29,35,0x96817c],[308,104,30,39,0x83727b]]) {
    rua.r(x, y, w, h, cor);
    rua.p([[x-2,y],[x+w/2,y-8],[x+w+2,y],[x+w+2,y+2],[x-2,y+2]], 0x65596a);
    for (let janela = x + 5; janela < x + w - 3; janela += 9) {
      rua.r(janela, y + 8, 4, 6, 0x655b6b);
      rua.r(janela + 1, y + 9, 2, 4, 0xc69b7e);
    }
  }
  for (const [x,y,k] of [[8,100,1.1],[106,111,.75],[177,112,.62],[282,111,.72],[351,106,.8]]) {
    const copa=plano(d,x,y,k,.18);
    copa.r(-1,0,3,23,0x716775);
    copa.e(-5,-4,6,8,0x686875); copa.e(2,-8,7,11,0x6c6c77);
    copa.e(8,-3,6,7,0x6d6e75); copa.e(2,-12,5,4,0x79777d);
  }
  // A torre e o pequeno sino dão um ponto fixo à praça entre os dois planos da feira.
  rua.r(209, 81, 12, 37, 0xaa8e88);
  rua.r(207, 83, 16, 2, 0x786674);
  rua.p([[206,81],[215,68],[224,81]], 0x705f70);
  rua.l(215,68,215,65,1,0x5b5365);
  rua.r(213, 86, 4, 8, 0x786774);
  rua.p([[0,141],[480,134],[480,270],[0,270]], 0x736573);
  rua.p([[0,169],[206,141],[276,140],[480,199],[480,270],[0,270]], 0x9f8076);
  rua.p([[0,189],[211,143],[226,142],[0,211]], 0xc2977d);
  rua.p([[183,270],[245,144],[253,143],[248,270]], 0xb6917d);
  for (let faixa = 0; faixa < 7; faixa++) {
    const y = 153 + faixa * faixa * 2.8;
    const passo = 22 + faixa * 7;
    for (let x = -30 + (faixa % 2) * 18; x < 480; x += passo) {
      const comprimento = 7 + ((x + 101 + faixa * 13) % 15) + faixa;
      rua.r(x, y, comprimento, faixa > 4 ? 2 : 1, faixa > 3 ? 0x806b6c : 0x8e7471);
      if (faixa > 3) rua.r(x + 3, y - 2, comprimento / 2, 1, 0xbc9480);
    }
  }
}

function barraca(d, x, y, k, cor, listras, z) {
  const s = plano(d, x, y, k, z);
  s.p([[0,83],[103,77],[130,82],[98,89],[9,93]], 0x655968);
  s.r(9,21,4,61,0x66505a); s.r(86,17,4,62,0x584956);
  s.r(12,22,73,39,0x554b59);
  s.r(15,25,19,27,0x685665); s.r(43,23,12,26,0x685665);
  s.p([[5,26],[20,3],[81,0],[100,21],[99,27],[4,32]], cor);
  for (let i = 0; i < 5; i++) {
    const a = 17 * i;
    s.p([[17+a*.77,4-i*.45],[23+a*.77,4-i*.45],[16+a,25-i],[7+a,26-i]], listras);
    s.p([[7+a,27-i],[16+a,26-i],[16+a,31-i],[14+a,33-i],[8+a,33-i]], listras);
  }
  s.l(5,26,99,21,1,0xe0ab89);
  if (k >= .75) {
    // Balança suspensa e feirante em escala com a barraca.
    s.l(20,30,20,39,1,0xaa966e);
    s.l(20,39,16,45,1,0xafaa86); s.l(20,39,24,45,1,0xafaa86);
    s.p([[14,45],[26,45],[23,48],[17,48]],0x9b9d83);
    s.r(54,38,5,7,0x995f52);
    s.e(56,36,5,6,0xb58265); s.r(53,31,8,4,0x534554);
    s.p([[51,36],[51,32],[53,29],[59,29],[62,32],[62,34],[56,34],[55,37]],0xd1a980);
    s.p([[52,42],[58,40],[62,42],[64,51],[50,52]],0x607b76);
    s.p([[59,42],[62,42],[65,46],[70,45],[70,47],[63,50]],0xaf856b);
    s.r(51,47,8,5,0x81927e);
    s.r(70,32,12,8,0x8d695a);
    s.r(71,33,10,5,0xe0b98b); s.r(74,35,5,1,0x826858);
  }
  s.r(8,53,85,6,0xcd986e);
  s.r(11,59,79,17,0x8d625e);
  for (let i = 0; i < 6; i++) s.r(11 + i * 14,60,4,15,0x76545a);
  s.r(9,75,4,10,0x514650); s.r(86,74,4,8,0x514650);
  for (let i=0; i < 13; i++) {
    const cx = 16 + i * 5.6, cy = 51 - (i % 3);
    s.e(cx,cy,3,3,i<6 ? 0xd89761 : 0xa8a166);
    if (i % 2) s.r(cx,cy-4,2,2,0x66765f);
  }
}

function fios(d, tempo) {
  const s = plano(d, 0, 0, 1, .34);
  const pontos = [[-9,15],[43,29],[94,40],[146,48],[197,52],[249,50],[301,45],[353,34],[410,19],[454,6],[487,-5]];
  for (let i=1; i<pontos.length; i++) s.l(...pontos[i-1], ...pontos[i], 2, 0x45404f);
  pontos.slice(1,-1).forEach(([x,y],i) => {
    const desvio = Math.round(Math.sin(tempo * 2.8 + i*.6));
    s.l(x,y,x+desvio,y+6,1,0x4b454e);
    s.r(x-2+desvio,y+5,4,3,0x615053);
    s.r(x-2+desvio,y+8,4,5,0xf8cf8e,{z:.36,emis:.52});
    s.r(x-1+desvio,y+9,2,4,0xffedb5,{z:.37,flat:true});
    if (i===1 || i===5) d.light(x,y+10,41,.16,0xffc17e);
  });
}

const cabelo = { h:0x362c38, m:0x57404a, b:0x764e4c, c:0xa96952, s:0xc28160, o:0x563e42, t:0xdf9d76, l:0xf6be89, q:0xffcf80, r:0xa75748 };
const perfil = [
  '     mmmmmh         ', '   mmbbmmmhhh       ', '  mmbmbbmmmhhhh     ', ' mmmbmmmmbmmmhhh    ',
  ' mmbmmmhmmmmbhhh    ', ' hmmmhhhhhssschhh   ', 'hhmhmmhhsstttttsh  ', 'hhmhmhhssttllttts  ',
  ' hmmhhsssttttottss  ', ' hhmhhststtttttlss  ', '  hhhhsssttttttttss ', '   hhhssstttttrss   ',
  '    hhqhssttttss    ', '    hqqh cssss      ', '     h  cssssc      ', '       csttss       ',
];
const perfilRavi = [
  '       mmmmm        ', '     mmbmbmmmh      ', '    mmmmmmmmbhh     ', '   mmhmmmmbmmmmh    ',
  '   hhmmmmmmmmhhhhh  ', '   hhmmhhssccccc    ', '    hhhssttsttss   ', '    hhsstttttttss  ',
  '    hhssotttottss   ', '     hsssttttttlss  ', '      sssttttttttss ', '      scssttttrss   ',
  '       cssstttss    ', '      cccsssss      ', '       cssssc       ', '       csttss       ',
];

function rosto(s, linhas) {
  for (const [y, linha] of linhas.entries()) {
    let x = 0;
    while (x < linha.length) {
      const inicio = x, tom = linha[x];
      while (linha[x] === tom) x++;
      if (tom !== ' ') s.r(inicio,y,x-inicio,1,cabelo[tom]);
    }
  }
}

function pessoa(d, x, y, k, { ravi = false, alcanca = false } = {}) {
  const s = plano(d,x,y,k,.77);
  const casaco = ravi ? 0x69918c : 0xd99a4b;
  const dobra = ravi ? 0x467477 : 0xab7044;
  const claro = ravi ? 0x90b2a2 : 0xf2bb66;
  s.e(11,66,17,3,0x635964);
  s.p([[0,39],[13,39],[13,49],[7,58],[4,64],[-2,64],[-1,54]],0x373f51);
  s.p([[8,39],[18,38],[19,46],[18,53],[21,63],[15,64],[11,55],[10,50]],0x475162);
  s.p([[15,46],[18,45],[17,53],[19,59],[17,59],[15,53]],0x5b6872);
  s.p([[-3,63],[5,63],[6,65],[10,66],[10,68],[-4,68]],0x352f3a);
  s.r(-4,67,14,1,0xca916a);
  s.p([[15,63],[21,62],[23,64],[27,65],[27,67],[15,67]],0x3a323c);
  s.r(16,66,11,1,0xd29d76);
  s.p([[1,17],[7,15],[13,16],[17,20],[19,29],[17,40],[11,43],[-1,41],[-3,32],[-2,22]],casaco);
  s.p([[-1,20],[4,18],[5,23],[2,29],[2,38],[5,40],[-2,40],[-4,33]],dobra);
  s.p([[8,16],[13,16],[16,19],[14,24],[10,21]],claro);
  s.p([[7,15],[14,15],[15,18],[11,20],[6,18]],ravi ? 0x374956 : 0x47847c);
  s.p([[10,19],[14,18],[12,25],[9,28]],ravi ? 0x405666 : 0x66a79a);
  s.l(0,22,12,36,2,0x704b46);
  s.p([[8,33],[17,32],[19,35],[18,41],[9,43],[7,39]],0x805446);
  s.p([[8,34],[17,33],[18,36],[9,38]],0xb47a53);
  s.r(14,36,2,2,0xf2bf79);
  if (alcanca) {
    s.p([[14,21],[17,20],[21,26],[25,25],[26,28],[21,31],[18,30],[14,26]],casaco);
    s.p([[23,25],[27,23],[30,20],[32,20],[29,24],[32,24],[31,26],[26,28]],0xd99571);
    s.r(29,21,2,1,0xf6bd88);
  } else {
    s.p([[13,21],[17,20],[20,25],[21,31],[18,34],[15,32],[16,27]],dobra);
    s.p([[17,31],[21,31],[22,34],[20,37],[17,35]],0xdc9972);
  }
  s.l(2,29,3,35,1,claro); s.r(-1,39,5,1,0xcc8e58);
  s.l(6,46,4,51,1,0x5b6470); s.r(14,61,6,2,0x626879);
  s.r(14,34,3,1,0xd99e69);
  rosto(s,ravi ? perfilRavi : perfil);
  s.r(13,8,3,1,0x714949); s.r(14,9,1,1,0x3d3640);
  s.r(10,10,2,1,0xd78871); s.r(8,9,1,2,0xf3b47f);
  if (!ravi) {
    s.e(0,5,4,4,0x453440); s.e(-2,6,3,3,0x55404a);
    s.r(1,3,2,1,0x977050); s.r(3,4,2,1,0xbf9462);
  }
}

function flores(d, x, y, k, profundidade) {
  const s = plano(d,x,y,k,profundidade);
  const folhas = [[-15,-11],[-8,-23],[0,-18],[12,-26],[19,-18],[26,-24],[31,-11]];
  folhas.forEach(([a,b], i) => {
    s.l((a+9)/2,-2,a,b,2,0x45665d);
    s.p([[a,b],[a-5,b-2],[a-6,b-8],[a-1,b-5]], i % 2 ? 0x739277 : 0x566f65);
    s.p([[a,b+3],[a+5,b+1],[a+8,b-5],[a+3,b-4]],0x6f9378);
    if (i % 2 === 0) {
      s.e(a,b-6,4,3,0xae605a); s.e(a-2,b-8,3,2,0xda8272);
      s.r(a,b-8,2,2,0xf5b27e);
    }
  });
  s.p([[-12,-2],[29,-2],[25,22],[-7,22]],0x926d5b);
  s.r(-13,-2,43,5,0xc29570);
  s.r(-8,6,35,2,0x735d58); s.r(-6,15,31,2,0x735d58);
}

function cesta(d,x,y,k,z) {
  const s = plano(d,x,y,k,z);
  s.p([[-1,1],[4,-3],[34,-3],[40,0],[38,14],[3,15]],0x936342);
  s.l(8,-2,10,-10,2,0xbd8d5b); s.l(10,-10,29,-10,2,0xb78759); s.l(29,-10,32,-2,2,0xaf7f53);
  const verduras = [[5,-4,0x71906a],[12,-4,0x9aa974],[21,-4,0xce7855],[28,-4,0xe59c5e],[34,-3,0x63816a]];
  for (const [a,b,cor] of verduras) {
    s.e(a,b,4,3,cor);
    s.p([[a-2,b-2],[a-3,b-6],[a,b-5],[a+2,b-7],[a+1,b-2]],0x648264);
  }
  s.r(-1,0,41,3,0xdbab70);
  for (let i = 0; i < 6; i++) s.l(4+i*6,3,5+i*6,13,1,0xbb8958);
  s.l(3,8,38,7,2,0xc19763); s.l(4,13,37,12,2,0xb7865c);
}

function mercado(d, tempo) {
  horizonte(d);
  barraca(d,265,103,.53,0x6d8585,0xa1aaa0,.21);
  barraca(d,190,113,.46,0x977176,0xbc9990,.23);
  barraca(d,125,101,.75,0x5b8588,0xb0b39b,.25);
  barraca(d,56,96,.94,0xaa7464,0xdca780,.27);
  barraca(d,-30,73,1.42,0xa95854,0xe3ac85,.31);
  fios(d,tempo);
}

function quiosque(d) {
  const t = plano(d,0,0,1,.44);
  t.p([[269,230],[407,215],[480,223],[480,248],[313,254]],0x605963);
  t.r(443,78,13,151,0x57494b); t.r(446,80,3,145,0x9b7255);
  t.r(298,85,8,142,0x8c6753); t.r(300,86,2,139,0xc0976b);
  t.p([[312,85],[448,71],[444,181],[309,192]],0x696c67);
  for(let i=0; i<12; i++) {
    const x=315+i*11;
    t.l(x,86-i*.9,x-2,190-i*.8,2,0x5d605d);
    t.l(x+3,88-i*.9,x+1,185-i*.8,1,0x818076);
  }
  t.p([[292,80],[316,57],[448,46],[466,67],[465,77],[295,95]],0x386164);
  t.p([[293,80],[316,55],[448,43],[466,66]],0x53807b);
  for(let i=0;i<11;i++) {
    const a=310+i*12;
    t.l(a+10,56-i,a-8,78-i*.95,2,i%3 ? 0x72918a : 0x809e90);
  }
  t.p([[293,81],[466,65],[466,73],[293,90]],0x315158);
  t.l(292,80,466,64,2,0x8bb1a0);
  t.p([[297,88],[318,85],[301,108]],0x926e54);
  t.l(301,103,317,88,2,0xd0a174);
  t.p([[306,190],[452,177],[466,186],[319,204]],0xb98a66);
  t.p([[319,204],[466,186],[464,211],[320,230]],0x846450);
  t.l(321,206,463,189,2,0xd19a69);
  for (let i=0; i<9; i++) t.l(327+i*15,205-i*1.65,328+i*15,226-i*1.8,1,0x674f48);
  t.l(320,229,465,210,4,0x654f49);
  t.l(454,77,454,89,2,0x503e40);
  t.p([[448,91],[452,88],[457,88],[461,92],[460,104],[455,108],[450,104]],0xa97b55);
  t.r(451,93,7,10,0xffcf8e,{z:.48,emis:.45}); t.r(452,94,4,7,0xffe5a5,{z:.49,flat:true});
  d.light(454,98,76,.39,0xffb968);
}

// A tela mostra o destino HTML literal "#turnos", inclusive a caixa das letras.
function fragmentoTurnos(d,x,y,cor) {
  const letras = [
    [4,4,14,4,4,5,2],     // t
    [0,0,17,17,17,19,13], // u
    [0,0,22,25,16,16,16], // r
    [0,0,22,25,17,17,17], // n
    [0,0,14,17,17,17,14], // o
    [0,0,15,16,14,1,30],  // s
  ];
  d.text(x,y,'#',cor,2);
  for (const [i,linhas] of letras.entries()) {
    for (const [j,bits] of linhas.entries()) {
      for (let coluna = 0; coluna < 5; coluna++) {
        if (bits & (16 >> coluna)) d.rect(x+(i+1)*12+coluna*2,y+j*2,2,2,cor,{flat:true,z:.995});
      }
    }
  }
}

function terminal(d,estado,perto,retirada) {
  const x = perto ? 154 : 312;
  const y = perto ? 45 : 109;
  const k = perto ? 1.92 : .87;
  const s = plano(d,x,y,k,perto ? .72 : .59);
  if (perto) {
    // A base acompanha o corte de câmera: os pés do monitor descansam sobre o tampo.
    s.p([[-6,88],[125,80],[162,86],[148,95],[-7,101],[-15,96]],0xca996d);
    s.p([[-7,101],[148,95],[162,86],[162,91],[148,101],[-7,107]],0x946c52);
    s.l(-7,101,148,95,1,0xe1b283);
    s.r(0,106,5,30,0x77594e); s.r(140,101,5,28,0x70564b);
    for (const [a,b,w] of [[1,95,18],[12,97,16],[111,89,24],[100,91,11]]) s.l(a,b,a+w,b-1,1,0xb28663);
  }
  s.e(78,89,67,perto ? 2 : 5,perto ? 0x9e755c : 0x564c51);
  s.p([[62,72],[86,70],[89,83],[99,85],[98,89],[53,89],[52,86],[62,83]],0x394a50);
  s.r(64,72,19,10,0x486066); s.r(55,85,41,2,0x79908a);
  // Moldura de ferro esmaltado, parafusos de latão e janela de fósforo do terminal.
  s.p([[-2,4],[2,0],[143,0],[148,5],[148,73],[144,78],[0,78],[-3,75]],0x263a43);
  s.p([[1,2],[143,2],[145,5],[142,7],[2,7]],0x80948a);
  s.r(1,7,5,66,0x546f6c);
  s.r(6,6,135,62,0x1c303a);
  s.r(9,9,129,55,0x283e46);
  s.r(10,10,127,9,0x3c5860);
  s.r(13,12,4,4,0xefb471); s.r(20,13,16,2,0xb5c6ac);
  s.r(124,13,8,2,0x84aaa0);
  s.r(6,71,136,2,0x415a5b); s.r(12,72,14,1,0x76958b);
  for(const a of [2,142]) {
    s.r(a,5,2,2,0xbda181); s.r(a,72,2,2,0xbda181);
  }
  s.r(133,71,4,2,0xa8d1a3,{z:.82,emis:.24});
  const rotulo = estado.rotulo ?? (retirada ? 'Informações' : 'Agenda');
  const resultado = estado.resultado ?? 'nenhum';
  if (!perto) {
    s.r(14,23,28,32,0x39545b);
    for(const [i,cor] of [0xc1c6a7,0xe1ba83,0xb6c5ad].entries()) {
      s.r(48,24+i*12,79,8,0x3a5155);
      s.r(52,27+i*12,21+i*7,2,cor);
    }
    d.text(328,137,'ESCALA',0xe8ddb2,1);
    return;
  }

  // A fonte do palco usa maiúsculas. O fragmento de URL é código e precisa
  // conservar as minúsculas para apontar para o id real da página da feira.
  const texto = (a, b, valor, cor = 0xf4e3bd, escala = 2) => {
    const inicio = Math.round(x + a * k);
    const topo = Math.round(y + b * k);
    d.text(inicio, topo, valor, cor, escala);
    let coluna = inicio;
    const tinta = { flat: true, z: .995 };
    for (const letra of valor) {
      const acentos = letra.normalize('NFD').slice(1);
      if (acentos.includes('\u0303')) {
        d.rect(coluna + escala, topo - 2 * escala, 2 * escala, escala, cor, tinta);
        d.rect(coluna + 3 * escala, topo - escala, 2 * escala, escala, cor, tinta);
      }
      if (acentos.includes('\u0327')) {
        d.rect(coluna + 2 * escala, topo + 7 * escala, escala, escala, cor, tinta);
        d.rect(coluna + escala, topo + 8 * escala, 2 * escala, escala, cor, tinta);
      }
      coluna += (letra === ' ' ? 4 : 6) * escala;
    }
  };

  const papel = 0xf6e8c9, fosforo = 0xbdd9c0, ouro = 0xffcf84;
  const versao = String(estado.versao || '').toUpperCase();
  const entrega = retirada && (versao === 'A' || versao === 'B');
  const agente = resultado === 'pedido-ia';
  const lista = resultado === 'extra-pendente' || resultado === 'extra-retirada';
  const cabecalho = agente ? 'Agente de IA' : lista ? 'Lista de retirada' : entrega ? 'Versão ' + versao : retirada ? 'Retirada' : 'Escala da feira';
  s.r(10,10,127,10,agente ? 0x38565c : 0x394f54);
  if (agente) {
    // Chip, pinos e dois terminais de atividade na margem do visor.
    s.r(14,12,8,6,0xbed4b7); s.r(16,13,4,4,0x35585d);
    for (const a of [15,18,21]) { s.r(a,11,1,1,0xb3c8ad); s.r(a,18,1,1,0xb3c8ad); }
  } else {
    s.r(14,13,4,4,0xc39865); s.r(15,13,2,2,ouro);
  }
  texto(agente ? 26 : 22, 12, cabecalho, fosforo);

  if (agente) {
    s.r(15,22,115,11,0x383f46); s.r(15,35,115,11,0x355c55);
    texto(19,24,'- Agenda',0xd6bfac);
    texto(19,37,'+ Meus turnos',0xf6da99);
    texto(19,52,'Destino',fosforo);
    fragmentoTurnos(d, Math.round(x+69*k), Math.round(y+52*k), ouro);
  } else if (lista) {
    const retiradaSalva = resultado === 'extra-retirada';
    texto(18,25,'Cesta 08',papel,3);
    s.r(15,45,115,14,retiradaSalva ? 0x375c53 : 0x594c42);
    texto(20,48,retiradaSalva ? 'Retirada' : 'A retirar',retiradaSalva ? fosforo : ouro);
  } else if (resultado === 'turno') {
    texto(18,25,retirada ? 'Ponto de retirada' : 'Próximo turno',fosforo);
    s.r(15,38,115,19,0x375951);
    texto(20,42,estado.destino || (retirada ? 'Mesa 2' : 'Terça, 14h'),ouro,3);
  } else if (resultado === 'inscricao' || resultado === 'cadastro') {
    texto(18,25,resultado === 'cadastro' ? 'Cadastro' : 'Inscrição',papel,3);
    texto(18,48,'Nome',fosforo);
    s.r(46,46,81,11,0x334a52); s.r(46,56,81,1,0x94a69a);
  } else {
    const opcoes = retirada ? ['Pedidos',rotulo,'Ajuda'] : ['Inscrição',rotulo,'Ajuda'];
    const apontado = resultado === 'clicou-inscricao' ? 0 : resultado === 'guiado' ? 1 : -1;
    opcoes.forEach((nome,i) => {
      const b = 22 + i*13;
      const destacado = i === apontado;
      s.r(15,b,115,11,destacado ? 0x436c64 : 0x344e53);
      if (destacado) s.r(15,b,2,11,ouro);
      texto(20,b+2,nome,destacado ? ouro : papel);
      s.l(123,b+3,125,b+5,1,0xabc0a8); s.l(125,b+5,123,b+7,1,0xabc0a8);
      if (destacado) {
        const ponta = b + 3;
        s.p([[107,ponta],[107,ponta+10],[110,ponta+7],[113,ponta+12],[115,ponta+11],[112,ponta+6],[117,ponta+6]],0x192d35);
        s.p([[106,ponta-1],[106,ponta+9],[109,ponta+6],[112,ponta+11],[114,ponta+10],[111,ponta+5],[116,ponta+5]],0xffdf9b);
        if (resultado === 'clicou-inscricao') {
          s.l(102,ponta-1,100,ponta-3,1,ouro);
          s.l(104,ponta-3,104,ponta-6,1,ouro);
          s.l(108,ponta-3,110,ponta-5,1,ouro);
        }
      }
    });
  }
  d.light(298,132,75,.17,0x97d9bc);
}

function balcao(d,retirada,perto) {
  const s = plano(d,0,0,1,.73);
  if (!perto) {
    s.p([[-8,207],[100,193],[140,205],[20,224]],0xc79870);
    s.p([[0,226],[140,205],[140,239],[0,263]],0x875d51);
    s.l(0,224,141,204,4,0xe0ac79);
    s.l(0,242,140,221,2,0x70504a);
    s.l(0,259,139,236,2,0xa87a5b);
    cesta(d,12,200,1.28,.75); cesta(d,62,197,1.07,.75);
    flores(d,12,238,1.6,.91);
    flores(d,471,242,1.3,.91);
  } else if (retirada) {
    s.p([[0,164],[129,160],[166,175],[0,192]],0xd5aa79);
    s.p([[0,191],[166,175],[166,203],[0,224]],0xa37a59);
    s.l(0,195,166,179,3,0xd4a370);
    s.r(18,215,9,41,0x65534e); s.r(141,202,8,39,0x65534e);
    cesta(d,7,160,1.43,.75); cesta(d,73,160,1.36,.75);
    flores(d,4,242,1.45,.91);
  } else {
    flores(d,3,239,1.6,.91);
  }
}

export function desenharFeiraIa(d, estado = {}, tempo = 0) {
  estado ??= {};
  const perto = estado.plano === 'terminal' || estado.plano === 'teste' || estado.plano === 'transferencia';
  const retirada = estado.plano === 'transferencia';
  mercado(d,tempo);
  quiosque(d);
  if (!perto) {
    terminal(d,estado,false,false);
    balcao(d,false,false);
    pessoa(d,245,112,1.8,{ alcanca:true });
    d.light(260,147,68,.27,0xffc188);
  } else {
    terminal(d,estado,true,retirada);
    balcao(d,retirada,true);
    pessoa(d,retirada ? 91 : 80, retirada ? 56 : 60,2.8,{ ravi:retirada, alcanca:estado.plano !== 'terminal' });
    d.light(118,106,85,.32,0xffc193);
  }
}

// Para o pôster, capturas e ferramentas que percorrem os comandos fora do navegador.
export function quadroFeiraIa(estado = {}, tempo = 0) {
  const commands = [], lights = [];
  const destino = {};
  for (const nome of ['rect','ellipse','poly','line','text']) {
    destino[nome] = (...args) => commands.push([nome,...args]);
  }
  destino.light = (...args) => lights.push(args);
  desenharFeiraIa(destino,estado,tempo);
  return { commands, lights };
}
