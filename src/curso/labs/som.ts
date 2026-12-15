// Só inicia por gesto. Os dois trechos compartilham o relógio de áudio.
export function escuta(pai: HTMLElement, solo: boolean, deslocamento: () => number) {
  const botao = document.createElement('button');
  botao.type = 'button';
  const ouvir = 'Ouvir a montagem · voz sintética';
  botao.textContent = ouvir;
  pai.append(botao);
  let audio: AudioContext | undefined;
  let fontes: AudioBufferSourceNode[] = [];
  let turno = 0,
    frame = 0;
  const cursor = () => pai.closest('.mesa')?.querySelector('svg [data-agulha]');
  let buffers: Promise<AudioBuffer[]> | undefined;
  function parar() {
    turno++;
    cancelAnimationFrame(frame);
    cursor()?.setAttribute('visibility', 'hidden');
    for (const fonte of fontes) fonte.stop();
    fontes = [];
    botao.textContent = ouvir;
  }
  botao.onclick = async () => {
    if (fontes.length) {
      parar();
      return;
    }
    const agora = ++turno;
    try {
      const ctx = (audio ??= new AudioContext());
      await ctx.resume();
      buffers ??= Promise.all(
        (solo ? [2, 3] : [0, 1]).map(async (i) => {
          const r = await fetch('/curso/audio/' + i + '.wav');
          return ctx.decodeAudioData(await r.arrayBuffer());
        }),
      );
      const partes = await buffers;
      if (agora !== turno) return;
      const t = ctx.currentTime + 0.03;
      botao.textContent = 'Parar áudio';
      fontes = partes.map((buffer, i) => {
        const fonte = ctx.createBufferSource();
        fonte.buffer = buffer;
        const ganho = ctx.createGain();
        ganho.gain.value = 0.65;
        fonte.connect(ganho).connect(ctx.destination);
        fonte.start(t + (i ? 0.6 + deslocamento() / 10 : 0));
        return fonte;
      });
      const agulha = cursor();
      if (agulha && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        agulha.setAttribute('visibility', 'visible');
        const mover = () => {
          agulha.setAttribute('x', String(12 + Math.max(0, ctx.currentTime - t) * 50));
          frame = requestAnimationFrame(mover);
        };
        mover();
      }
      fontes[1].onended = () => {
        if (agora === turno) parar();
      };
    } catch {
      buffers = undefined;
      botao.textContent = 'Áudio indisponível · tente de novo';
    }
  };
  return {
    parar,
    fechar() {
      parar();
      void audio?.close();
    },
  };
}
