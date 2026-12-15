import type { Cena } from './tipos';

export const dados: Record<string, Cena> = {
  'web-agenda': ({ plano, falar, objeto, botao, mostrar, campo }) => {
    plano.lugar = 'cabine';
    plano.faixa = 'SEM AGENDA';
    falar(
      'Caio atualizou a planilha do domingo. Na cabine ainda está escrito “sem agenda”. O arquivo chegou ao site, mas a página precisa pedir os dados e encontrar a informação certa dentro deles.',
      'Busque o arquivo e encontre as vagas das 18h.',
    );
    const receber = botao('Buscar agenda.json', async () => {
      receber.disabled = true;
      const registro = document.createElement('pre');
      objeto.replaceChildren(registro);
      registro.textContent = 'GET /curso/kit/agenda.json';
      mostrar('O navegador pediu o arquivo. Aguardando a resposta…');
      try {
        const r = await fetch('/curso/kit/agenda.json', { cache: 'no-store' });
        if (!r.ok) throw Error(String(r.status));
        const { sessoes } = (await r.json()) as { sessoes: { hora: number; vagas: number }[] };
        if (!registro.isConnected) return;
        registro.textContent =
          'HTTP ' +
          r.status +
          ' · sessoes\n' +
          sessoes.map((s, i) => '[' + i + '] hora ' + s.hora + ' · vagas ' + s.vagas).join('\n');
        receber.remove();
        plano.faixa = 'HTTP 200';
        plano.alvo = 151;
        const i = campo('Índice em sessoes[ ].vagas', '', (v) => {
          const n = Number(v);
          if (!v.trim() || !Number.isInteger(n) || !sessoes[n]) {
            mostrar('O número entre colchetes indica a posição na lista. A primeira é 0.');
            return;
          }
          const s = sessoes[n];
          plano.faixa = s.hora + 'h · ' + s.vagas + ' vagas';
          plano.luz = s.hora === 18;
          mostrar(
            plano.luz
              ? 'O painel agora mostra as duas vagas de 18h. A resposta trouxe a lista inteira. Seu código extraiu uma propriedade de uma sessão.'
              : 'Esse índice aponta para as ' +
                  s.hora +
                  'h. Procure a linha de 18h e observe o número à esquerda.',
            plano.luz,
          );
        });
        i.inputMode = 'numeric';
        i.focus();
        mostrar(
          '200 indica que o arquivo chegou. JSON organiza esses dados em texto. Na lista interpretada pelo navegador, a primeira posição é 0. Digite a posição das 18h.',
        );
      } catch {
        if (!registro.isConnected) return;
        registro.textContent = 'Agenda indisponível';
        receber.disabled = false;
        mostrar('Não foi possível ler a agenda. Confira a conexão e tente novamente.');
      }
    });
    objeto.innerHTML = '<pre>agenda.json → ? → painel</pre>';
    mostrar('A consulta vai ler um arquivo real deste site. Os dados da sessão são fictícios.');
  },
  'web-preferencia': ({ plano, falar, objeto, botao, mostrar }) => {
    plano.lugar = 'cabine';
    plano.faixa = 'ESCOLHA';
    falar(
      'Lia escolheu a sessão das 18h e foi olhar o ônibus em outra aba. Quando voltou, o celular tinha recarregado a página. Será que a escolha sobreviveu?',
      'Reabra o painel e recupere a escolha de Lia.',
    );
    const chave = 'cinema.exemplo.preferencia';
    let hora = '18',
      perdeu = false,
      gravou = false;
    function desenhar() {
      plano.faixa = hora ? hora + 'h' : 'SEM ESCOLHA';
      objeto.innerHTML = '<div class="celular"><small>Agenda da Lia</small><b></b></div>';
      objeto.querySelector('b')!.textContent = hora ? hora + 'h · sem reserva' : 'Escolha um horário';
    }
    const escolher = botao('Escolher 18h', () => {
      hora = '18';
      desenhar();
      mostrar('A variável tem o valor 18. Guarde a preferência antes de reabrir.');
    });
    const guardar = botao('Guardar neste navegador', () => {
      if (!hora) return mostrar('Primeiro escolha um horário.');
      try {
        localStorage.setItem(chave, hora);
        gravou = true;
        mostrar('setItem guardou o texto “18” neste navegador. Reabra o painel para testar a leitura.');
      } catch {
        mostrar(
          'O navegador bloqueou o armazenamento local. Libere o armazenamento deste site para experimentar.',
        );
      }
    });
    escolher.hidden = guardar.hidden = true;
    botao('Reabrir painel', () => {
      try {
        hora = perdeu && gravou ? localStorage.getItem(chave) || '' : '';
        perdeu = true;
        guardar.hidden = escolher.hidden = false;
        desenhar();
        plano.luz = hora === '18';
        mostrar(
          plano.luz
            ? 'getItem leu o horário mesmo depois de recriar o painel. Lia ainda precisa confirmar a vaga na bilheteria.'
            : 'A escolha existia só numa variável da página. Escolha 18h, guarde com localStorage e reabra para conferir.',
          plano.luz,
        );
      } catch {
        mostrar('Este navegador bloqueou a leitura do armazenamento.');
      }
    });
    desenhar();
    mostrar(
      'Vamos simular a reabertura só deste painel. A gravação da preferência usa o armazenamento real do navegador.',
    );
  },
  'web-testes': ({ plano, falar, objeto, campo, botao, mostrar }) => {
    plano.lugar = 'sala';
    plano.lugares = 11;
    plano.faixa = '1 LIVRE';
    falar(
      'Lembra do grupo que não conseguia ocupar as últimas cadeiras? A regra antiga voltou numa cópia do site. Os testes existentes verificam pedidos de dois e de quatro para três vagas. Ambos passam.',
      'Escreva um teste que revele a falha.',
    );
    let corrigido = false;
    const pedido = campo('Pessoas para uma vaga', '2', () =>
      mostrar('Execute o teste com esse novo pedido.'),
    );
    pedido.inputMode = 'numeric';
    const corrigir = botao('Corrigir a regra para <=', () => {
      corrigido = true;
      corrigir.hidden = true;
      objeto.innerHTML = '<pre>pedido <= livres\nTestes aguardando execução</pre>';
      mostrar('Rode os testes de novo, incluindo o caso que falhou. A correção precisa funcionar nos três.');
    });
    corrigir.hidden = true;
    botao('Rodar testes', () => {
      const n = Number(pedido.value);
      if (!Number.isInteger(n) || n < 1 || n > 12) return mostrar('Use uma quantidade inteira de 1 a 12.');
      const casos = [
        [2, 3, true],
        [4, 3, false],
        [n, 1, n === 1],
      ] as const;
      const resultados = casos.map(([p, v, esperado]) => ({
        p,
        v,
        esperado,
        ok: (corrigido ? p <= v : p < v) === esperado,
      }));
      const erro = resultados.some((r) => !r.ok);
      objeto.innerHTML =
        '<div class="lista">' +
        resultados
          .map((r) => '<div>' + r.p + ' para ' + r.v + ' · ' + (r.ok ? 'passou' : 'falhou') + '</div>')
          .join('') +
        '</div>';
      plano.faixa = erro ? '1 FALHA' : '3 PASSARAM';
      plano.luz = !erro && corrigido && n === 1;
      plano.lugares = plano.luz ? 12 : 11;
      if (erro) corrigir.hidden = false;
      mostrar(
        erro
          ? 'Esperávamos que uma pessoa entrasse. A regra devolveu falso. O teste reproduziu a reclamação de Lia.'
          : plano.luz
            ? 'O caso que falhava agora passa e os outros dois continuam válidos. A equipe pode rodar os três em cada alteração.'
            : 'Tudo passou, mas o problema aparece quando o pedido ocupa a última cadeira. Mude o tamanho do grupo.',
        plano.luz,
      );
    });
    objeto.innerHTML = '<pre>pedido &lt; livres\n2 para 3 · passou\n4 para 3 · passou</pre>';
    mostrar(
      'Queremos que o teste falhe primeiro. A sala tem uma vaga. Que pedido deveria entrar, mas a regra < rejeita?',
    );
  },
  'web-api': ({ plano, falar, objeto, botao, mostrar, comandos }) => {
    plano.lugar = 'sala';
    plano.lugares = 11;
    plano.faixa = '1 LIVRE';
    falar(
      'Dois celulares abriram o cartaz no mesmo instante. Os dois mostram uma cadeira livre. Lia toca em reservar e Rui faz o mesmo antes de atualizar a página. Quem decide se ainda há lugar?',
      'Envie os dois pedidos na ordem que quiser.',
    );
    let vagas = 1;
    const enviou = new Set<string>();
    objeto.innerHTML = '<div class="duas-telas"></div>';
    const telas = objeto.firstElementChild as HTMLElement;
    for (const nome of ['Lia', 'Rui']) {
      const b = botao(
        nome + ' · 1 vaga',
        () => {
          if (enviou.has(nome)) return;
          enviou.add(nome);
          b.disabled = true;
          const aceito = vagas > 0;
          if (aceito) vagas--;
          b.textContent = nome + (aceito ? ' · 201 ✓' : ' · 409');
          plano.lugares = 12 - vagas;
          plano.faixa = 'LOTADO';
          plano.luz = true;
          mostrar(
            aceito
              ? '201 · Reserva criada. O segundo celular ainda mostra uma vaga antiga. Tente reservar por ele.'
              : '409 · Conflito. A segunda tela estava desatualizada. O servidor consultou o saldo de novo e evitou vender a mesma cadeira duas vezes.',
            !aceito,
          );
        },
        telas,
      );
    }
    const a = document.createElement('a');
    a.href = '/curso/kit/bilheteria.mjs';
    a.download = 'bilheteria.mjs';
    a.textContent = 'Baixar bilheteria.mjs';
    comandos.append(a);
    const info = document.createElement('p');
    info.textContent =
      'Os celulares usam uma simulação. Para testar a API local, salve o arquivo e abra o terminal na pasta dele. Execute node bilheteria.mjs e abra http://127.0.0.1:3030/ em duas abas.';
    comandos.append(info);
    mostrar(
      'Cada botão envia um pedido de reserva. A API é o conjunto de regras para falar com o servidor. Aqui, GET consulta e POST tenta reservar.',
    );
  },
};
