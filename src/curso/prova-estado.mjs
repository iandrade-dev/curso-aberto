const VAO_A = 15;
const LIMITE_A = 3;
const LIMITE_B = 7;

/**
 * @typedef {object} Estado
 * @property {'pauta'|'ponte'|'horas'|'app'|'fim'} stage
 * @property {number} a
 * @property {number} b
 * @property {number} gap
 * @property {'close'|'wide'} frame
 * @property {boolean} filmed
 * @property {'simples'|'vinheta'|'sem-revisao'|null} plan
 * @property {number} appA
 * @property {number} appB
 * @property {boolean} appRecorded
 * @property {boolean} appDecidido
 * @property {string} notice
 */

/** @returns {Estado} */
export function iniciar() {
  return {
    stage: 'pauta',
    a: 0,
    b: 0,
    gap: 20,
    frame: 'close',
    filmed: false,
    plan: null,
    appA: 0,
    appB: 0,
    appRecorded: false,
    appDecidido: false,
    notice: '',
  };
}

/** @param {Estado} s */
export function controles(s) {
  switch (s.stage) {
    case 'pauta':
      return [
        { id: 'pauta-professora', label: 'Demonstrar duas pontes de papel para a turma' },
        { id: 'pauta-engenharia', label: 'Explicar como vários tipos de ponte suportam carga' },
      ];
    case 'ponte':
      if (s.filmed) return [{ id: 'ir-horas', label: 'Planejar o episódio' }];
      return [
        s.gap === VAO_A
          ? { id: 'vao-20', label: 'Ajustar vão de B para 20 cm' }
          : { id: 'vao-15', label: 'Ajustar vão de B para 15 cm' },
        { id: 'a-mais', label: 'Pôr ficha em A' },
        { id: 'a-menos', label: 'Retirar ficha de A' },
        { id: 'b-mais', label: 'Pôr ficha em B' },
        { id: 'b-menos', label: 'Retirar ficha de B' },
        { id: 'par-mais', label: 'Pôr uma ficha em cada ponte' },
        { id: 'par-menos', label: 'Retirar uma ficha de cada ponte' },
        { id: 'zerar', label: 'Remontar sem fichas' },
        s.frame === 'wide'
          ? { id: 'plano-fechado', label: 'Fechar o plano' }
          : { id: 'plano-aberto', label: 'Abrir o plano' },
        { id: 'filmar-ponte', label: 'Gravar o teste' },
      ];
    case 'horas': {
      const opcoes = [
        { id: 'hora-simples', label: '30 min pesquisa · 40 min gravação · 30 min edição · 20 min revisão' },
        { id: 'hora-vinheta', label: '30 min pesquisa · 70 min vinheta · 20 min revisão' },
        { id: 'hora-sem-revisao', label: '30 min pesquisa · 40 min gravação · 30 min edição' },
      ];
      if (s.plan === 'simples') opcoes.push({ id: 'ir-app', label: 'Testar outro episódio' });
      return opcoes;
    }
    case 'app': {
      if (s.appDecidido) return [{ id: 'concluir', label: 'Concluir a aula' }];
      if (s.appRecorded) {
        return [
          { id: 'app-diferentes', label: 'As versões exibiram horários diferentes para a feira' },
          { id: 'app-evidencia', label: 'A versão B mostrou o mesmo horário com um toque a menos' },
          { id: 'app-sempre', label: 'A versão B leva menos tempo para realizar a tarefa' },
        ];
      }
      const opcoes = [];
      if (s.appA === 0) opcoes.push({ id: 'app-a-menu', label: 'Abrir menu no app A' });
      if (s.appA === 1) opcoes.push({ id: 'app-a-horario', label: 'Abrir horário no app A' });
      if (s.appB === 0) opcoes.push({ id: 'app-b-horario', label: 'Abrir horário no app B' });
      opcoes.push(
        { id: 'app-reiniciar', label: 'Voltar às telas iniciais' },
        { id: 'filmar-app', label: 'Gravar a comparação' },
      );
      return opcoes;
    }
    default:
      return [];
  }
}

/**
 * @param {Estado} s
 * @param {number} deltaA
 * @param {number} deltaB
 * @returns {Estado}
 */
function moverCarga(s, deltaA, deltaB) {
  const a = s.a + deltaA;
  const b = s.b + deltaB;
  if (a > LIMITE_A || b > LIMITE_B) {
    const ponte = a > LIMITE_A ? 'A' : 'B';
    return { ...s, notice: `A ponte ${ponte} cedeu. Remonte essa ponte para pôr mais fichas.` };
  }
  if (a < 0 || b < 0) {
    const notice = deltaA && deltaB
      ? 'Retirar um par exige uma ficha em cada ponte.'
      : 'Essa ponte está sem fichas.';
    return { ...s, notice };
  }

  let notice = '';
  if ((s.a === LIMITE_A && deltaA < 0) || (s.b === LIMITE_B && deltaB < 0)) {
    notice = 'Bancada remontada com menos fichas.';
  }
  return { ...s, a, b, notice };
}

/** @param {Estado} s @returns {Estado} */
function filmarPonte(s) {
  if (s.gap !== VAO_A) {
    return { ...s, notice: 'Os vãos diferem. A distância entre os apoios também pode mudar o resultado.' };
  }
  if (s.frame !== 'wide') {
    return { ...s, notice: 'Parte da bancada ficou fora do quadro. Mostre as duas pontes e seus apoios.' };
  }
  if (s.a !== s.b) {
    return { ...s, notice: 'As cargas diferem. Compare o que acontece com a mesma carga.' };
  }
  if (s.a !== LIMITE_A) {
    return { ...s, notice: 'As duas pontes seguem em pé. Teste outra carga para observar uma diferença.' };
  }
  return { ...s, filmed: true, notice: 'Na simulação, A cedeu e B ficou em pé com a mesma carga.' };
}

/**
 * @param {Estado} s
 * @param {string} id
 * @returns {Estado}
 */
export function agir(s, id) {
  if (!controles(s).some((controle) => controle.id === id)) return s;

  switch (id) {
    case 'pauta-professora':
      return { ...s, stage: 'ponte', notice: '' };
    case 'pauta-engenharia':
      return { ...s, notice: 'Esse tema pede mais medições. A professora precisa de um teste curto que possa repetir.' };
    case 'vao-15':
      return { ...s, gap: VAO_A, notice: '' };
    case 'vao-20':
      return { ...s, gap: 20, notice: '' };
    case 'a-mais':
      return moverCarga(s, 1, 0);
    case 'a-menos':
      return moverCarga(s, -1, 0);
    case 'b-mais':
      return moverCarga(s, 0, 1);
    case 'b-menos':
      return moverCarga(s, 0, -1);
    case 'par-mais':
      return moverCarga(s, 1, 1);
    case 'par-menos':
      return moverCarga(s, -1, -1);
    case 'zerar':
      return { ...s, a: 0, b: 0, notice: '' };
    case 'plano-aberto':
      return { ...s, frame: 'wide', notice: '' };
    case 'plano-fechado':
      return { ...s, frame: 'close', notice: '' };
    case 'filmar-ponte':
      return filmarPonte(s);
    case 'ir-horas':
      return { ...s, stage: 'horas', notice: '' };
    case 'hora-simples':
      return { ...s, plan: 'simples', notice: 'Cabe em 2 horas com tempo para filmar e conferir a prova.' };
    case 'hora-vinheta':
      return { ...s, plan: 'vinheta', notice: 'A vinheta tomou o tempo de gravação. Reserve tempo para filmar a prova.' };
    case 'hora-sem-revisao':
      return { ...s, plan: 'sem-revisao', notice: 'Sobram 20 minutos. Use-os para conferir se o resultado aparece no quadro.' };
    case 'ir-app':
      return { ...s, stage: 'app', notice: '' };
    case 'app-a-menu':
      return { ...s, appA: 1, notice: '' };
    case 'app-a-horario':
      return { ...s, appA: 2, notice: '' };
    case 'app-b-horario':
      return { ...s, appB: 1, notice: '' };
    case 'app-reiniciar':
      return { ...s, appA: 0, appB: 0, notice: '' };
    case 'filmar-app':
      if (s.appA !== 2 || s.appB !== 1) {
        return { ...s, notice: 'Mostre a tela com o horário nas duas versões para comparar os caminhos.' };
      }
      return { ...s, appRecorded: true, notice: 'Percursos gravados. Compare as telas de destino e os toques.' };
    case 'app-evidencia':
      return { ...s, appDecidido: true, notice: 'Neste ensaio, B chegou ao mesmo horário com um toque a menos.' };
    case 'app-sempre':
      return { ...s, notice: 'A gravação compara o número de toques em uma tarefa. Para falar de velocidade, seria preciso medir o tempo.' };
    case 'app-diferentes':
      return { ...s, notice: 'Confira o dia e a hora nas duas telas de destino.' };
    case 'concluir':
      return { ...s, stage: 'fim', notice: '' };
    default:
      return s;
  }
}

/** @param {Estado} s */
export function roteiro(s) {
  switch (s.stage) {
    case 'pauta':
      return {
        heading: 'Escolha o recorte',
        prompt: 'Uma professora tem dez minutos antes da aula e precisa de um teste com materiais comuns.',
      };
    case 'ponte':
      return {
        heading: 'Bancada de Papel',
        prompt: s.filmed
          ? 'O teste simulado está gravado. Planeje o episódio.'
          : 'Apoie cada folha entre dois livros. A está lisa e B foi dobrada em sanfona. Iguale o vão entre livros, abra o quadro para mostrar os apoios e ponha uma ficha em cada folha por vez. Pare quando uma ceder.',
      };
    case 'horas':
      return { heading: 'Duas horas de produção', prompt: 'Escolha um plano para fechar o piloto.' };
    case 'app': {
      let prompt = 'A professora pediu outro vídeo para a feira da escola. Aplique o mesmo método ao aplicativo. Procure o horário nas duas versões e grave os dois caminhos.';
      if (s.appRecorded) prompt = 'Que afirmação esta gravação sustenta?';
      if (s.appDecidido) prompt = 'Você comparou a mesma tarefa nas duas versões.';
      return { heading: 'Horário da feira', prompt };
    }
    case 'fim':
      return { heading: 'Aula concluída', prompt: 'No seu piloto, filme o teste e mostre como chegou ao resultado.' };
  }
}
