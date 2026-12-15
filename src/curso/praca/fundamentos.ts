import type { Cena } from './tipos';
export const fundamentos: Record<string, Cena> = {
  'web-terminal': ({ plano, falar, objeto, comandos, botao, campo, mostrar }) => {
    plano.lugar = 'biblioteca';
    plano.faixa = 'Documentos';
    falar(
      'Davi abriu um terminal para trabalhar no cartaz. Ele enxerga um cursor piscando e nenhuma pasta. Um terminal aceita comandos escritos. Vamos usar três para descobrir onde está o projeto.',
      'Encontre o README do cinema.',
    );
    const arvore: Record<string, string[]> = {
      Documentos: ['fotos', 'cinema-na-praca'],
      fotos: ['ensaio.png'],
      'cinema-na-praca': ['README.md'],
    };
    let pasta = 'Documentos';
    objeto.innerHTML = '<pre class="console">Documentos $ ▌</pre>';
    const consoleLocal = objeto.firstElementChild!;
    const linha = campo('Terminal de treino', '', () => {});
    const enviar = botao('Executar', () => executar(linha.value));
    linha.onkeydown = (e) => {
      if (e.key === 'Enter') enviar.click();
    };
    const atalhos = document.createElement('div');
    atalhos.className = 'atalhos';
    comandos.append(atalhos);
    function atalhar(nomes: string[]) {
      atalhos.replaceChildren();
      for (const s of nomes) botao(s, () => executar(s), atalhos);
    }
    function executar(v: string) {
      const cmd = v.trim().replace(/\s+/g, ' ');
      const inicio = pasta;
      let saida = '',
        dica = '',
        pronto = false;
      linha.value = '';
      if (cmd === 'pwd') {
        saida = pasta === 'Documentos' ? pasta : 'Documentos/' + pasta;
        dica = 'Esse é o caminho da pasta atual. ls lista o que existe nela.';
      } else if (cmd === 'ls') {
        saida = arvore[pasta].join('   ');
        pronto = pasta === 'cinema-na-praca';
        dica = pronto
          ? 'O README apareceu. Os comandos desta janela partem agora da pasta do cinema.'
          : 'Você listou a pasta. ' +
            (pasta === 'fotos'
              ? 'Use cd .. para subir um nível.'
              : 'Use cd seguido do nome da pasta para entrar nela.');
      } else if (cmd === 'cd ..') {
        pasta = 'Documentos';
        dica = 'Estamos no início deste exemplo. Liste as pastas com ls.';
      } else if (
        cmd.startsWith('cd ') &&
        pasta === 'Documentos' &&
        arvore.Documentos.includes(cmd.slice(3))
      ) {
        pasta = cmd.slice(3);
        dica = 'Veja o novo caminho. Liste o conteúdo desta pasta com ls.';
      } else {
        saida = 'Não encontrei esse comando ou essa pasta.';
        dica = 'Este terminal de treino entende pwd, ls e cd. Confira o nome na lista antes de entrar.';
      }
      plano.luz = pronto;
      plano.faixa = pasta;
      consoleLocal.textContent = inicio + ' $ ' + cmd.slice(0, 50) + '\n' + saida + '\n' + pasta + ' $ ▌';
      atalhar(
        pasta === 'Documentos' && cmd === 'ls' ? ['cd fotos', 'cd cinema-na-praca'] : ['pwd', 'ls', 'cd ..'],
      );
      mostrar(dica, pronto);
    }
    atalhar(['pwd', 'ls']);
    mostrar(
      'Comece com pwd para descobrir a pasta atual ou ls para listar o conteúdo. Digite e pressione Enter ou use os atalhos.',
    );
  },
  'web-html': ({ plano, falar, objeto, comandos, mostrar }) => {
    plano.lugar = 'biblioteca';
    plano.faixa = 'Aba do navegador';
    falar(
      'O filme se chama “O avião de papel”. Davi escreveu o nome em title, enviou o convite e recebeu de volta uma pergunta. “Que filme vai passar?” A página só mostra o horário.',
      'Coloque o nome do filme dentro da página.',
    );
    objeto.innerHTML =
      '<div class="miniweb"><small>Aba · O avião de papel</small><div class="conteudo"></div></div>';
    const corpo = objeto.querySelector('.conteudo')!;
    const l = document.createElement('label');
    l.textContent = 'Trecho HTML · edite as duas linhas';
    const entrada = document.createElement('textarea');
    entrada.spellcheck = false;
    entrada.rows = 4;
    entrada.value = '<h1></h1>\n<p>Sábado · 19h</p>';
    l.append(entrada);
    comandos.append(l);
    entrada.oninput = atualizar;
    function atualizar() {
      const s = entrada.value;
      const trechos = [...s.matchAll(/<(h1|p)>([^<>]*)<\/\1>/gi)];
      const resto = s.replace(/<(h1|p)>[^<>]*<\/\1>/gi, '').trim();
      corpo.replaceChildren();
      for (const [, tag, t] of trechos) {
        const el = document.createElement(tag.toLowerCase() === 'h1' ? 'strong' : 'span');
        el.textContent = t;
        corpo.append(el);
      }
      const titulo = trechos.find((m) => m[1].toLowerCase() === 'h1')?.[2].trim() || '';
      const par = trechos.find((m) => m[1].toLowerCase() === 'p')?.[2] || '';
      const ok =
        !resto && titulo.toLowerCase() === 'o avião de papel' && /sábado/i.test(par) && /19h/i.test(par);
      plano.luz = ok;
      plano.faixa = titulo || 'Sem título';
      mostrar(
        resto
          ? 'O editor deste ensaio reconhece apenas pares de h1 e p. Veja se cada abertura tem o fechamento com a barra.'
          : !titulo
            ? 'title dá nome à aba. Digite O avião de papel entre <h1> e </h1> para criar o título visível.'
            : titulo.toLowerCase() !== 'o avião de papel'
              ? 'Confira a grafia do nome na aba.'
              : !ok
                ? 'Preserve o parágrafo p com sábado às 19h.'
                : 'Agora o nome está no corpo da página. No convite, h1 indica o título e p contém o horário.',
        ok,
      );
    }
    atualizar();
  },
  'web-css': ({ plano, objeto, comandos, falar, mostrar, botao }) => {
    plano.lugar = 'biblioteca';
    falar(
      'O projetor deixou as letras douradas quase da cor do fundo. Escolhi azul para o título. O navegador mostrou dourado de novo. Duas regras disputam a cor do mesmo h1.',
      'Deixe o título azul e o horário dourado.',
    );
    objeto.innerHTML =
      '<div class="miniweb"><small>Prévia</small><div class="conteudo"><strong>O avião de papel</strong><span>Sábado · 19h</span></div></div>';
    const regras = [
      { cor: '#6cb8ff', alvo: 'h1' },
      { cor: '#ffbf72', alvo: 'h1' },
    ];
    let ordem = false;
    const lista = document.createElement('div');
    lista.className = 'folha-css';
    comandos.append(lista);
    const botoes = regras.map((regra) =>
      botao(
        '',
        () => {
          regra.alvo = regra.alvo === 'h1' ? 'p' : 'h1';
          pintar();
        },
        lista,
      ),
    );
    botao('Inverter a ordem', () => {
      ordem = !ordem;
      pintar();
    });
    function pintar() {
      const indices = ordem ? [1, 0] : [0, 1];
      const final: Record<string, string> = { h1: '#eaf1fb', p: '#eaf1fb' };
      for (const i of indices) {
        const r = regras[i];
        const b = botoes[i];
        b.textContent = r.alvo + ' { color: ' + r.cor + '; }';
        b.style.borderLeft = '6px solid ' + r.cor;
        lista.append(b);
        final[r.alvo] = r.cor;
      }
      const ok = final.h1 === regras[0].cor && final.p === regras[1].cor;
      plano.faixa = 'O avião de papel';
      plano.cor = final.h1;
      plano.luz = ok;
      for (const [tag, tipo] of [
        ['h1', 'strong'],
        ['p', 'span'],
      ])
        objeto.querySelector<HTMLElement>(tipo)!.style.color = final[tag];
      mostrar(
        ok
          ? 'As regras agora apontam para elementos diferentes. Inverta a ordem e veja que cada cor continua no seu lugar.'
          : regras[0].alvo === regras[1].alvo
            ? 'No empate entre regras equivalentes, vence a última. Inverta a ordem para comparar. Toque em uma regra para alternar o alvo entre h1 e p.'
            : 'h1 escolhe o título. p escolhe o horário. Confira a cor marcada na lateral de cada regra.',
        ok,
      );
    }
    pintar();
  },
  'web-eventos': ({ plano, objeto, comandos, falar, botao, mostrar }) => {
    plano.lugar = 'biblioteca';
    plano.faixa = 'Onde assistir?';
    falar(
      'A mãe de uma das crianças tentou descobrir o local no celular. O botão ficou azul, mas nada apareceu. O HTML desenhou o botão. Ainda falta avisar ao JavaScript o que fazer ao receber o clique.',
      'Revele o endereço e esconda de novo.',
    );
    objeto.innerHTML =
      '<div class="miniweb"><small>Convite de sábado</small><div class="conteudo"><button>Onde assistir?</button><span hidden>Praça da Biblioteca</span></div></div>';
    const onde = objeto.querySelector('button')!,
      local = objeto.querySelector('span')!;
    const codigo = document.createElement('pre');
    codigo.textContent = 'local.hidden = true';
    comandos.append(codigo);
    const ligar = botao('Escutar click', () => {
      ligar.remove();
      onde.addEventListener('click', trocar);
      onde.onclick = null;
      mostrar('O clique agora chama a função. Ative o botão do convite e observe o valor de hidden.');
      onde.focus();
    });
    ligar.hidden = true;
    onde.onclick = () => {
      ligar.hidden = false;
      mostrar(
        'O navegador detectou o clique. Registre uma função para escutar esse evento e inverter o estado do endereço.',
      );
    };
    function trocar() {
      local.hidden = !local.hidden;
      plano.luz = !local.hidden;
      plano.faixa = local.hidden ? 'Onde assistir?' : 'Praça da Biblioteca';
      onde.setAttribute('aria-expanded', String(!local.hidden));
      codigo.textContent = 'local.hidden = ' + local.hidden;
      mostrar(
        local.hidden
          ? 'O segundo clique escondeu o endereço. A mesma função atende aos dois estados. Já dá para montar o cartaz completo.'
          : 'hidden agora vale false. O local ficou visível. Clique mais uma vez para testar a volta.',
        local.hidden,
      );
    }
    mostrar('Teste primeiro o botão do convite, como se o link tivesse chegado ao seu celular.');
  },
};
