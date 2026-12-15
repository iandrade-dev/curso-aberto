import type { Cena } from './tipos';
export const chuva: Record<string, Cena> = {
  'web-destino': ({ objeto, plano, falar, campo, mostrar, botao }) => {
    falar(
      'A primeira sessão lotou. Na segunda noite veio a chuva. Davi levou o projetor para o salão, mas o link “Onde assistir?” ainda manda a Lia para a praça. Abra o convite e acompanhe o guarda-chuva amarelo.',
      'Faça o link levar ao salão.',
    );
    objeto.innerHTML =
      '<div class="portas"><code>id="praca"</code><code>id="salao"</code><code>id="rampa"</code></div>';
    let etapa = 0;
    const ir = botao('Abrir o convite', () => {
      const id = endereco.value.trim();
      const i = ['#praca', '#salao', '#rampa'].indexOf(id);
      if (i < 0)
        return mostrar(
          id.startsWith('#')
            ? 'Nenhum id da rua corresponde a esse nome. Confira a grafia, inclusive as letras maiúsculas.'
            : 'Para procurar uma seção da mesma página, comece com #.',
        );
      plano.alvo = [41, 144, 247][i];
      if (!etapa) {
        etapa++;
        endereco.disabled = false;
        ir.textContent = 'Testar link';
        mostrar(
          'Lia voltou à praça. O href guarda o destino. Depois de #, escreva o id do salão que aparece sob a fachada.',
        );
        endereco.focus();
        endereco.select();
        return;
      }
      if (etapa === 1 && i === 1) {
        etapa = 2;
        plano.som = true;
        falar(
          'Lia entrou a tempo. Rui trouxe o carrinho de som e precisa da entrada sem degraus. Ele recebeu um segundo link que ainda aponta para o salão.',
          'Ajuste o link de acesso pela rampa.',
        );
        mostrar('O primeiro link encontrou o salão. O novo precisa chegar à entrada lateral.');
        return;
      }
      mostrar(
        etapa === 2 && i === 2
          ? 'Rui encontrou a rampa e o som chegou seco. Os dois links usam a mesma página, cada um com seu fragmento.'
          : 'O link abriu ' + ['a praça', 'o salão', 'a rampa'][i] + '. Compare com a entrada pedida.',
        etapa === 2 && i === 2,
      );
    });
    const endereco = campo('Destino · href', '#praca', () =>
      mostrar('Teste o endereço para conferir onde ele termina.'),
    );
    endereco.disabled = true;
    endereco.onkeydown = (e) => {
      if (e.key === 'Enter') ir.click();
    };
    mostrar('O texto do convite diz “Onde assistir?”. Vamos conferir o destino que está por trás dele.');
  },
  'web-bilhete': ({ objeto, plano, falar, botao, campo, mostrar }) => {
    falar(
      'Na porta do salão, Caio improvisou uma impressora de ingressos. O papel mede 200 pixels na prévia e o desenho também. Mesmo assim, sumiu a borda direita.',
      'Faça o ingresso caber sem cortar a borda.',
    );
    plano.lugar = 'cabine';
    plano.faixa = 'BILHETERIA';
    objeto.innerHTML = '<div class="papel"><div class="ingresso">CINE PRAÇA<br>20h　✦　A7</div></div><p></p>';
    const bilhete = objeto.querySelector<HTMLElement>('.ingresso')!,
      papel = objeto.querySelector<HTMLElement>('.papel')!;
    let outra = false;
    const largura = campo('Largura declarada em pixels', '200', atualizar);
    largura.inputMode = 'numeric';
    const alternar = botao('Incluir folga e bordas', () => {
      bilhete.classList.toggle('incluso');
      atualizar();
    });
    const imprimir = botao('Imprimir teste', () => {
      if (!outra) {
        outra = true;
        papel.style.width = '172px';
        plano.faixa = 'ROLO 2';
        falar(
          'A primeira bobina acabou. Caio achou uma mais estreita. Mantenha a mesma folga entre o texto e a borda para o código continuar legível.',
          'Preencha exatamente os 172 pixels disponíveis.',
        );
        atualizar();
        largura.focus();
      }
    });
    function atualizar() {
      const w = Number(largura.value);
      imprimir.hidden = true;
      if (!Number.isInteger(w) || w < 50 || w > 400) return mostrar('Use um número inteiro de 50 a 400.');
      bilhete.style.width = w + 'px';
      const inc = bilhete.classList.contains('incluso');
      alternar.textContent = inc ? 'Usar content-box' : 'Usar border-box';
      const total = bilhete.offsetWidth,
        d = total - papel.clientWidth;
      objeto.querySelector('p')!.textContent =
        (inc ? 'border-box' : 'content-box') + ' · ' + total + ' px no total';
      imprimir.hidden = outra || d !== 0;
      plano.luz = !d;
      mostrar(
        d > 0
          ? 'Sobram ' +
              d +
              ' px para fora. Com content-box, os 12 px internos e 2 px de borda entram duas vezes além da largura. Experimente border-box.'
          : d < 0
            ? 'Ainda cabem ' + -d + ' px no papel.'
            : outra
              ? 'O ingresso saiu inteiro da segunda bobina. Agora a largura externa coincide com a do papel.'
              : 'As duas bordas estão visíveis. Imprima uma cópia de teste.',
        outra && d === 0,
      );
    }
    atualizar();
  },
  'web-fileiras': ({ objeto, plano, falar, botao, campo, mostrar }) => {
    falar(
      'Lia recebeu a programação pelo celular. Ela jurou que não havia sessão à noite. No meu monitor aparecem três horários. Encolha a janela para ver onde o último foi parar.',
      'Encontre e recupere a sessão das 20h.',
    );
    plano.lugar = 'sala';
    plano.faixa = 'PROGRAMAÇÃO';
    objeto.innerHTML = '<div class="aparelho"><div>16h</div><div>18h</div><div>20h</div></div><p></p>';
    const linha = objeto.firstElementChild as HTMLElement;
    let pequeno = false;
    const w = campo('Largura simulada', '320', atualizar);
    w.type = 'range';
    w.min = '140';
    w.max = '340';
    w.value = '320';
    const wrap = botao('Permitir nova linha · wrap', () => {
      linha.classList.toggle('quebra');
      atualizar();
    });
    function atualizar() {
      const n = +w.value;
      linha.style.width = n + 'px';
      const quebra = linha.classList.contains('quebra');
      const linhas =
        1 +
        ((linha.lastElementChild as HTMLElement).offsetTop -
          (linha.firstElementChild as HTMLElement).offsetTop) /
          52;
      if (n < 304 && !quebra) pequeno = true;
      wrap.hidden = !pequeno;
      wrap.textContent = quebra ? 'Forçar uma linha · nowrap' : 'Permitir nova linha · wrap';
      objeto.querySelector('p')!.textContent =
        n +
        ' px · ' +
        linhas +
        (linhas === 1 ? ' linha' : ' linhas') +
        (linha.scrollWidth > n ? ' · conteúdo cortado' : '');
      plano.luz = quebra && linhas === 2;
      mostrar(
        !pequeno
          ? 'Cada horário ocupa 96 px e os intervalos medem 8 px. Reduza a largura.'
          : !quebra
            ? 'Os cartões não encolhem. Com flex-wrap: wrap, o que não cabe passa para a próxima linha.'
            : linhas !== 2
              ? 'Agora descubra em que largura cabem dois cartões em cima e só um embaixo.'
              : 'Lia viu as 20h. O terceiro cartão passou para baixo e nenhum horário ficou escondido.',
        plano.luz,
      );
    }
    atualizar();
  },
  'web-teclado': ({ objeto, plano, falar, mostrar, botao }) => {
    falar(
      'Rui opera o som com as mãos no teclado. O texto “Horários” abre com o mouse, mas Tab passa direto por ele. Compare a ordem do foco antes e depois do conserto.',
      'Faça o foco alcançar Horários e abra a agenda.',
    );
    plano.lugar = 'sala';
    plano.faixa = 'SEM AGENDA';
    objeto.innerHTML =
      '<div class="ordem"><button>Início</button><span>Horários</span><button>Contato</button></div>';
    const linha = objeto.firstElementChild as HTMLElement;
    let corrigido = false,
      viu = false;
    const pular = botao('Simular Tab no menu', () => {
      const pos = [...linha.children].indexOf(linha.querySelector('.focado')!);
      const dest = pos < 0 || pos === 2 ? 0 : pos === 0 && !corrigido ? 2 : pos + 1;
      (linha.children[dest] as HTMLElement).focus();
    });
    const mudar = botao('Trocar span por button', () => {
      corrigido = true;
      mudar.hidden = true;
      const b = document.createElement('button');
      b.textContent = 'Horários';
      linha.children[1].replaceWith(b);
      (linha.firstElementChild as HTMLElement).focus();
      mostrar(
        'O botão nativo participa da ordem do foco. Use Tab e Enter ou simule Tab e toque em Horários.',
      );
    });
    mudar.hidden = true;
    linha.addEventListener('focusin', (e) => {
      for (const el of linha.children) el.classList.toggle('focado', el === e.target);
      const nome = (e.target as HTMLElement).textContent;
      if (nome === 'Contato' && !corrigido) {
        viu = true;
        mudar.hidden = false;
      }
      mostrar(
        'Foco em ' +
          nome +
          '. ' +
          (viu && !corrigido
            ? 'A span foi pulada. Troque o texto por um botão nativo.'
            : nome === 'Horários'
              ? 'Use Enter ou toque no botão.'
              : 'Avance com Tab ou com o simulador.'),
      );
    });
    linha.onclick = (e) => {
      const nome = (e.target as HTMLElement).textContent;
      if (nome !== 'Horários') return;
      plano.luz = true;
      plano.faixa = '16h 18h 20h';
      mostrar(
        corrigido
          ? 'A programação abriu. Rui pode chamar o público sem trocar de dispositivo. Teste também com Espaço.'
          : 'O clique funciona, mas ainda falta conferir o caminho do teclado. Use o simulador.',
        corrigido,
      );
    };
    mostrar(
      'Tab move o foco entre controles. No celular, use o simulador duas vezes e acompanhe o contorno azul.',
    );
  },
};
