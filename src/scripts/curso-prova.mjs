import { agir, controles, iniciar, roteiro } from '../curso/prova-estado.mjs';
import { criarPalco } from '../curso/prova-palco.mjs';
import { buscarProgresso, concluirNaConta, ErroCurso } from './curso-conta';

const abertura = {
  heading: 'Uma mensagem antes da aula',
  prompt: '“Bia, só tenho papel, livros e fichas. Dá pra mostrar como uma dobra muda a resistência da folha?” A professora quer repetir a experiência com a turma. Nosso canal vai mostrar só as mãos e a mesa. Vamos planejar o que precisa aparecer.',
  acao: { id: 'abrir-pauta', label: 'Examinar o pedido da professora' },
};
const etapa = ['pauta', 'ponte', 'horas', 'app'];
const principal = new Set([abertura.acao.id, 'filmar-ponte', 'ir-horas', 'ir-app', 'filmar-app', 'concluir']);
const grupos = {
  ponte: [
    { nome: 'Folha plana', ids: ['a-mais', 'a-menos'] },
    { nome: 'Sanfona', ids: ['b-mais', 'b-menos', 'vao-15', 'vao-20'] },
    { nome: 'As duas pontes', ids: ['par-mais', 'par-menos', 'zerar'] },
    { nome: 'Câmera', ids: ['plano-aberto', 'plano-fechado', 'filmar-ponte'] },
  ],
  app: [
    { nome: 'Versões', ids: ['app-a-menu', 'app-a-horario', 'app-b-horario', 'app-reiniciar'] },
    { nome: 'Câmera', ids: ['filmar-app'] },
  ],
};
const pincel = {
  'pauta-professora': [145, 66, 221, 144],
  'pauta-engenharia': [298, 30, 149, 34],
  'a-mais': [53, 99, 165, 70],
  'b-mais': [264, 99, 166, 70],
  'vao-15': [276, 171, 136, 31],
  'vao-20': [276, 171, 136, 31],
  'filmar-ponte': [402, 39, 58, 40],
  'hora-simples': [56, 69, 202, 141],
  'hora-vinheta': [283, 86, 142, 113],
  'app-a-menu': [102, 95, 96, 46],
  'app-a-horario': [102, 95, 96, 46],
  'app-b-horario': [281, 95, 96, 46],
};
const nomesCurtos = {
  'a-mais': 'Pôr ficha',
  'a-menos': 'Tirar ficha',
  'b-mais': 'Pôr ficha',
  'b-menos': 'Tirar ficha',
  'par-mais': 'Uma ficha em cada',
  'par-menos': 'Tirar uma de cada',
  'plano-aberto': 'Abrir o quadro',
  'plano-fechado': 'Fechar o quadro',
};

function situacao(s) {
  if (s.stage === 'ponte') {
    const fichas = total => total + (total === 1 ? ' ficha' : ' fichas');
    const leitura = 'Plana: ' + fichas(s.a) + '. Sanfona: ' + fichas(s.b) + '. Vãos: 15 e ' + s.gap + ' cm.';
    const ponto = (s.a >= 3 ? ' A folha plana cedeu.' : '') + (s.b >= 7 ? ' A sanfona cedeu.' : '');
    const quadro = s.frame === 'wide' ? ' As duas pontes estão no quadro.' : ' O quadro corta a segunda ponte.';
    return leitura + ponto + quadro;
  }
  if (s.stage === 'app') {
    const telaA = ['início', 'menu', 'terça, 14h'][s.appA];
    const telaB = ['início', 'terça, 14h'][s.appB];
    const passosA = s.appA === 1 ? '1 toque' : s.appA + ' toques';
    const passosB = s.appB === 1 ? '1 toque' : '0 toques';
    return 'A mostra ' + telaA + ' (' + passosA + '). B mostra ' + telaB + ' (' + passosB + ').';
  }
  return '';
}

export function montarProva(raiz, aula, usuario) {
  const obter = atributo => raiz.querySelector('[' + atributo + ']');
  const palco = obter('data-prova-palco');
  const atos = obter('data-prova-controles');
  const alvos = obter('data-prova-alvos');
  const titulo = obter('data-prova-titulo');
  const questao = obter('data-prova-instrucao');
  const verificacao = obter('data-prova-verificacao');
  const resposta = obter('data-prova-resposta');
  const fim = obter('data-prova-fim');
  const concluir = obter('data-prova-concluir');
  const registro = obter('data-prova-registro');
  const reentrar = obter('data-prova-reentrar');
  const reiniciar = obter('data-prova-reiniciar');
  obter('data-prova-pratica-texto').textContent = aula.practice.prompt;
  obter('data-prova-pratica-modelo').textContent = aula.practice.template;

  const eventos = new AbortController();
  const signal = eventos.signal;
  let s = iniciar();
  let aberturaVisivel = true;
  let concluida = false;
  let gravando = false;
  let ativo = true;
  let avisoFinal = '';
  const cena = criarPalco(palco, s);

  function acaoHTML(acao) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'prova-acao' + (principal.has(acao.id) ? ' prova-principal' : '');
    botao.dataset.provaAcao = acao.id;
    botao.setAttribute('aria-label', acao.label);
    botao.textContent = nomesCurtos[acao.id] ?? acao.label;
    return botao;
  }

  function progredir(id, peloBotao) {
    if (aberturaVisivel) {
      if (id !== abertura.acao.id) return;
      aberturaVisivel = false;
      mostrar();
      titulo.focus();
      return;
    }
    const etapaAnterior = s.stage;
    s = agir(s, id);
    mostrar();
    if (s.stage !== etapaAnterior) {
      titulo.focus();
    } else if (peloBotao) {
      const alvo = atos.querySelector('[data-prova-acao="' + id + '"]') ?? atos.querySelector('button');
      alvo?.focus({ preventScroll: true });
    }
  }

  function mostrar() {
    const { heading, prompt } = aberturaVisivel ? abertura : roteiro(s);
    const disponiveis = aberturaVisivel ? [abertura.acao] : controles(s);
    raiz.toggleAttribute('data-prova-abertura', aberturaVisivel);
    raiz.dataset.provaEstado = s.stage;
    palco.dataset.provaPlano = s.frame;
    titulo.textContent = s.stage === 'fim' && !concluida ? 'Ensaio concluído' : heading;
    questao.textContent = prompt;
    const estadoVisivel = situacao(s);
    if (verificacao.textContent !== estadoVisivel) verificacao.textContent = estadoVisivel;
    resposta.textContent = s.notice;
    const passo = aberturaVisivel ? -1 : etapa.indexOf(s.stage);
    for (const no of raiz.querySelectorAll('[data-prova-etapa]')) {
      const indice = etapa.indexOf(no.dataset.provaEtapa);
      const atual = passo === indice;
      no.dataset.estado = atual ? 'atual' : (indice < passo || s.stage === 'fim' ? 'pronta' : '');
      if (atual) no.setAttribute('aria-current', 'step');
      else no.removeAttribute('aria-current');
    }

    atos.replaceChildren();
    const livres = new Map(disponiveis.map(acao => [acao.id, acao]));
    for (const grupo of grupos[s.stage] ?? []) {
      const bloco = document.createElement('div');
      bloco.className = 'prova-grupo';
      const nome = document.createElement('span');
      nome.textContent = grupo.nome;
      bloco.append(nome);
      for (const id of grupo.ids) {
        const a = livres.get(id);
        if (!a) continue;
        bloco.append(acaoHTML(a));
        livres.delete(id);
      }
      if (bloco.childElementCount > 1) atos.append(bloco);
    }
    for (const a of livres.values()) atos.append(acaoHTML(a));
    atos.hidden = !disponiveis.length;
    const pautaAntesDoPalco = resposta.nextElementSibling === palco;
    if (s.stage === 'pauta' && !pautaAntesDoPalco) palco.before(atos, resposta);
    if (s.stage !== 'pauta' && pautaAntesDoPalco) verificacao.after(atos, resposta);

    alvos.replaceChildren();
    for (const acao of disponiveis) {
      const caixa = pincel[acao.id];
      if (!caixa) continue;
      const [x, y, w, h] = caixa;
      const alvo = document.createElement('span');
      alvo.dataset.provaAlvo = acao.id;
      alvo.title = acao.label;
      Object.assign(alvo.style, { left: x / 4.8 + '%', top: y / 2.7 + '%', width: w / 4.8 + '%', height: h / 2.7 + '%' });
      alvos.append(alvo);
    }
    fim.hidden = s.stage !== 'fim';
    reiniciar.hidden = aberturaVisivel;
    concluir.hidden = concluida;
    concluir.disabled = gravando;
    registro.textContent = avisoFinal;
    cena.desenhar(s);
  }

  atos.addEventListener('click', event => {
    const id = event.target.closest('[data-prova-acao]')?.dataset.provaAcao;
    if (id) progredir(id, true);
  }, { signal });
  alvos.addEventListener('click', event => {
    const id = event.target.closest('[data-prova-alvo]')?.dataset.provaAlvo;
    if (id) progredir(id, false);
  }, { signal });
  reiniciar.addEventListener('click', () => {
    s = iniciar();
    aberturaVisivel = true;
    reentrar.hidden = true;
    mostrar();
    titulo.focus();
  }, { signal });

  concluir.addEventListener('click', async () => {
    if (s.stage !== 'fim' || gravando || concluida) return;
    gravando = true;
    concluir.disabled = true;
    registro.textContent = 'Salvando progresso…';
    reentrar.hidden = true;
    try {
      const dados = await concluirNaConta(aula.id, usuario);
      if (!ativo) return;
      concluida = dados.completed.includes(aula.id);
      avisoFinal = concluida ? 'Aula concluída. Seu saldo agora é de ' + dados.coins + ' moedas.' : 'Tente salvar novamente.';
      concluir.hidden = concluida;
      registro.textContent = avisoFinal;
      if (concluida) {
        titulo.textContent = roteiro(s).heading;
        registro.focus({ preventScroll: true });
      }
    } catch (error) {
      if (!ativo) return;
      const expirou = error instanceof ErroCurso && error.status === 401;
      avisoFinal = expirou ? 'Sua sessão terminou. Entre novamente para salvar.' : 'O progresso não pôde ser salvo. Tente novamente.';
      registro.textContent = avisoFinal;
      reentrar.hidden = !expirou;
    } finally {
      gravando = false;
      concluir.disabled = false;
    }
  }, { signal });

  void buscarProgresso(usuario).then(progresso => {
    if (!ativo || gravando || concluida || !progresso?.completed.includes(aula.id)) return;
    concluida = true;
    avisoFinal = 'Esta aula já consta como concluída.';
    concluir.hidden = true;
    registro.textContent = avisoFinal;
    if (s.stage === 'fim') titulo.textContent = roteiro(s).heading;
  }).catch(() => {});

  mostrar();
  return () => {
    ativo = false;
    eventos.abort();
    cena.fechar();
  };
}
