// Uma faixa editável e um quadro já exportado têm ciclos de atualização distintos.
export function montarEntrega(raiz: HTMLElement, salvar: () => Promise<unknown>) {
  const el = <T extends HTMLElement = HTMLElement>(s: string) => raiz.querySelector<T>(s)!;
  const titulo = el('h2'),
    fala = el('[data-fala]'),
    painel = el('[data-ferramentas]'),
    aviso = el('[role=status]'),
    legenda = el('.legenda'),
    testar = el<HTMLButtonElement>('[data-testar]'),
    play = el('[data-play]');
  const original = 'A torre é de madeira.';
  const chave = 'curso:montagem:1';
  let texto = original,
    exportado = original,
    etapa = 0,
    entregue = false;
  try {
    const r = JSON.parse(sessionStorage.getItem(chave) || 'null');
    if (
      r &&
      [0, 1, 2, 3, 4].includes(r.etapa) &&
      typeof r.texto === 'string' &&
      typeof r.exportado === 'string'
    ) {
      etapa = r.etapa;
      texto = r.texto;
      exportado = r.exportado;
    }
  } catch {}
  function guardar() {
    try {
      sessionStorage.setItem(chave, JSON.stringify({ etapa, texto, exportado }));
    } catch {}
  }
  const movimento = matchMedia('(prefers-reduced-motion: reduce)');
  let tocando = 0;
  function quadro() {
    const arquivo = etapa === 0 || etapa === 2 || etapa === 3;
    el('.marca').textContent = (arquivo ? 'VÍDEO' : 'PROJETO') + ' · 00:04';
    legenda.textContent = (arquivo ? exportado : texto) || 'Sem legenda';
    el('figcaption').textContent = arquivo ? 'mostra.mp4 · Vídeo exportado' : 'legenda.srt · Texto editável';
  }
  function parar() {
    clearInterval(tocando);
    el('[data-aviao]').removeAttribute('style');
    tocando = 0;
    legenda.hidden = false;
    play.textContent = 'Reproduzir trecho';
    el('i').style.left = '50%';
    quadro();
  }
  play.onclick = () => {
    if (tocando) {
      parar();
      return;
    }
    play.textContent = 'Parar trecho';
    const inicio = performance.now();
    tocando = window.setInterval(() => {
      const ms = performance.now() - inicio;
      if (ms >= 4000) {
        parar();
        return;
      }
      if (!movimento.matches) {
        el('i').style.left = ms / 40 + '%';
        const aviao = el('[data-aviao]');
        aviao.style.left = -12 + ms * 0.031 + '%';
        aviao.style.top = 25 + Math.sin(ms / 560) * 7 + '%';
        aviao.style.transform = 'rotate(' + Math.cos(ms / 560) * 15 + 'deg)';
      }
      el('.marca').textContent = 'MOSTRA · 00:0' + (2 + Math.floor(ms / 1000));
      legenda.hidden = ms < 1000 || ms > 3000;
    }, 65);
  };
  function mostrar() {
    parar();
    legenda.hidden = false;
    guardar();
    painel.replaceChildren();
    aviso.textContent = '';
    titulo.textContent = [
      'Uma palavra antes da estreia',
      'Agora você tem a faixa',
      'O vídeo ainda diz madeira',
      'O que vai pra próxima editora?',
      'A revisão chegou à mostra',
    ][etapa];
    fala.textContent = [
      '“A mostra começa hoje. A torre é de jornal, mas olha o que ficou escrito aos quatro segundos.” Você recebeu só o vídeo com a legenda gravada na imagem.',
      'O arquivo SRT guarda o texto e o instante em que aparece. Troque “madeira” por “jornal” e veja a prévia do projeto acompanhar sua edição.',
      'Você salvou o texto. O vídeo que a Bia recebeu continua igual. Exportar cria uma nova versão com a alteração.',
      'Lia vai conferir o vídeo pronto e corrigir o horário da legenda amanhã. Selecione o que ela precisa receber pra fazer as duas coisas.',
      'Lia conseguiu assistir e abrir a faixa. Para a próxima entrega, combine antes o trecho, a correção e os arquivos que precisam voltar.',
    ][etapa];
    testar.textContent = [
      'Tentar corrigir no vídeo',
      'Conferir o arquivo da Bia',
      'Exportar com a nova legenda',
      'Testar a entrega como Lia',
      'Baixar legenda .srt',
    ][etapa];
    if (etapa === 1) {
      painel.innerHTML = '<label>Legenda · 00:03 a 00:05<input type="text" maxlength="65"></label>';
      const campo = el<HTMLInputElement>('input');
      campo.value = texto;
      campo.oninput = () => {
        texto = campo.value;
        parar();
        legenda.hidden = false;
        guardar();
        aviso.textContent = '';
      };
    }
    if (etapa === 3) {
      painel.innerHTML = [
        'mostra.mp4 · Vídeo final',
        'capa.png · Foto da torre',
        'legenda.srt · Texto e tempos',
      ]
        .map((n, i) => '<label><input type="checkbox" value="' + i + '"> ' + n + '</label>')
        .join('');
    }
    if (etapa === 4)
      aviso.textContent = 'Aula concluída neste navegador. A legenda pode ser aberta em um editor de texto.';
  }
  testar.onclick = async () => {
    parar();
    legenda.hidden = false;
    if (etapa === 0 && !entregue) {
      entregue = true;
      aviso.textContent =
        'As letras já fazem parte da imagem. Não há uma faixa de texto aqui. Peça à Bia o arquivo que ela usou para legendar.';
      testar.textContent = 'Abrir a legenda original da Bia';
      return;
    }
    if (etapa === 1 && !/^a torre é de jornal[.!]?$/iu.test(texto.trim())) {
      aviso.textContent = 'Mantenha a frase “A torre é de…” e corrija só o material.';
      return;
    }
    if (etapa === 2) exportado = texto;
    if (etapa === 3) {
      const tem = (n: number) => el<HTMLInputElement>('input[value="' + n + '"]').checked;
      if (tem(1)) {
        aviso.textContent =
          'A capa vai para a divulgação. Retire esse arquivo para enviar só o material da revisão.';
        return;
      }
      if (!tem(0) || !tem(2)) {
        aviso.textContent = !tem(0)
          ? 'Lia não consegue conferir o resultado sem a versão que vai ao público.'
          : 'Lia consegue assistir, mas não tem como ajustar o tempo do texto. O que está faltando?';
        return;
      }
      testar.disabled = true;
      el<HTMLButtonElement>('[data-reset]').disabled = true;
      try {
        await salvar();
      } catch {
        aviso.textContent =
          'Não foi possível salvar. Confira o armazenamento do navegador e tente outra vez.';
        return;
      } finally {
        testar.disabled = false;
        el<HTMLButtonElement>('[data-reset]').disabled = false;
      }
    }
    if (etapa === 4) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(
        new Blob(['1\r\n00:00:03,000 --> 00:00:05,000\r\n' + texto.trim() + '\r\n\r\n'], {
          type: 'text/plain;charset=utf-8',
        }),
      );
      a.download = 'legenda.srt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return;
    }
    etapa++;
    mostrar();
    titulo.focus();
    raiz.scrollIntoView({ block: 'start' });
  };
  el('[data-reset]').onclick = () => {
    etapa = 0;
    texto = exportado = original;
    entregue = false;
    mostrar();
  };
  mostrar();
}
