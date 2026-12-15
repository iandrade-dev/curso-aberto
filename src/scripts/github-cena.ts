import { praca } from './cinema-cena';
import { retrato } from './nina';

// O projetor da praça exibe o percurso de um projeto da Nina.
export function cabine() {
  const palco = document.createElement('canvas');
  palco.width = 360;
  palco.height = 144;
  const rosto = document.createElement('canvas');
  rosto.width = rosto.height = 14;
  return (tela: HTMLCanvasElement, t: number, passo: number, ativo: boolean, idade: number) => {
    praca(palco, t, true);
    const c = palco.getContext('2d')!;
    c.imageSmoothingEnabled = false;
    const noite = '#10234a',
      azul = '#6cb8ff',
      papel = '#fff4cf',
      ouro = '#ffb756',
      verde = '#59e1bb';
    function r(x: number, y: number, w: number, h: number, cor: string) {
      c.fillStyle = cor;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    }
    c.save();
    c.translate(106, 39);
    c.beginPath();
    c.rect(0, 0, 144, 58);
    c.clip();
    r(0, 0, 144, 58, '#193963');
    for (let i = 0; i < 18; i++) r((i * 47 + 2 * t) % 144, (i * 13) % 58, 2, 2, i % 3 ? '#356096' : azul);
    const p = Math.min(1, idade / 1.25),
      voo = Math.sin(Math.PI * p);
    const y = Math.round(2 * Math.sin(t * 3));
    function ficha(x: number) {
      r(x, 10, 48, 39, noite);
      r(x + 2, 12, 44, 35, papel);
      retrato(rosto, t);
      c.drawImage(rosto, x + 12, 14, 24, 24);
      r(x + 9, 40, 30, 4, azul);
    }
    function visto(x: number, top: number) {
      for (let i = 0; i < 4; i++) r(x + i * 2, top + i * 2, 4, 4, verde);
      for (let i = 0; i < 8; i++) r(x + 6 + i * 2, top + 6 - i * 2, 4, 4, verde);
    }
    function folha(x: number, top: number) {
      r(x, top, 29, 34, noite);
      r(x + 2, top + 2, 25, 30, papel);
      r(x + 5, top + 6, 13, 4, '#ed7d69');
      for (let i = 0; i < 3; i++) r(x + 5, top + 14 + i * 5, 19 - i * 3, 2, '#4275aa');
    }
    if (passo === 0) {
      const x = Math.round(13 - 62 * (1 - p) ** 3);
      ficha(x);
      for (let j = 0; j < 3; j++) r(73, 16 + 11 * j, Math.round((50 - j * 8) * p), 5, j ? azul : papel);
      if (ativo) visto(115, 38 + y);
    } else if (passo === 1) {
      ficha(9);
      const x = Math.round(5 + 80 * p),
        top = Math.round(21 - 18 * voo + y);
      if (ativo) folha(x + 6, Math.round(top - 12 * p));
      r(x, top, 42, 27, ouro);
      for (let i = 0; i < 7; i++) r(x + i * 3, top + i * 2, 42 - i * 6, 3, papel);
      if (ativo) visto(x + 10, top + 13);
    } else if (passo === 2) {
      r(44, 19, 54, 30, '#dd774e');
      r(44, 14, 22, 6, ouro);
      if (ativo) folha(Math.round(4 + 53 * p), Math.round(11 - 16 * voo + y));
      r(40, 28, 62, 21, ouro);
      r(40, 28, 62, 3, papel);
      r(64, 36, 14, 5, '#df774d');
    } else {
      r(11, 6, 122, 42, noite);
      r(14, 9, 116, 36, '#315986');
      r(65, 48, 14, 5, azul);
      r(53, 53, 38, 3, azul);
      folha(Math.round(18 + 14 * (1 - p)), 10);
      if (ativo) {
        r(54, 15, Math.round(61 * p), 4, papel);
        r(54, 23, Math.round(45 * p), 3, azul);
        visto(91, 33 + y);
      } else for (let i = 0; i < 4; i++) r(55, 14 + i * 8, Math.round((54 - i * 5) * p), 4, azul);
    }
    c.restore();
    const out = tela.getContext('2d')!;
    out.imageSmoothingEnabled = false;
    out.drawImage(palco, 58, 8, 240, 132, 0, 0, 480, 264);
  };
}
