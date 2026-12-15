// A sala inteira é um quadro. Os três objetos compartilham a superfície e a luz.
const wall = { z: .10 };
const fixture = { z: .23, occ: .32 };
const desk = { z: .34 };
const contact = { z: .37 };
const body = { z: .56, occ: .47 };
const side = { z: .58, occ: .44 };
const front = { z: .60, occ: .38 };
const detail = { z: .64, occ: .20 };
const signal = { z: .75, emis: .13 };
const frontFixture = { z: .79, occ: .36 };
const overlay = { z: .82, emis: .32 };

const stations = [
  { id: 'tubeclub', x: 10, y: 57, w: 148, h: 178, lamp: [86, 130], color: 0xffba70, dim: 0x74674e },
  { id: 'ia', x: 167, y: 57, w: 146, h: 178, lamp: [239, 117], color: 0xb6e3a6, dim: 0x4f7761 },
  { id: 'imperio', x: 322, y: 57, w: 150, h: 178, lamp: [397, 136], color: 0x93c9e3, dim: 0x55757c },
  { id: 'web', x: 132, y: 171, w: 60, h: 75, lamp: [164,202], color: 0xffd9a4, dim: 0x847660 },
];

function measure(index, salt) {
  const h = Math.imul(index + salt, 0x45d9f3b);
  return ((h ^ (h >>> 15)) >>> 0) % 1009;
}

function room(d) {
  d.rect(0, 0, 480, 270, 0x0f1e21, wall);
  d.poly([[0, 0], [298, 0], [356, 124], [0, 171]], 0x233b3d, wall);
  d.poly([[0, 0], [37, 0], [41, 156], [0, 168]], 0x192f33, wall);
  d.poly([[269, 0], [480, 0], [480, 147], [345, 123]], 0x1a2f36, wall);
  d.line(36, 0, 43, 149, 2, 0x3c4a45, wall);
  d.line(0, 112, 480, 96, 4, 0x142b2f, fixture);
  d.line(0, 109, 480, 93, 1, 0x44544b, fixture);
  d.line(0, 116, 480, 100, 1, 0x304249, fixture);
  for (let i = 0; i < 21; i++) {
    const x = 7 + i * 11;
    const bottom = 103 - Math.floor(i / 3);
    d.line(x, 10, x + 1, bottom, 2, 0x283f41, wall);
    d.line(x + 3, 17, x + 4, bottom - 7, 1, 0x354947, wall);
  }

  // Janela alta, veneziana e os recortes de luz do prédio em frente.
  d.poly([[316, 12], [479, 1], [479, 91], [323, 96]], 0x12252b, wall);
  d.poly([[320, 17], [475, 9], [475, 84], [326, 90]], 0x385967, wall);
  d.poly([[324, 20], [471, 13], [471, 74], [329, 81]], 0x496979, wall);
  d.poly([[329, 78], [329, 52], [351, 49], [351, 65], [366, 64], [366, 42],
    [374, 41], [374, 47], [390, 46], [390, 71], [411, 70], [411, 39], [444, 35],
    [444, 54], [471, 52], [471, 75]], 0x274550, wall);
  d.rect(370, 54, 4, 4, 0x69878b, fixture);
  d.rect(430, 45, 5, 3, 0x8d8c6d, fixture);
  d.rect(424, 57, 4, 3, 0x68848a, fixture);
  for (const [x, span] of [[330, 144], [337, 139], [338, 133]]) {
    const y = x === 330 ? 28 : x === 337 ? 39 : 52;
    d.line(x, y, x + span, y - 6, 3, 0x213a43, fixture);
    d.line(x, y + 2, x + span, y - 4, 1, 0x57747b, fixture);
  }
  d.line(393, 14, 398, 85, 4, 0x1a3038, fixture);
  d.line(327, 89, 477, 83, 3, 0x668088, fixture);
  d.line(324, 94, 480, 88, 3, 0x172d34, fixture);

  // Luminária articulada que deixa o equipamento de vídeo no lado quente da mesa.
  d.line(25, 64, 61, 24, 8, 0x19292a, fixture);
  d.line(25, 62, 61, 23, 3, 0x6d6c51, fixture);
  d.line(61, 24, 110, 51, 7, 0x1b3030, fixture);
  d.line(62, 23, 111, 50, 2, 0x798066, fixture);
  d.ellipse(61, 23, 5, 5, 0x4f6254, fixture);
  d.ellipse(61, 23, 2, 2, 0x949778, fixture);
  d.poly([[95, 40], [114, 36], [130, 47], [131, 66], [108, 74], [84, 66]], 0x6e7756, fixture);
  d.poly([[95, 40], [114, 36], [119, 42], [104, 45], [92, 61], [84, 66]], 0x9a966d, fixture);
  d.poly([[120, 43], [130, 47], [131, 65], [113, 69]], 0x444f43, fixture);
  d.poly([[84, 66], [131, 63], [124, 73], [100, 78]], 0xdeb27b, signal);
  d.line(95, 73, 121, 70, 2, 0xf5d5a2, signal);

  // A régua de tomadas e o eletroduto ficam atrás dos objetos.
  d.line(140, 89, 290, 84, 3, 0x182c2f, fixture);
  d.line(286, 83, 293, 76, 3, 0x182c2f, fixture);
  d.line(293, 76, 291, 37, 3, 0x182c2f, fixture);
  d.rect(268, 31, 34, 14, 0x16292d, fixture);
  d.rect(270, 31, 32, 11, 0x46564f, fixture);
  d.rect(278, 34, 3, 4, 0x222f30, fixture);
  d.rect(288, 34, 3, 4, 0x222f30, fixture);
  d.rect(295, 34, 3, 4, 0x718375, fixture);
}

function worktop(d) {
  d.poly([[0, 150], [322, 111], [480, 119], [480, 230], [0, 246]], 0x3e4e46, desk);
  d.poly([[0, 157], [322, 112], [480, 120], [480, 140], [0, 186]], 0x354746, desk);
  d.poly([[0, 155], [157, 135], [219, 239], [0, 246]], 0x515347, desk);
  d.poly([[0, 183], [96, 164], [164, 237], [26, 244], [0, 237]], 0x665c45, desk);
  d.poly([[149, 141], [271, 121], [401, 231], [224, 238]], 0x4c5e50, desk);
  d.poly([[318, 121], [477, 121], [480, 217], [405, 224]], 0x3d5760, desk);
  d.poly([[0, 217], [478, 202], [480, 231], [0, 246]], 0x364944, desk);

  for (let i = 0; i < 146; i++) {
    const x = measure(i, 37) % 480;
    const first = x <= 322 ? Math.round(159 - x * .119) : 121 + Math.floor((x - 322) / 20);
    const y = first + measure(i, 38) % (228 - first);
    const span = 2 + measure(i, 90) % 27;
    const color = i % 5 === 0 ? 0x586259 : x < 160 ? 0x5b5545 : 0x485a53;
    d.line(x, y, Math.min(479, x + span), y - Math.round(span / 26), 1, color, desk);
  }
  for (const [left, right] of [[173, 126], [196, 160], [220, 197]]) {
    d.line(0, left, 480, right, 1, 0x35453f, desk);
    d.line(0, left + 1, 480, right + 1, 1, 0x536058, desk);
  }
  d.poly([[0, 244], [480, 228], [480, 264], [0, 270]], 0x212e2d, fixture);
  d.poly([[0, 244], [480, 228], [480, 238], [0, 255]], 0x3a4440, fixture);
  d.line(0, 244, 479, 228, 2, 0x8b7d5c, front);
  d.line(0, 249, 479, 233, 2, 0x46544c, body);
  d.line(0, 256, 479, 242, 2, 0x18292a, fixture);
}

function stationMarker(d, station, on) {
  const center = station.x + Math.round(station.w / 2);
  const y = station.id === 'web' ? 249 : 239 - Math.round(center / 37);
  d.poly([[center - 28, y], [center + 28, y - 2], [center + 26, y + 3], [center - 27, y + 5]],
    0x213334, body);
  d.line(center - 26, y + 1, center + 27, y - 1, on ? 3 : 1, on ? station.color : station.dim,
    on ? overlay : detail);
  if (on) {
    d.rect(center - 2, y - 4, 4, 2, station.color, overlay);
    d.light(...station.lamp, 94, .37, station.color);
    d.light(center, y, 34, .18, station.color);
  }
}

function camera(d, gravando) {
  d.poly([[24, 152], [108, 146], [148, 167], [126, 186], [21, 178]], 0x3d4136, contact);
  d.poly([[32, 107], [93, 98], [113, 110], [112, 151], [87, 163], [29, 154]], 0x252f2f, body);
  d.poly([[32, 107], [93, 98], [113, 110], [91, 117], [29, 115]], 0x737762, body);
  d.poly([[30, 115], [90, 117], [85, 160], [29, 153]], 0x424b42, front);
  d.poly([[94, 115], [113, 110], [112, 151], [87, 163]], 0x253f3b, side);
  d.line(32, 120, 87, 122, 1, 0x8e8d6a, detail);
  d.poly([[35, 125], [71, 127], [70, 147], [34, 144]], 0x232f2e, detail);
  d.poly([[36, 128], [69, 130], [68, 143], [36, 141]], 0x6d7865, detail);
  d.poly([[37, 129], [53, 131], [56, 142], [36, 141]], 0x87917a, detail);
  d.line(38, 140, 65, 142, 1, 0xa7a78a, detail);
  for (let i = 0; i < 6; i++) {
    d.line(76, 128 + i * 3, 82, 128 + i * 3, 1, 0x788072, detail);
  }
  d.rect(34, 115, 5, 3, gravando ? 0xff7062 : 0x98614f, signal);
  if (gravando) {
    d.ellipse(64, 135, 3, 3, 0xff6656, overlay);
    d.line(39, 132, 49, 132, 1, 0xe5d5a7, overlay);
    d.line(39, 132, 39, 137, 1, 0xe5d5a7, overlay);
  }

  d.poly([[45, 96], [52, 83], [86, 79], [104, 86], [101, 95], [92, 98], [84, 89], [59, 91], [55, 98]], 0x263836, body);
  d.line(53, 84, 86, 80, 2, 0x8d8c6a, detail);
  d.line(95, 84, 102, 88, 2, 0x647363, detail);
  d.poly([[28, 103], [18, 99], [15, 91], [16, 85], [35, 87], [39, 99], [39, 108]], 0x516161, side);
  d.poly([[15, 90], [31, 91], [33, 101], [17, 99]], 0x263b3a, detail);
  d.line(17, 91, 30, 93, 2, 0x7c8f7a, detail);

  d.ellipse(108, 138, 29, 29, 0x172a2b, front);
  d.ellipse(115, 138, 27, 27, 0x293e3b, detail);
  d.ellipse(116, 137, 22, 22, 0x819783, detail);
  d.ellipse(117, 138, 20, 20, 0x243735, frontFixture);
  d.ellipse(117, 138, 17, 17, 0x172d32, frontFixture);
  d.ellipse(118, 138, 12, 13, 0x3b6777, frontFixture);
  d.ellipse(120, 141, 8, 9, 0x244d63, frontFixture);
  d.ellipse(116, 135, 6, 5, 0x719da6, frontFixture);
  d.ellipse(119, 138, 3, 4, 0x14333b, frontFixture);
  d.poly([[109, 127], [122, 124], [127, 127], [116, 131]], 0x8eb7ab, signal);
  d.line(127, 150, 132, 144, 2, 0xb69567, frontFixture);
  d.line(102, 123, 108, 119, 2, 0xcebe84, detail);
}

function slate(d) {
  const board = { z: .82, occ: .42 };
  const marking = { z: .84 };
  d.poly([[18, 206], [98, 195], [120, 214], [53, 224], [16, 216]], 0x363c32, contact);
  d.poly([[20, 176], [91, 180], [97, 210], [22, 208]], 0x202f2d, board);
  d.poly([[22, 179], [89, 182], [93, 207], [24, 206]], 0x46524a, marking);
  d.line(25, 182, 88, 184, 2, 0xb7ac84, marking);
  d.line(29, 193, 87, 196, 1, 0xa19b7d, marking);
  d.line(29, 199, 88, 202, 1, 0xa19b7d, marking);
  d.line(56, 193, 57, 200, 1, 0xa19b7d, marking);
  d.line(69, 195, 71, 200, 1, 0xa19b7d, marking);
  d.poly([[25, 167], [87, 146], [92, 153], [30, 175]], 0x293532, board);
  d.poly([[24, 168], [87, 146], [90, 151], [27, 174]], 0xbeb59a, marking);
  d.poly([[32, 165], [39, 163], [45, 168], [38, 170]], 0x3d4a44, marking);
  d.poly([[46, 160], [53, 158], [59, 163], [51, 165]], 0x3d4a44, marking);
  d.poly([[60, 155], [67, 153], [73, 158], [65, 160]], 0x3d4a44, marking);
  d.poly([[74, 150], [81, 148], [86, 153], [78, 155]], 0x3d4a44, marking);
  d.ellipse(27, 174, 4, 4, 0x655e4b, marking);
  d.ellipse(27, 174, 2, 2, 0xe0bf86, marking);

  // Três fotogramas da prova, com as perfurações dos dois lados.
  d.poly([[111, 179], [150, 183], [139, 219], [104, 216]], 0x233338, frontFixture);
  d.poly([[115, 185], [143, 187], [140, 195], [113, 194]], 0x846548, frontFixture);
  d.poly([[112, 195], [139, 197], [136, 205], [110, 203]], 0xaa8354, frontFixture);
  d.poly([[109, 204], [135, 206], [132, 214], [108, 213]], 0xab8e5e, frontFixture);
  d.line(118, 188, 137, 188, 1, 0xd0af74, overlay);
  d.line(116, 197, 123, 201, 1, 0xedd193, overlay);
  d.line(124, 201, 134, 198, 1, 0xedd193, overlay);
  d.line(112, 208, 131, 209, 1, 0xe5c98a, overlay);
  for (let i = 0; i < 6; i++) {
    d.rect(111 - i, 183 + i * 5, 2, 2, 0xb69862, overlay);
    d.rect(145 - i, 185 + i * 5, 2, 2, 0xb69862, overlay);
  }
}

function terminal(d, testado) {
  d.poly([[179, 148], [284, 146], [310, 171], [301, 204], [198, 212], [162, 199]], 0x2a413a, contact);
  d.poly([[184, 81], [209, 67], [291, 70], [306, 84], [301, 159], [280, 170], [177, 164]], 0x4a5d51, body);
  d.poly([[184, 81], [209, 67], [291, 70], [306, 84], [285, 91]], 0x828c71, body);
  d.poly([[288, 88], [306, 84], [301, 159], [281, 167]], 0x475951, side);
  d.poly([[179, 87], [287, 88], [282, 167], [174, 162]], 0x8a947c, front);
  d.poly([[181, 89], [285, 90], [284, 96], [179, 97]], 0xb3b498, front);
  d.poly([[184, 97], [281, 97], [279, 151], [182, 149]], 0x3a5149, detail);
  d.poly([[188, 100], [278, 100], [275, 147], [185, 146]], 0x182f34, detail);
  d.poly([[193, 103], [274, 103], [272, 144], [189, 143]], 0x294746, detail);
  d.line(193, 104, 272, 104, 1, 0x7ca78a, detail);
  d.line(190, 143, 271, 145, 1, 0x50756a, detail);

  // A tarefa e a revisão vivem na tela do terminal.
  d.line(197, 111, 202, 113, 2, 0xb8e0ad, signal);
  d.line(202, 113, 197, 116, 2, 0xb8e0ad, signal);
  d.rect(208, 112, 29, 3, 0x94c29e, signal);
  d.rect(197, 122, 23, 2, 0xb08272, signal);
  d.rect(225, 122, 11, 2, 0x57735f, signal);
  d.rect(197, 128, 37, 2, 0x94b37c, signal);
  d.rect(197, 134, 29, 2, 0x94b37c, signal);
  d.rect(230, 134, 10, 2, 0x688c74, signal);
  d.line(245, 109, 244, 139, 1, 0x5f8271, signal);
  d.poly([[249, 116], [267, 116], [267, 134], [249, 134]], 0x406d52, signal);
  if (testado) {
    d.line(252, 125, 256, 130, 2, 0xd6ffae, overlay);
    d.line(256, 130, 264, 120, 2, 0xd6ffae, overlay);
    d.rect(196, 127, 43, 5, 0x578368, signal);
    d.rect(198, 128, 36, 2, 0xc4df9e, overlay);
  } else {
    d.rect(252, 124, 12, 2, 0x8fa984, overlay);
  }

  d.line(181, 155, 276, 159, 1, 0xafa98c, detail);
  d.rect(185, 154, 7, 3, 0xc1d297, signal);
  for (let i = 0; i < 6; i++) {
    d.line(253 + i * 3, 156, 253 + i * 3, 160, 1, 0x637764, detail);
    d.line(292, 100 + i * 4, 301, 98 + i * 4, 1, 0x738171, detail);
  }
  d.rect(200, 165, 62, 12, 0x3f574a, body);
  d.line(199, 174, 264, 176, 3, 0x213831, side);
}

function keyboard(d) {
  d.poly([[178, 176], [275, 178], [294, 197], [285, 204], [166, 200]], 0x273d36, body);
  d.poly([[178, 176], [275, 178], [291, 194], [168, 195]], 0x708573, front);
  d.poly([[178, 179], [272, 181], [285, 192], [173, 192]], 0x334f45, detail);
  for (let row = 0; row < 3; row++) {
    const y = 180 + row * 4;
    for (let col = 0; col < 15; col++) {
      const x = 179 + col * 6 + Math.floor(row * (col - 7) / 5);
      d.rect(x, y, 3 + (col % 5 === 1 ? 1 : 0), 2, row === 2 ? 0x819684 : 0xa3a182, detail);
    }
  }
  d.rect(207, 190, 34, 2, 0xb5b096, detail);
  d.line(169, 197, 286, 198, 1, 0x536f60, detail);

  d.poly([[207, 212], [268, 199], [298, 216], [275, 231], [223, 234]], 0x273d34, contact);
  d.poly([[203, 212], [269, 199], [294, 214], [272, 230], [218, 232]], 0xc5b78a, frontFixture);
  d.line(208, 213, 269, 201, 2, 0xe1cca0, overlay);
  d.line(215, 217, 266, 206, 1, 0x7e8465, overlay);
  d.line(221, 223, 251, 217, 1, 0x7e8465, overlay);
  d.line(264, 218, 270, 221, 2, 0x537a61, overlay);
  d.line(270, 221, 278, 212, 2, 0x537a61, overlay);
}

function editDisplay(d, editando) {
  d.poly([[330, 147], [460, 150], [479, 186], [445, 192], [318, 179]], 0x2e4244, contact);
  d.poly([[333, 77], [447, 69], [469, 77], [474, 159], [453, 176], [325, 174], [324, 87]], 0x203a43, body);
  d.poly([[333, 77], [447, 69], [469, 77], [455, 82], [324, 87]], 0x607d84, side);
  d.poly([[455, 82], [469, 77], [474, 159], [456, 173]], 0x1a3038, side);
  d.poly([[329, 84], [454, 79], [459, 168], [327, 169]], 0x465e64, front);
  d.poly([[335, 88], [448, 84], [453, 160], [332, 162]], 0x132a35, detail);
  d.poly([[339, 93], [445, 89], [449, 155], [335, 156]], 0x253d49, detail);
  d.line(339, 93, 445, 89, 1, 0x8a9f9d, detail);

  // Dois planos da mesma demonstração, seguidos por imagem, locução e áudio.
  d.rect(340, 96, 31, 23, 0x527271, signal);
  d.rect(375, 95, 28, 23, 0x3f5a66, signal);
  d.poly([[340, 116], [349, 112], [365, 113], [371, 119], [340, 119]], 0x7a927b, signal);
  d.poly([[351, 105], [354, 99], [358, 106], [357, 110], [353, 111]], 0xb2d6c0, overlay);
  d.rect(375, 114, 28, 4, 0x4d7773, signal);
  d.poly([[386, 106], [390, 100], [394, 106], [393, 110], [388, 111]], 0x95c5bd, overlay);
  for (let i = 0; i < 4; i++) d.rect(407, 96 + i * 6, 18 + (i % 2) * 10, 2, 0x7c8d87, signal);

  d.rect(337, 121, 110, 33, 0x172d35, detail);
  d.rect(340, 124, 32, 7, 0x779887, signal);
  d.rect(374, 124, 35, 7, 0x4e8197, signal);
  d.rect(411, 124, 30, 7, 0x779887, signal);
  d.rect(342, 134, 24, 6, 0xbd956a, signal);
  d.rect(371, 134, 38, 6, 0xbd956a, signal);
  d.rect(414, 134, 22, 6, 0xbd956a, signal);
  d.rect(340, 143, 100, 8, 0x355d68, signal);
  for (let i = 0; i < 48; i++) {
    const h = 2 + measure(i, 7) % 6;
    d.rect(341 + i * 2, 147 - Math.floor(h / 2), 1, h, 0x8dc1c3, overlay);
  }
  const cursor = editando ? 385 : 409;
  d.rect(cursor, 120, 2, 33, 0xe5b468, overlay);
  d.rect(cursor - 2, 120, 6, 3, 0xe5b468, overlay);
  if (editando) {
    d.line(374, 94, 403, 94, 2, 0xe5b468, overlay);
    d.line(374, 119, 403, 119, 2, 0xe5b468, overlay);
  }
  d.rect(442, 164, 6, 2, 0x81bdba, signal);
  d.poly([[383, 167], [407, 167], [409, 181], [382, 181]], 0x2e4950, body);
  d.poly([[365, 179], [417, 178], [428, 183], [369, 185]], 0x495f65, detail);
}

function mixer(d) {
  d.poly([[331, 193], [435, 191], [459, 215], [436, 228], [314, 224]], 0x354948, contact);
  d.poly([[333, 185], [431, 182], [453, 213], [441, 220], [319, 222], [316, 213]], 0x1d363a, frontFixture);
  d.poly([[334, 185], [431, 182], [451, 211], [317, 214]], 0x50666b, frontFixture);
  d.line(333, 186, 431, 183, 1, 0x889c95, overlay);
  d.line(320, 215, 448, 212, 2, 0x38565b, overlay);
  for (let i = 0; i < 8; i++) {
    const x = 329 + i * 15;
    const y = 189 + i % 3;
    const xf = x + i - 3;
    d.line(x, 192, xf, 208, 3, 0x253f46, overlay);
    d.ellipse(x, 188 - Math.floor(i / 4), 2, 2, i > 4 ? 0xbb9973 : 0x97bab0, overlay);
    const top = y + 5 + (measure(i, 93) % 10);
    const knob = x + Math.round((xf - x) * ((top - 192) / 16));
    d.rect(knob - 3, top, 7, 3, i === 4 ? 0xe9bd7f : 0xa0b3a3, overlay);
  }
  d.line(422, 220, 441, 226, 2, 0x243a41, frontFixture);
  d.line(441, 226, 463, 225, 2, 0x243a41, frontFixture);
  d.line(463, 225, 475, 216, 2, 0x243a41, frontFixture);
  d.line(475, 216, 473, 204, 2, 0x243a41, frontFixture);
  d.line(473, 204, 466, 200, 2, 0x243a41, frontFixture);
}

function celular(d, aberto) {
  const envio = { z:.87, occ:.25 }, vidro = {z:.89, emis:.13};
  d.poly([[129,234],[172,240],[192,232],[175,218]],0x263338,envio);
  d.poly([[141,174],[178,170],[184,173],[188,232],[149,239],[143,236]],0x162a30,envio);
  d.poly([[143,174],[179,172],[184,230],[147,235]],0x748387,envio);
  d.poly([[146,179],[177,177],[181,225],[150,229]],aberto?0xf0d1a4:0xc4c4ab,vidro);
  d.poly([[147,180],[177,178],[177,185],[148,187]],0x456873,vidro);
  d.line(153,194,173,192,3,0x436574,vidro);
  d.line(153,199,169,197,2,0x846856,vidro);
  d.poly([[153,207],[174,204],[175,215],[154,218]],aberto?0x997c4d:0x63838a,vidro);
  d.line(159,231,168,230,1,0xd9d5bb,vidro);
  if (aberto) d.light(160,201,38,.25,0xffcc8d);
}

export function quadroAbertura(trilha = null) {
  const commands = [];
  const lights = [];
  const d = {
    rect(...args) { commands.push(['rect', ...args]); },
    ellipse(...args) { commands.push(['ellipse', ...args]); },
    poly(...args) { commands.push(['poly', ...args]); },
    line(...args) { commands.push(['line', ...args]); },
    light(...args) { lights.push(args); },
  };

  room(d);
  worktop(d);
  camera(d, trilha === 'tubeclub');
  slate(d);
  terminal(d, trilha === 'ia');
  keyboard(d);
  editDisplay(d, trilha === 'imperio');
  mixer(d);
  celular(d, trilha === 'web');
  d.light(104, 78, 126, .31, 0xffbb79);
  d.light(231, 120, 105, .17, 0xa8d0a3);
  d.light(431, 57, 148, .26, 0x8eb8d8);
  for (const station of stations) stationMarker(d, station, station.id === trilha);
  return { commands, lights };
}

export { stations as estacoesAbertura };
