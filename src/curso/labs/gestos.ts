// O toque e o teclado alteram os mesmos controles nativos, inclusive em movimento reduzido.
export function ligarGestos(id: string, imagem: HTMLElement, campos: HTMLElement) {
  const grupos = Array.from(campos.children);
  const acao = (grupo: number, index: number) => grupos[grupo].querySelectorAll('button')[index].click();
  const mover = (i: number, n: number) => {
    const input = grupos[i].querySelector('input')!;
    input.value = String(Math.round(n));
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const deslizar = (descricao: string, eixo: 'x' | 'y', agir: (x: number, y: number) => void) => {
    const aviso = document.createElement('small');
    aviso.className = 'toque';
    aviso.textContent = descricao;
    imagem.after(aviso);
    imagem.style.cursor = eixo === 'y' ? 'ns-resize' : 'ew-resize';
    imagem.style.touchAction = eixo === 'y' ? 'none' : 'pan-y';
    const atualizar = (e: PointerEvent) => {
      const box = imagem.getBoundingClientRect();
      const s = Math.min(box.width / 160, box.height / 80);
      agir((e.clientX - box.left - box.width / 2) / s + 80, (e.clientY - box.top - box.height / 2) / s + 40);
    };
    imagem.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0 || imagem.closest('[data-encerrado]')) return;
      imagem.setPointerCapture(e.pointerId);
      atualizar(e);
    };
    imagem.onpointermove = (e) => {
      if (imagem.hasPointerCapture(e.pointerId)) atualizar(e);
    };
  };
  const tocar = (descricao: string, agir: (x: number, y: number) => void) => {
    const aviso = document.createElement('small');
    aviso.className = 'toque';
    aviso.textContent = descricao;
    imagem.after(aviso);
    imagem.style.cursor = 'pointer';
    imagem.onclick = (e) => {
      if (imagem.closest('[data-encerrado]')) return;
      const b = imagem.getBoundingClientRect();
      agir((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
    };
  };
  const alternar = (i: number) => grupos[i].querySelector('input')!.click();
  switch (id) {
    case 'imperio-da-referencia-a-pauta':
      tocar('Toque na lâmpada para mudar a luz ou na mesa para mover a bolinha.', (x, y) => {
        if (y < 0.31) grupos[0].querySelector<HTMLButtonElement>('[aria-pressed=false]')!.click();
        else mover(1, x * 160);
      });
      break;
    case 'imperio-direcao-de-cena':
      deslizar('Arraste a marca verde na horizontal. O primeiro plano fica no canto.', 'x', (x) =>
        mover(0, x),
      );
      break;
    case 'imperio-edicao-em-camadas':
      deslizar('Arraste a legenda para cima ou para baixo no vídeo.', 'y', (_, y) => {
        const desligada = grupos[1].querySelector('input')!;
        if (desligada.checked) desligada.click();
        mover(0, y);
      });
      break;
    case 'tube-nicho':
      tocar('Toque no vaso em que a tinta escorreu.', (x) => acao(2, x < 0.5 ? 1 : 2));
      break;
    case 'tube-apuracao':
      tocar('Toque na pilha para acrescentar uma ficha. Use o controle para retirar.', () =>
        mover(1, Number(grupos[1].querySelector('input')!.value) + 1),
      );
      break;
    case 'tube-roteiro':
      deslizar('Deslize para cima para aproximar a câmera.', 'y', (_, y) => mover(0, 100 - y * 1.25));
      break;
    case 'tube-embalagem':
      tocar('Toque à esquerda para trocar a capa ou à direita para passar os planos.', (x) => {
        const i = x < 0.5 ? 1 : 2;
        const botoes = Array.from(grupos[i].querySelectorAll('button'));
        acao(i, (botoes.findIndex((b) => b.getAttribute('aria-pressed') === 'true') + 1) % botoes.length);
      });
      break;
    case 'tube-voz':
      deslizar('Arraste a onda laranja até o ponto de entrada.', 'x', (x) => mover(0, (x - 42) / 5));
      break;
    case 'tube-montagem':
      deslizar(
        'No vídeo, arraste a metade de cima para ajustar a entrada e a de baixo para a saída.',
        'x',
        (x, y) => mover(y < 40 ? 0 : 1, (x - 8) / 14.4),
      );
      break;
    case 'tube-publicar-ou-nao':
      tocar('Toque no aviso do canto para alterar a camada sobre o vídeo.', (_, y) => {
        if (y < 0.42) alternar(2);
      });
      break;
    case 'ia-guardrails':
      deslizar('Arraste na horizontal para distribuir as bandeirinhas.', 'x', (x) =>
        mover(0, 4 + (x - 16) / 16),
      );
      break;
    case 'imperio-piloto-uma-prova':
      tocar(
        'Na faixa B, toque no primeiro bloco para mudar a luz ou na onda para ligar a música.',
        (x, y) => {
          if (y < 0.45) return;
          if (x < 0.25) grupos[0].querySelector<HTMLButtonElement>('[aria-pressed=false]')!.click();
          else alternar(1);
        },
      );
      break;
  }
}
