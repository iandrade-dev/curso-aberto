import type { Cena } from './tipos';
export const bilheteria: Record<string, Cena> = {
  'web-numeros': ({ plano, botao, campo, falar, mostrar, objeto, comandos }) => {
    falar(
      'Caio contou três pessoas na sala. Pedi mais dois lugares pelo site e a placa saltou para 32. Consegue descobrir o que aconteceu antes de fecharem a fila?',
      'Abra a conta que gerou o total.',
    );
    plano.lugar = 'sala';
    plano.lugares = 3;
    plano.faixa = '32 pessoas?';
    objeto.innerHTML = '<div class="conta"><span>3</span> + <span>“2”</span> = <b>“32”</b></div>';
    const abrir = botao('Ver os tipos dos valores', () => {
      abrir.remove();
      botao('Converter “2” com Number', () => {
        objeto.innerHTML = '<div class="conta"><span>3</span> + <span>2</span> = <b>5</b></div>';
        plano.lugares = 5;
        plano.faixa = '5 pessoas';
        falar(
          'A soma bateu com a contagem. Agora o grupo da escola pediu mais quatro. O formulário enviou a palavra “4” entre aspas de novo.',
          'Preveja o total após a conversão.',
        );
        comandosNovos();
      });
      mostrar(
        '3 é número. “2” é texto vindo do formulário. Com texto, + cola os caracteres. Number("2") devolve o número 2.',
      );
    });
    function comandosNovos() {
      const atual = comandos;
      atual.replaceChildren();
      objeto.innerHTML = '<div class="conta"><span>5</span> + <span>Number("4")</span> = ?</div>';
      const input = campo('Novo total de pessoas', '', (v) => {
        const acerto = Number(v) === 9;
        plano.lugares = acerto ? 9 : 5;
        plano.faixa = acerto ? '9 pessoas' : '5 pessoas';
        mostrar(
          acerto
            ? 'Caio conferiu as nove cadeiras ocupadas. Ainda restam três para o último grupo.'
            : v === '54'
              ? '54 seria a junção de dois textos. Qual é a soma depois de converter o segundo valor?'
              : 'Parta das cinco pessoas presentes e some os quatro pedidos.',
          acerto,
        );
      });
      input.inputMode = 'numeric';
      input.focus();
      mostrar('Confira a expressão abaixo do telão antes de atualizar a sala.');
    }
    mostrar('O salão tem doze cadeiras. A placa e a plateia contam histórias diferentes.');
  },
  'web-lotacao': ({ plano, falar, objeto, botao, mostrar, comandos }) => {
    falar(
      'Restaram três lugares. O grupo de Lia tem exatamente três pessoas, mas o site mandou todo mundo para a fila de espera. Teste a regra atual com o pedido dela.',
      'Inclua a última cadeira na conta.',
    );
    plano.lugar = 'sala';
    plano.lugares = 9;
    plano.faixa = '3 livres';
    objeto.innerHTML = '<div class="conta">pedido <b>&lt;</b> livres</div><p>3 ingressos · 3 livres</p>';
    const sinal = objeto.querySelector('b')!;
    const anterior = botao('Testar pedido de Lia', () => {
      anterior.remove();
      mostrar(
        '3 < 3 é falso. O sinal < significa “menor que”. Escolha uma comparação e teste a fila inteira. O sinal = junto de < aceita também a igualdade.',
      );
      const filtro = document.createElement('select');
      filtro.setAttribute('aria-label', 'Operador de comparação');
      for (const op of ['<', '<=', '===', '>=']) filtro.add(new Option(op, op));
      comandos.append(filtro);
      filtro.onchange = () => {
        sinal.textContent = filtro.value;
        plano.lugares = 9;
        objeto.querySelector('p')!.textContent = 'Regra alterada';
        mostrar('Teste um grupo menor, um igual e um maior que o espaço disponível.');
      };
      botao('Rodar os três pedidos', () => {
        const op = filtro.value;
        const aceita = (n: number) =>
          op === '<' ? n < 3 : op === '<=' ? n <= 3 : op === '===' ? n === 3 : n >= 3;
        const falha = [3, 4, 2].find((n) => aceita(n) !== n <= 3);
        objeto.querySelector('p')!.textContent = [2, 3, 4]
          .map((n) => n + ' → ' + (aceita(n) ? 'entra' : 'espera'))
          .join(' · ');
        plano.lugares = aceita(3) ? 12 : 9;
        plano.luz = !falha;
        plano.faixa = aceita(3) ? 'Lotado' : '3 livres';
        mostrar(
          falha === 3
            ? 'Ainda recusou as três pessoas com três lugares livres.'
            : falha === 2
              ? 'Um grupo menor também deve entrar. === exige igualdade exata.'
              : falha
                ? 'Essa regra deixa entrar quatro pessoas onde só cabem três.'
                : 'As três pessoas entraram juntas. O grupo seguinte ficou na espera, sem ultrapassar a lotação.',
          !falha,
        );
      });
    });
    mostrar('A expressão compara o tamanho do grupo com as vagas que ainda existem.');
  },
  'web-sessoes': ({ plano, objeto, falar, mostrar, comandos, campo }) => {
    falar(
      'A escola quer repetir o passeio no domingo. Três estudantes precisam de uma sessão com legenda. Caio abriu a lista e está procurando os horários um a um.',
      'Filtre por vagas e legenda.',
    );
    plano.lugar = 'cabine';
    plano.faixa = 'DOMINGO';
    const dados = [
      [16, 4, false],
      [18, 2, true],
      [20, 5, true],
    ] as const;
    const qtd = campo('Mínimo de vagas', '1', atualizar);
    qtd.type = 'number';
    qtd.min = '1';
    qtd.max = '12';
    const label = document.createElement('label');
    label.innerHTML = '<input type="checkbox"> Apenas com legenda';
    comandos.append(label);
    const sub = label.querySelector('input')!;
    sub.onchange = atualizar;
    let etapa = 0;
    function atualizar() {
      const n = qtd.valueAsNumber;
      const lista = dados.filter(([, v, l]) => v >= n && (!sub.checked || l));
      objeto.innerHTML =
        '<div class="lista">' +
        lista
          .map(
            ([h, v, l]) =>
              '<div><b>' + h + 'h</b>　' + v + ' vagas · ' + (l ? 'com' : 'sem') + ' legenda</div>',
          )
          .join('') +
        '</div>';
      plano.alvo = 35 + lista.length * 62;
      plano.faixa = lista.length + ' opções';
      if (!qtd.validity.valid || !qtd.value) return mostrar('Digite um número inteiro de 1 a 12.');
      if (!lista.length) {
        objeto.querySelector('.lista')!.textContent = 'Nenhuma sessão disponível.';
        mostrar('O filtro funcionou. Não há sessão com tantas vagas. Diminua o mínimo.');
        return;
      }
      if (!etapa && n === 3 && sub.checked) {
        etapa = 1;
        falar(
          'A turma ficou com as 20h. Agora um casal quer ver todas as opções com legenda para duas pessoas. O calendário acima é a oferta original, antes das reservas.',
          'Recupere todos os horários que atendem ao casal.',
        );
      }
      const ok = etapa === 1 && n === 2 && sub.checked;
      mostrar(
        ok
          ? 'O casal pôde escolher entre 18h e 20h. Mudar o filtro recuperou uma sessão sem apagar nenhuma da lista original.'
          : !sub.checked
            ? 'Há sessões sem legenda. Ative a segunda condição para exigir as duas coisas ao mesmo tempo.'
            : 'Compare as vagas com o tamanho do grupo. Um mínimo alto demais esconde sessões que serviriam.',
        ok,
      );
    }
    atualizar();
  },
  'web-formulario': ({ plano, objeto, falar, mostrar, campo }) => {
    falar(
      'O primeiro lote de ingressos gratuitos acabou em segundos. A escola pediu de um a três por pessoa. O campo aceita até doze. Faça o teste com quatro antes de mexer no limite.',
      'Descubra por que o formulário aceita quatro.',
    );
    plano.lugar = 'cabine';
    plano.faixa = 'PEDIDOS';
    objeto.innerHTML =
      '<form class="pedido" novalidate><label>Ingressos<input type="number" min="1" max="12" step="1" required value="4"></label><button>Conferir pedido</button></form>';
    const form = objeto.querySelector('form')!,
      pedido = form.querySelector('input')!;
    let editou = false,
      recusou = false;
    const max = campo('Limite do HTML · max', '12', (v) => {
      pedido.max = v;
      recusou = false;
      mostrar('Agora envie um pedido acima do limite e confira o bloqueio no formulário.');
    });
    max.disabled = true;
    max.inputMode = 'numeric';
    form.onsubmit = (e) => {
      e.preventDefault();
      const v = pedido.validity;
      plano.luz = false;
      if (!editou) {
        editou = true;
        max.disabled = false;
        max.focus();
        max.select();
        mostrar(
          'O navegador compara com max, que ainda vale 12. Troque pelo limite combinado e teste de novo.',
        );
        return;
      }
      if (Number(max.value) !== 3 || pedido.max !== '3')
        return mostrar('A escola permite até três por pessoa. Use só o número no limite.');
      if (v.valueMissing || v.badInput) return mostrar('O campo é obrigatório. Digite uma quantidade.');
      if (v.rangeUnderflow || v.stepMismatch)
        return mostrar('Cada pedido precisa de pelo menos um ingresso inteiro.');
      if (v.rangeOverflow) {
        recusou = true;
        plano.faixa = 'RECUSADO';
        mostrar(
          'O navegador detectou um valor acima de max. Agora confira se um pedido no limite exato ainda passa.',
        );
        return;
      }
      const ok = recusou && pedido.valueAsNumber === 3;
      plano.luz = ok;
      plano.faixa = ok ? '3 INGRESSOS' : 'PERMITIDO';
      mostrar(
        ok
          ? 'O formulário bloqueou o excesso e aceitou três. Antes de gravar uma reserva, o servidor também precisa conferir a quantidade.'
          : recusou
            ? 'Esse valor é permitido. Teste o maior pedido válido.'
            : 'O pedido passou. Confira também se o primeiro valor acima do limite é rejeitado.',
        ok,
      );
    };
    pedido.oninput = () => mostrar('Confira o pedido para ver o resultado da validação.');
    mostrar('A verificação acontece neste navegador. Nenhum ingresso real será reservado.');
  },
};
