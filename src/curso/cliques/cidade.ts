import { baia } from '../baia';
import { criarPalco } from '../prova-palco.mjs';

export type Cena =
  | { tipo: 'estreia' }
  | { tipo: 'caminhos'; dentro: number; fora: number; separar: boolean }
  | {
      tipo: 'amostras';
      esquerda: number;
      direita: number;
      filme?: 'ponte' | 'torre';
      parte?: number;
      anterior?: number;
      tema?: 'horta' | 'cinema' | 'radio';
    }
  | { tipo: 'mistura'; nav: number; anterior: number; total: number; porLote: [number, number] };

type Motor = {
  text(x: number, y: number, text: string, cor: number, escala: number): void;
  rect(x: number, y: number, w: number, h: number, cor: number, estilo: { flat: boolean }): void;
};
type Quadro = { cena: Cena; instante: number; progresso: number };
const azul = 0x71bdff,
  ouro = 0xffc875,
  tinta = 0x081531,
  claro = 0xffedbb;

// Cenário comum da oficina. A câmera enquadra dois monitores sobre a mesma bancada.
function pintar(g: Motor, { cena, instante, progresso }: Quadro) {
  const estilo = { flat: true };
  const r = (x: number, y: number, w: number, h: number, cor: number) =>
    g.rect(Math.round(x) * 2, Math.round(y) * 2, w * 2, h * 2, cor, estilo);
  const t = Math.floor(instante / 130);
  const acender = baia(r, t);
  // Luz quente nos cantos, carcaça, pés e reflexo na madeira.
  const placa = (x: number, y: number, w: number, h: number, cor: number) => {
    r(x + 4, y + h - 1, w - 8, 6, tinta);
    r(x + 6, y + h, w - 12, 2, 0x744958);
    r(x - 2, y + 2, w + 4, h - 4, tinta);
    r(x, y, w, h, 0x587a9b);
    r(x, y + 1, w, h - 2, 0x243d63);
    r(x + 2, y + 3, w - 4, h - 6, tinta);
    r(x + 6, y, w - 12, 1, cor);
    r(x + w - 9, y + h - 2, 4, 1, cor);
  };
  function centro(x: number, y: number, label: string, cor: number, size = 2) {
    g.text(Math.round(2 * x - label.length * size * 3), y * 2, label, cor, size);
  }
  function play(x: number, y: number, cor: number) {
    r(x, y, 1, 5, cor);
    r(x + 1, y + 1, 2, 3, cor);
    r(x + 3, y + 2, 1, 1, cor);
  }
  function cartaz(x: number, y: number) {
    r(x, y, 52, 33, 0x264579);
    r(x, y + 14, 52, 13, 0x487faa);
    r(x, y + 22, 52, 7, 0xe69779);
    r(x + 6, y + 6, 8, 6, claro);
    r(x + 7, y + 5, 6, 8, claro);
    for (let j = 0; j < 4; j++) {
      const a = x + 11 + j * 3,
        b = y + 24 - j * 6;
      r(a, b, 32 - j * 6, 6, 0x9e5560);
      r(a, b, 24 - j * 5, 5, claro);
      r(a - 1, b - 1, 34 - j * 6, 1, ouro);
      for (let k = 0; k < 4 - j; k++) r(a + 1 + k * 6, b + 1, 4, 3, 0x67496a);
    }
    r(x + 28, y + 1, 1, 5, claro);
    r(x + 29, y + 1, 6, 3, 0xf77568);
    r(x + 40, y + 24, 11, 8, tinta);
    play(x + 44, y + 25, claro);
  }
  if (cena.tipo === 'estreia') {
    // As duas maquetes da mesa ganham escala na baía depois de fechar a edição.
    const tempo = instante / 1000;
    const soltar = (inicio: number) => Math.min(1, Math.max(0, (tempo - inicio) * 1.7));
    const pouso = (inicio: number) => Math.round(-135 * (1 - soltar(inicio)) ** 3);
    for (let i = 0; i < 2; i++) {
      const x = 26 + i * 77,
        y = pouso(0.3 + i * 0.22);
      r(x - 5, 105 + y, 21, 6, 0xc78d6e);
      r(x - 3, 104 + y, 17, 3, claro);
      for (const a of [x, x + 7]) {
        r(a, 58 + y, 5, 47, 0xbb7464);
        r(a, 58 + y, 3, 47, claro);
        r(a - 1, 57 + y, 7, 3, ouro);
        r(a, 54 + y, 4, 3, claro);
      }
      r(x, 65 + y, 12, 3, ouro);
    }
    for (let i = 0; i < 144; i++) {
      const y = pouso(0.6 + i * 0.004);
      r(i, 89 + y, 1, 5, 0xa25751);
      r(i, 89 + y, 1, 2, claro);
      const arco =
        i < 31
          ? 60 + (31 - i) * 0.88
          : i > 108
            ? 60 + (i - 108) * 0.7
            : 60 + 22 * Math.sin(((i - 31) * Math.PI) / 77);
      if (i % 6 === 0) r(i, arco + y, 1, Math.max(1, 90 - arco), 0xffc994);
      r(i, arco + y, 1, 2, claro);
      if (i % 6 === 0 && tempo > 2 + i * 0.009) acender(i, 88);
    }
    r(133, 111, 107, 16, 0x673c58);
    r(131, 108, 109, 5, 0xed996c);
    for (let i = 0; i < 5; i++) {
      const x = 140 + i * 6,
        y = 95 - i * 13 + pouso(0.85 + i * 0.24),
        w = 83 - 12 * i;
      r(x, y, w, 13, 0xc48068);
      r(x, y, w * 0.7, 13, claro);
      r(x - 2, y - 1, w + 4, 3, 0xffda84);
      r(x - 2, y - 2, w + 4, 1, 0xfff7d4);
      r(x, y + 2, w, 2, 0xeaac74);
      for (let j = 0; j < 7 - i; j++) {
        const a = x + 4 + j * 11;
        r(a, y + 5, 7, 8, 0x512e47);
        r(a + 1, y + 4, 5, 1, 0x512e47);
        if (tempo > 2.65 + i * 0.21 + j * 0.06) {
          r(a + 2, y + 6, 4, 7, ouro);
          r(a + 2, y + 6, 2, 7, claro);
        }
      }
    }
    if (tempo > 2.25) {
      r(179, 26, 1, 16, claro);
      for (let i = 0; i < 17; i++)
        r(180 + i, 26 + Math.sin(i * 0.32 - t * 0.5) * 1.7, 1, 8 - i * 0.17, 0xff756a);
    }
    // O avião atravessa a ponte e sobe ao ganhar o vento junto à torre.
    const u = ((tempo + 3) % 10) / 10;
    const px = u * 300 - 32,
      py = 61 - 30 * u + Math.sin(u * 9) * 14;
    for (let i = 0; i < 23; i++) {
      const largura = (23 - i) * 0.32;
      r(px + i, py - largura, 1, largura + 1, 0xfff9dd);
      r(px + i, py + 1, 1, largura * 0.72, 0x83c2ff);
      if (i > 7) r(px + i, py + (22 - i) * 0.18, 1, 1, 0x375487);
    }
    for (let j = 0; j < 12; j++) {
      const a = px - j * 4 - 5;
      r(a, py + Math.sin(t * 0.5 - j * 0.6) * 3, 2, 1, j % 2 ? claro : azul);
    }
    return;
  }
  if (cena.tipo === 'caminhos') {
    const separar = cena.separar;
    const externo = separar ? 0x99adc9 : ouro;
    placa(9, 24, 93, 61, azul);
    placa(138, 24, 93, 61, externo);
    centro(55, 30, 'YOUTUBE', azul, 3);
    centro(184, 30, 'ESCOLA', externo, 3);
    cartaz(29, 44);
    // Um link num boletim. A seta segue o caminho selecionado até o contador.
    r(154, 44, 61, 33, 0xe6e5d5);
    r(158, 48, 17, 15, 0x739abc);
    r(160, 54, 13, 8, 0xa35356);
    r(165, 56, 3, 6, tinta);
    for (let j = 0; j < 3; j++) r(178, 49 + j * 5, 31 - j * 3, 2, 0x738096);
    r(159, 68, 50, 2, 0x196497);
    r(159, 71, 50, 1, 0x196497);
    for (const [x, n, cor] of [
      [55, cena.dentro, azul],
      [184, cena.fora, externo],
    ]) {
      const isolado = separar && x === 184;
      const destino = isolado ? 184 : 120;
      const y = isolado ? 92 + progresso * 11 : 92;
      r(x - 1, 85, 2, 8, cor);
      r(Math.min(x, destino), 91, Math.abs(destino - x) + 1, 2, cor);
      if (!isolado) {
        const pos = x + (destino - x) * ((t % 14) / 14);
        r(pos - 3, 89, 6, 6, cor);
        play(pos - 2, 90, tinta);
      } else r(x - 1, 92, 2, y - 92, externo);
      centro(x + (x === 55 ? -23 : 23), 89, String(n), cor, 2);
    }
    r(119, 92, 2, 10, azul);
    placa(83, 100, 74, 21, azul);
    centro(120, 105, String(cena.dentro + (separar ? 0 : cena.fora)), claro, 3);
    if (separar) {
      placa(154, 100, 60, 21, externo);
      centro(184, 106, 'FORA', externo);
    }
    return;
  }
  if (cena.tipo === 'amostras') {
    const cor =
      cena.tema === 'horta'
        ? 0x80ecc3
        : cena.tema === 'radio'
          ? 0xffa893
          : cena.tema === 'cinema'
            ? 0xe5a1ef
            : azul;
    for (const lado of [0, 1]) {
      const x = lado ? 132 : 8;
      const acesas = lado ? cena.direita : cena.esquerda;
      const etiqueta = cena.filme ? (lado ? 'PESQUISA' : 'NAVEGACAO') : lado ? 'DEPOIS' : 'ANTES';
      placa(x, 16, 100, 106, cor);
      centro(x + 50, 21, etiqueta, cor, 2);
      for (let i = 0; i < 100; i++) {
        const a = x + 6 + (i % 10) * 9,
          b = 33 + Math.floor(i / 10) * 8;
        const ativa = i < acesas && (cena.anterior !== undefined || i < progresso * 13);
        r(a, b, 7, 6, ativa ? ouro : 0x28476d);
        r(a, b, 7, 1, ativa ? claro : 0x426185);
        if (ativa) play(a + 2, b + 1, tinta);
      }
      r(x + 6, 114, 88, 3, 0x28476d);
      if (cena.filme) {
        const atual = cena.parte!;
        const antes = cena.anterior ?? 0;
        const parcela = antes + (atual - antes) * progresso;
        const parte = lado ? 1 - parcela : parcela;
        r(x + 6, 114, 88 * parte, 3, cor);
      } else r(x + 6, 114, (88 * acesas) / 100, 3, ouro);
    }
    return;
  }
  // As duas medidas compartilham a escala entre as linhas de cada par.
  const nav = cena.anterior + (cena.nav - cena.anterior) * (1 - (1 - progresso) ** 3);
  const q = [nav, cena.total - nav];
  placa(7, 27, 226, 94, azul);
  cartaz(16, 48);
  centro(42, 88, 'TORRE', claro, 2);
  centro(42, 99, 'FIXA', ouro, 2);
  for (const i of [0, 1]) {
    const y = 35 + i * 40,
      cor = i ? ouro : azul;
    g.text(156, 2 * y, i ? 'PESQUISA' : 'NAVEGACAO', cor, 2);
    const views = Math.round(q[i] * cena.porLote[i]);
    g.text(413, 2 * y, String(views), claro, 2);
    // Linha longa representa impressões. A segunda registra o rendimento por origem.
    r(78, y + 11, 144, 8, 0x274567);
    r(78, y + 11, Math.round((144 * q[i]) / cena.total), 8, cor);
    for (let j = 1; j < cena.total; j++) r(78 + (144 * j) / cena.total, y + 11, 1, 8, tinta);
    r(78, y + 23, 144, 6, 0x274567);
    r(78, y + 23, Math.round((144 * views) / (cena.total * cena.porLote[0])), 6, claro);
    play(71, y + 23, claro);
  }
}

// Reutiliza o motor do curso e a alternativa 2D. Uma transição curta não bloqueia o próximo gesto.
export function montarCidade(palco: HTMLElement) {
  const inicio: Cena = { tipo: 'caminhos', dentro: 115, fora: 85, separar: false };
  let cena: Cena = inicio;
  let animar = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let instante = 0,
    ultimo = 0,
    passo = 1,
    frame = 0;
  const motor = criarPalco(
    palco,
    { cena, instante, progresso: passo },
    {
      canvas: palco.querySelector('[data-cidade]'),
      reserva: palco.querySelector('[data-reserva]'),
      desenho: pintar,
    },
  );
  function desenhar() {
    motor.desenhar({ cena, instante, progresso: passo });
  }
  function atualizar(agora: number) {
    if (!animar || palco.hidden || document.hidden) return;
    const delta = agora - ultimo;
    const estreia = cena.tipo === 'estreia';
    if (delta >= (estreia ? 50 : passo === 1 ? 190 : 42)) {
      ultimo = agora;
      instante += Math.min(delta, 200);
      passo = Math.min(1, passo + 0.085);
      desenhar();
    }
    frame = requestAnimationFrame(atualizar);
  }
  function mostrar(nova: Cena, movimento: boolean) {
    cancelAnimationFrame(frame);
    animar = movimento;
    if (nova.tipo === 'estreia') instante = movimento ? 0 : 12000;
    if (nova.tipo === 'amostras' && nova.filme && cena.tipo === 'amostras' && cena.filme)
      nova.anterior = cena.parte;
    cena = nova;
    passo =
      movimento &&
      (nova.tipo === 'amostras' ||
        (nova.tipo === 'mistura' && nova.nav !== nova.anterior) ||
        (nova.tipo === 'caminhos' && nova.separar && !palco.hidden))
        ? 0
        : 1;
    ultimo = performance.now();
    desenhar();
    if (animar) frame = requestAnimationFrame(atualizar);
  }
  function pausar() {
    cancelAnimationFrame(frame);
  }
  return {
    mostrar,
    pausar,
    fechar() {
      pausar();
      motor.fechar();
    },
  };
}
