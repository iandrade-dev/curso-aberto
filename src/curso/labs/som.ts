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

// Uma vinheta curta com a mesma locução sintética do exercício de edição.
export function mixagem(pai: HTMLElement, solo: boolean, niveis: () => number[]) {
  const botao = document.createElement('button');
  botao.type = 'button';
  const ouvir = 'Ouvir a montagem · voz sintética';
  botao.textContent = ouvir;
  pai.append(botao);
  let ctx: AudioContext | undefined,
    versao = 0,
    voz: AudioBuffer | undefined;
  let notas: AudioScheduledSourceNode[] = [];
  function parar() {
    versao++;
    for (const fonte of notas) fonte.stop();
    notas = [];
    botao.textContent = ouvir;
  }
  botao.onclick = async () => {
    if (notas.length) return parar();
    const atual = ++versao;
    try {
      const audio = (ctx ??= new AudioContext());
      await audio.resume();
      voz ??= await audio.decodeAudioData(
        await (await fetch('/curso/audio/' + (solo ? 2 : 0) + '.wav')).arrayBuffer(),
      );
      if (atual !== versao) return;
      const [musica, tudo] = niveis();
      const amplitude = (db: number) => 10 ** (db / 20);
      const inicio = audio.currentTime + 0.05;
      const fala = audio.createBufferSource(),
        volume = audio.createGain();
      fala.buffer = voz;
      let pico = 0.001;
      for (const v of voz.getChannelData(0)) pico = Math.max(pico, Math.abs(v));
      volume.gain.value = amplitude(solo ? -16 : -10) / pico;
      fala.connect(volume).connect(audio.destination);
      fala.start(inicio + 0.8);
      notas.push(fala);
      for (let i = 0; i < Math.ceil((voz.duration + 0.8) / 0.2); i++) {
        const nota = audio.createOscillator(),
          ganho = audio.createGain();
        nota.frequency.value = [330, 392, 494, 392][i % 4];
        const t = inicio + i * 0.2;
        ganho.gain.setValueAtTime(0, t);
        ganho.gain.linearRampToValueAtTime(amplitude(i < 4 && !tudo ? -8 : musica), t + 0.015);
        ganho.gain.linearRampToValueAtTime(0, t + 0.19);
        nota.connect(ganho).connect(audio.destination);
        nota.start(t);
        nota.stop(t + 0.2);
        notas.push(nota);
      }
      botao.textContent = 'Parar áudio';
      notas.at(-1)!.onended = () => {
        if (atual === versao) parar();
      };
    } catch {
      if (atual === versao) {
        parar();
        botao.textContent = 'Áudio indisponível · tente de novo';
      }
    }
  };
  return {
    parar,
    fechar() {
      parar();
      void ctx?.close();
    },
  };
}
