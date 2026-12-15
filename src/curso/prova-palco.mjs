import { desenhar } from './prova-cena.mjs';

const WIDTH = 480;
const HEIGHT = 270;

const glyphs = {
  A:'0e11111f111111', B:'1e11111e11111e', C:'0f10101010100f', D:'1e11111111111e',
  E:'1f10101e10101f', F:'1f10101e101010', G:'0f10101711110f', H:'1111111f111111',
  I:'0e04040404040e', J:'0702020212120c', K:'11121418141211', L:'1010101010101f',
  M:'111b1515111111', N:'11111915131111', O:'0e11111111110e', P:'1e11111e101010',
  Q:'0e11111115120d', R:'1e11111e141211', S:'0f10100e01011e', T:'1f040404040404',
  U:'1111111111110e', V:'111111110a0a04', W:'11111115151b11', X:'11110a040a1111',
  Y:'11110a04040404', Z:'1f01020408101f',
  0:'0e11131519110e', 1:'040c040404040e', 2:'0e11010204081f', 3:'1e01010e01011e',
  4:'02060a121f0202', 5:'1f10101e01011e', 6:'0e10101e11110e', 7:'1f010204080808',
  8:'0e11110e11110e', 9:'0e11110f01010e',
  ':':'00000400000400', '.':'00000000000004', ',':'00000000000408', '-':'0000001f000000',
  '+':'0004041f040400', '/':'01010204081010', '=':'00001f001f0000', '?':'0e110102040004',
  '!':'04040404040004', '%':'191a0204080b13', '#':'000a1f0a1f0a00', '>':'10080402040810',
  '<':'02040810080402', '×':'00110a040a1100', '→':'0004021f020400', '✓':'00010214100800',
};
const glyphRows = Object.fromEntries(Object.entries(glyphs).map(([key, value]) => [
  key, value.match(/../g).map(row => Number.parseInt(row, 16)),
]));

function texto(destino, x, y, valor, cor = 0xffe9b6, escala = 2) {
  let coluna = x;
  const tinta = { flat: true, z: .995 };
  for (const caractere of String(valor).normalize('NFD').replace(/\p{Diacritic}/gu, '').toUpperCase()) {
    if (caractere === '\n') {
      coluna = x;
      y += escala * 9;
      continue;
    }
    const linhas = glyphRows[caractere];
    if (linhas) {
      for (const [j, bits] of linhas.entries()) {
        let inicio = -1;
        for (let i = 0; i <= 5; i++) {
          const aceso = i < 5 && (bits & (16 >> i));
          if (aceso && inicio < 0) inicio = i;
          if (!aceso && inicio >= 0) {
            destino.rect(coluna + inicio * escala, y + j * escala, (i - inicio) * escala, escala, cor, tinta);
            inicio = -1;
          }
        }
      }
    }
    coluna += (caractere === ' ' ? 4 : 6) * escala;
  }
}

function desenharCena(destino, desenho, estado, tempo) {
  desenho({
    ...destino,
    text: (x, y, valor, cor, escala) => texto(destino, x, y, valor, cor, escala),
  }, estado, tempo);
}

function corCss(cor) {
  return '#' + cor.toString(16).padStart(6, '0');
}

function tela2d(canvas, desenho) {
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.imageSmoothingEnabled = false;
  const destino = {
    rect(x, y, w, h, c) {
      ctx.fillStyle = corCss(c);
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    },
    ellipse(x, y, rx, ry, c) {
      ctx.fillStyle = corCss(c);
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    },
    poly(pontos, c) {
      ctx.fillStyle = corCss(c);
      ctx.beginPath();
      ctx.moveTo(...pontos[0]);
      for (const p of pontos.slice(1)) ctx.lineTo(...p);
      ctx.closePath();
      ctx.fill();
    },
    line(x, y, x2, y2, w, c) {
      ctx.strokeStyle = corCss(c);
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    },
    light() {},
  };
  return (estado, tempo) => {
    destino.rect(0, 0, WIDTH, HEIGHT, 0x151923);
    desenharCena(destino, desenho, estado, tempo);
  };
}

function versor(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

// O batch do Pixelcore recebe polígonos convexos.
function poligonos(pontos) {
  if (pontos.length < 4) return [pontos];
  let sentido = 0;
  let convexo = true;
  for (let i = 0; i < pontos.length; i++) {
    const lado = Math.sign(versor(pontos[i], pontos[(i + 1) % pontos.length], pontos[(i + 2) % pontos.length]));
    if (!lado) continue;
    if (sentido && sentido !== lado) convexo = false;
    sentido = lado;
  }
  if (convexo) return [pontos];
  const area = pontos.reduce((soma, [x, y], i) => {
    const [nx, ny] = pontos[(i + 1) % pontos.length];
    return soma + x * ny - nx * y;
  }, 0);
  const resto = area < 0 ? [...pontos].reverse() : [...pontos];
  const triangulos = [];
  while (resto.length > 3) {
    let ponta = false;
    for (let i = 0; i < resto.length; i++) {
      const a = resto[(i + resto.length - 1) % resto.length];
      const b = resto[i];
      const c = resto[(i + 1) % resto.length];
      if (versor(a, b, c) <= 0) continue;
      if (resto.some(p => p !== a && p !== b && p !== c &&
        versor(a, b, p) >= 0 && versor(b, c, p) >= 0 && versor(c, a, p) >= 0)) continue;
      triangulos.push([a, b, c]);
      resto.splice(i, 1);
      ponta = true;
      break;
    }
    if (!ponta) return [pontos];
  }
  return [...triangulos, resto];
}

async function criarPixelcore(canvas, desenho) {
  // A URL absoluta também carrega o módulo estático no servidor de desenvolvimento.
  const url = new URL('/curso/jogos/pixel-engine/pixelcore.js', location.origin).href;
  const { createRenderer, hexToLinear } = await import(/* @vite-ignore */ url);
  const motor = createRenderer(canvas, {
    width: WIDTH, height: HEIGHT, quality: 'low', autoResize: false,
    nopasses: ['gi', 'shafts'],
  });
  motor.setEnvironment({
    sky: { enabled: false },
    ambient: { near: [.61, .58, .62], far: [.46, .48, .57] },
    sun: { dir: [.52, .85], intensity: .29, color: [1, .92, .82], wrap: .62 },
    bloom: { threshold: .84, intensity: .28, radius: 4 },
    lights: { budget: 8 },
    grade: { dither: .02 },
  });
  const b = motor.batch;
  function pincel(s) {
    const depth = s?.z ?? .58;
    b.resetStyle().style({
      z: Math.max(.025, .96 - .89 * depth),
      occ: s?.occ ?? 0,
      emis: s?.emis ?? 0,
      noGI: true,
      shade: s?.flat ? 'flat' : undefined,
      ...(s?.flat ? { mat: { unlit: true } } : {}),
    });
  }
  const destino = {
    rect(x, y, w, h, c, s) { pincel(s); b.rect(x, y, w, h, c); },
    ellipse(x, y, rx, ry, c, s) { pincel(s); b.ellipse(x, y, rx, ry, 0, c); },
    poly(pontos, c, s) {
      pincel(s);
      for (const parte of poligonos(pontos)) b.poly(parte, c);
    },
    line(x, y, x2, y2, w, c, s) { pincel(s); b.line(x, y, x2, y2, w, c); },
    light(x, y, radius, intensity, color) {
      const rgb = typeof color === 'number' ? hexToLinear(color) : color;
      motor.addLight({ x, y, radius, intensity, color: rgb, kind: 'point', soft: true, gi: 0 });
    },
  };
  return {
    draw(estado, tempo) {
      if (motor.contextLost) throw new Error('Contexto gráfico interrompido.');
      motor.begin({ x: 0, y: 0 }, tempo);
      destino.rect(0, 0, WIDTH, HEIGHT, 0x151923, { z: 0, flat: true });
      desenharCena(destino, desenho, estado, tempo);
      motor.end();
    },
    dispose() { motor.dispose(); },
  };
}

export function criarPalco(palco, inicio, {
  canvas = palco.querySelector('[data-prova-canvas]'),
  reserva = palco.querySelector('[data-prova-reserva]'),
  desenho = desenhar,
} = {}) {
  const draw2d = tela2d(reserva, desenho);
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
  let motor;
  let ativo = true;
  let estado = inicio;
  let timer = 0;
  let tempo = 0;

  function apresentar(s, t) {
    if (!ativo) return;
    if (motor) {
      try {
        motor.draw(s, t);
        canvas.hidden = false;
        reserva.hidden = true;
        palco.dataset.motor = 'pixelcore';
        return;
      } catch {
        motor.dispose();
        motor = null;
      }
    }
    canvas.hidden = true;
    reserva.hidden = false;
    palco.dataset.motor = 'canvas';
    draw2d(s, t);
  }

  canvas.addEventListener('webglcontextlost', () => apresentar(estado, tempo));
  void criarPixelcore(canvas, desenho).then(renderer => {
    if (!ativo) {
      renderer.dispose();
      return;
    }
    motor = renderer;
    apresentar(estado, tempo);
  }).catch(() => {});
  apresentar(estado, tempo);

  return {
    desenhar(s) {
      estado = s;
      clearTimeout(timer);
      apresentar(s, tempo);
      // Anima apenas a transição de uma ação, com passos limitados e sem ciclo em repouso.
      if (!reduzido.matches) {
        let passos = 3;
        function transicao() {
          tempo += .085;
          apresentar(s, tempo);
          if (--passos > 0) timer = setTimeout(transicao, 85);
        }
        timer = setTimeout(transicao, 85);
      }
    },
    fechar() {
      ativo = false;
      clearTimeout(timer);
      motor?.dispose();
    },
  };
}
