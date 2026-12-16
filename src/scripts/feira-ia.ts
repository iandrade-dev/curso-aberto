import { criarPalco } from '../curso/prova-palco.mjs';
import { desenharFeiraIa } from '../curso/feira-ia-cena.mjs';
import type { EstadoEconomiaFeira } from './feira-economia';
import { criarSessaoFeira } from './feira-sessao';

const roteiro = {
  chegada: ['Chegada', 'A barraca abre amanhã', 'Lia já se inscreveu para ajudar na feira. Antes de sair do trabalho, ela precisa combinar a troca de turno com outra pessoa. Abra o terminal e acompanhe a primeira tentativa dela.'],
  terminal: ['Chegada', 'Onde está minha escala?', 'Explore o menu antes de pedir uma mudança à IA. Em qual tela aparece o turno? Compare seu caminho com o de Lia.'],
  clique: ['Chegada', 'Lia escolheu “Inscrição”.', 'Ela já é voluntária. O horário estava certo, mas o nome “Agenda” não ajudou Lia a encontrá-lo.'],
  pedido: ['Pedido à IA', 'O que a IA deve mudar?', 'A equipe pediu para “melhorar o site”. Qual pedido ajuda Lia e mantém a escala que já funciona?'],
  teste: ['Pedido à IA', 'Como saber se ficou mais fácil?', 'Depois da troca de nome, como você testaria se outra pessoa consegue encontrar o turno sozinha?'],
  envio: ['Pedido à IA', 'Seu pedido está pronto.', 'Você escolheu a mudança e como avaliar o resultado. Envie o pedido ao agente desta simulação.'],
  entrega: ['Teste', 'O que a IA entregou?', 'A IA trocou o texto de “Agenda” para “Meus turnos”. O endereço do link continua sendo #turnos. Abra a prévia e confira se o horário aparece.'],
  preview: ['Teste', 'Experimente o site alterado.', 'Abra “Meus turnos” no monitor. Você está testando se o link da entrega funciona.'],
  prova: ['Teste', 'O link abriu a escala.', 'Seu clique mostrou terça-feira, às 14h. Para descobrir se o nome ajuda outra pessoa, peça que encontre o turno e observe o primeiro clique dela.'],
  desafio: ['Desafio', 'Qual versão você publicaria?', 'Ravi quer saber onde retirar uma cesta. No site original, o link se chama “Informações”. Abra as duas versões da IA e teste para onde o novo nome, “Onde retirar”, leva.'],
  fim: ['Desafio', 'Você verificou a entrega da IA.', 'As duas versões diziam “Onde retirar”. Na A, você abriu um cadastro. Na B, descobriu que a cesta de Ravi está na mesa 2.'],
  bonus: ['Desafio extra', 'A retirada ficou salva?', 'A cesta 08 já foi entregue. Marque a retirada na lista da feira.'],
  bonusMarcado: ['Desafio extra', 'A lista mostra “Retirada”.', 'O registro precisa continuar assim quando alguém abrir a lista de novo. Recarregue para conferir.'],
  bonusErro: ['Desafio extra', 'A cesta voltou para “A retirar”.', 'A mudança desapareceu ao recarregar. Qual correção você pediria à IA?'],
  bonusTeste: ['Desafio extra', 'Teste a correção.', 'A IA alterou como a lista guarda as retiradas. A cesta 08 foi marcada de novo. Recarregue a lista para testar o resultado.'],
  bonusFim: ['Desafio extra', 'Agora a retirada ficou salva.', 'Depois de recarregar, a cesta 08 continuou como “Retirada”. Você repetiu o teste que antes mostrava o erro.'],
} as const;
type Passo = keyof typeof roteiro;
type Versao = '' | 'a' | 'b';
type Escolha = Versao | 'ambas';

function estadoInicial() {
  return {
    passo: 'chegada' as Passo, treino: false, versao: '' as Versao,
    abriu: false, viuA: false, viuB: false, escolha: '' as Escolha,
    ultimaFalha: '' as Escolha, tentativa: '', concluida: false, voltaExtra: 'chegada' as 'chegada' | 'fim',
  };
}
function recuperar(valor: unknown) {
  const s = estadoInicial();
  if (!valor || typeof valor !== 'object') return s;
  const v = valor as Record<string, unknown>;
  if (typeof v.passo !== 'string' || !Object.hasOwn(roteiro, v.passo)) return s;
  s.passo = v.passo as Passo;
  for (const k of ['treino', 'abriu', 'viuA', 'viuB', 'concluida'] as const) s[k] = v[k] === true;
  if (v.versao === 'a' || v.versao === 'b') s.versao = v.versao;
  for (const k of ['escolha', 'ultimaFalha'] as const) {
    if (v[k] === 'a' || v[k] === 'b' || v[k] === 'ambas') s[k] = v[k];
  }
  if (typeof v.tentativa === 'string') s.tentativa = v.tentativa;
  if (v.voltaExtra === 'fim') s.voltaExtra = 'fim';
  return s;
}

function iniciarFeira(raiz: HTMLElement) {
  if (raiz.dataset.ativa) return;
  raiz.dataset.ativa = 'true';
  const el = <T extends HTMLElement = HTMLElement>(q: string) => raiz.querySelector<T>(q)!;
  const acoes = el('[data-acoes]');
  const retorno = el('[data-retorno]');
  const titulo = el('#feira-passo');
  const alvo = el<HTMLButtonElement>('[data-terminal]');
  const painel = el('.feira-painel');
  let s = estadoInicial();
  let saldo: EstadoEconomiaFeira | undefined;
  let ocupado = false;
  let dica = false;
  let donoVisivel = '';
  const palco = criarPalco(el('[data-palco]'), {plano: 'feira'}, {desenho: desenharFeiraIa});

  const sessao = criarSessaoFeira({
    trocar(dono, gravado, atual) {
      const mudou = !!donoVisivel && donoVisivel !== dono;
      if (mudou || gravado) { s = recuperar(gravado); dica = false; }
      donoVisivel = dono;
      if (atual.concluida) s.concluida = true;
      else if (dono === 'visitante' && atual.concluida === false) retirarConclusaoVisitante();
      if (!atual.bonus && s.passo.startsWith('bonus')) s.passo = s.concluida ? 'fim' : 'chegada';
      saldo = atual;
      sessao.guardar(s);
      desenhar();
    },
    atualizar(atual) {
      const perdeuConclusao = donoVisivel === 'visitante' && saldo?.concluida && atual.concluida === false;
      if (perdeuConclusao || (atual.concluida && !s.concluida)) {
        if (perdeuConclusao) retirarConclusaoVisitante();
        else s.concluida = true;
        sessao.guardar(s);
        saldo = atual;
        desenhar();
      } else atualizarSaldo(atual);
    },
  });

  function retirarConclusaoVisitante() {
    s.concluida = false;
    if ((s.passo === 'fim' && !s.treino) || s.passo.startsWith('bonus')) s.passo = 'chegada';
  }
  function atualizarSaldo(atual: EstadoEconomiaFeira) {
    saldo = atual;
    el('[data-vidas]').textContent = String(atual.vidas);
    el('[data-moedas]').textContent = String(atual.moedas);
    el('[data-carteira]').hidden = false;
    const tempo = el('[data-tempo]');
    tempo.hidden = atual.vidas > 0 || !atual.recargaEm;
    if (atual.recargaEm) {
      const hora = new Intl.DateTimeFormat('pt-BR', {hour:'2-digit', minute:'2-digit'}).format(atual.recargaEm);
      tempo.textContent = 'Próxima vida às ' + hora + '. Você pode treinar enquanto espera.';
      el('[data-vidas]').parentElement!.title = 'Próxima vida às ' + hora;
    } else el('[data-vidas]').parentElement!.title = 'Todas as vidas disponíveis';
    const extra = acoes.querySelector<HTMLButtonElement>('[data-acao="extra"]');
    if (extra) {
      extra.hidden = s.passo === 'chegada' && !atual.bonus;
      extra.disabled = !atual.bonus && (atual.moedas < 10 || atual.modo === 'conta-sem-loja');
      extra.textContent = atual.bonus ? 'Jogar meu desafio extra' : atual.modo === 'conta-sem-loja'
        ? 'Loja da conta em atualização' : 'Desbloquear o caso da cesta · 10 moedas';
    }
    const confirmar = acoes.querySelector<HTMLButtonElement>('[data-acao="confirmar"]');
    if (confirmar) confirmar.disabled = !s.escolha || s.escolha === s.ultimaFalha || (!s.treino && !atual.vidas);
  }

  function botao(id: string, texto: string, fazer: () => void, classe = '', onde: HTMLElement = acoes) {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.acao = id; b.textContent = texto; b.className = classe;
    b.addEventListener('click', () => { if (!ocupado) fazer(); });
    onde.append(b);
    return b;
  }
  function ir(passo: Passo, mensagem = '') {
    s.passo = passo;
    dica = false;
    sessao.guardar(s);
    desenhar(mensagem);
    (s.passo === 'preview' ? alvo : titulo).focus({preventScroll: true});
    enquadrar();
  }
  function enquadrar() {
    // Mantém a mudança da cena e a próxima instrução no mesmo campo de visão.
    const figura = el('.feira-quadro');
    const caixa = figura.getBoundingClientRect();
    if (caixa.top < 0 || caixa.top > window.innerHeight * .45) figura.scrollIntoView({block: 'start', behavior: 'instant'});
  }
  function cena() {
    const p = s.passo;
    if (p.startsWith('bonus')) {
      const retirada = ['bonusMarcado','bonusTeste','bonusFim'].includes(p);
      return {plano:'transferencia', resultado: retirada ? 'extra-retirada' : 'extra-pendente', descricao: 'Lista de retirada. Cesta 08: ' + (retirada ? 'Retirada.' : 'A retirar.')};
    }
    if (p === 'desafio' || p === 'fim') {
      const versao = p === 'fim' ? 'b' : s.versao;
      const abriu = p === 'fim' || s.abriu;
      if (!versao) return {plano:'transferencia', resultado:'menu', rotulo:'Informações', descricao:'Site original da retirada. Links: Pedidos, Informações e Ajuda.'};
      const resultado = abriu ? versao === 'a' ? 'cadastro' : 'turno' : 'menu';
      return {plano:'transferencia', versao:versao.toUpperCase(), rotulo:'Onde retirar', destino:'Mesa 2', resultado,
        descricao: 'Versão ' + versao.toUpperCase() + '. ' + (abriu ? versao === 'a' ? 'O link abriu o cadastro.' : 'Local de retirada: mesa 2.' : 'O menu tem o link “Onde retirar”.')};
    }
    if (p === 'chegada') return {plano:'feira', descricao:'Lia chega à feira comunitária. O terminal está ao lado das barracas.'};
    if (p === 'entrega') return {plano:'teste', resultado:'pedido-ia', descricao:'Entrega da IA: o nome Agenda foi trocado para Meus turnos. O endereço continua #turnos.'};
    if (p === 'prova') return {plano:'teste', resultado:'turno', destino:'Terça, 14h', descricao:'Escala de Lia: terça, 14h.'};
    if (p === 'preview') return {plano:'teste', resultado:'menu', rotulo:'Meus turnos', descricao:'Site alterado. Links: Inscrição, Meus turnos e Ajuda.'};
    return {plano:'terminal', rotulo:'Agenda', resultado:p === 'clique' ? 'clicou-inscricao' : dica ? 'guiado' : 'menu',
      descricao:p === 'clique' ? 'O primeiro clique de Lia foi em Inscrição.' : 'Site atual. Links: Inscrição, Agenda e Ajuda.'};
  }

  function alvoDaCena(id: string, nome: string, fazer: () => void, link = false) {
    alvo.hidden = false; alvo.dataset.acao = id; alvo.dataset.alvo = link ? 'link' : 'terminal';
    alvo.textContent = link ? '' : nome;
    alvo.setAttribute('aria-label', nome);
    alvo.onclick = () => { if (!ocupado) fazer(); };
  }
  function iniciarDesafio(treino: boolean) {
    const concluida = s.concluida;
    s = {...estadoInicial(), treino, concluida};
    ir('desafio');
  }
  async function comCarteira(fazer: (eco: Awaited<ReturnType<typeof sessao.carregar>>, dono: string) => Promise<void>) {
    if (ocupado) return;
    ocupado = true;
    painel.setAttribute('aria-busy', 'true');
    acoes.inert = true;
    const inicial = donoVisivel;
    const estado = s;
    try {
      const eco = await sessao.carregar();
      if (s !== estado || (inicial && inicial !== eco.dono)) return;
      await fazer(eco, eco.dono);
    } catch (erro) {
      if (s === estado) retorno.textContent = erro instanceof Error && erro.name === 'Error' && !erro.message.startsWith('A API do curso')
        ? erro.message : 'Não foi possível consultar sua carteira. Tente de novo. O treino continua disponível.';
    } finally {
      ocupado = false;
      painel.removeAttribute('aria-busy');
      acoes.inert = false;
    }
  }
  function confirmar() {
    if (!s.viuA || !s.viuB || !s.escolha || s.escolha === s.ultimaFalha) return;
    const falha = 'Na versão A, “Onde retirar” abriu o cadastro. Só a versão B mostrou o local.';
    if (s.treino) {
      if (s.escolha !== 'b') retorno.textContent = falha + ' Tente de novo.';
      else ir('fim');
      return;
    }
    void comCarteira(async (eco, dono) => {
      if (!saldo?.vidas) { retorno.textContent = 'Suas vidas estão recarregando. Você pode continuar no treino.'; return; }
      if (s.escolha !== 'b') {
        s.tentativa ||= crypto.randomUUID();
        sessao.guardar(s);
        const atual = await eco.errar(s.tentativa);
        if (dono !== donoVisivel) return;
        s.ultimaFalha = s.escolha; s.tentativa = '';
        sessao.guardar(s); atualizarSaldo(atual);
        retorno.textContent = falha + ' Você usou uma vida.';
        retorno.scrollIntoView({block: 'nearest'});
        return;
      }
      s.concluida = true;
      ir('fim');
      document.dispatchEvent(new CustomEvent('curso:ia-missao-concluida', {detail:{dono}}));
    });
  }
  function abrirExtra() {
    void comCarteira(async (eco, dono) => {
      const atual = saldo?.bonus ? saldo : await eco.comprarBonus();
      if (dono !== donoVisivel || !atual.bonus) return;
      atualizarSaldo(atual);
      s.voltaExtra = s.passo === 'chegada' ? 'chegada' : 'fim';
      ir('bonus');
    });
  }
  function opcoesDesafio() {
    const div = document.createElement('div');
    div.className = 'feira-versoes';
    acoes.append(div);
    for (const v of ['a','b'] as const) {
      const b = botao('versao-' + v, 'Abrir versão ' + v.toUpperCase(), () => {
        s.versao = v; s.abriu = false;
        ir('desafio', 'Versão ' + v.toUpperCase() + ' aberta. Toque em “Onde retirar” no monitor.');
        alvo.focus({preventScroll:true});
      }, '', div);
      b.setAttribute('aria-pressed', String(v === s.versao));
    }
    if (s.versao && !s.abriu) {
      alvoDaCena('abrir-destino','Onde retirar', () => {
        s.abriu = true;
        if (s.versao === 'a') s.viuA = true; else s.viuB = true;
        ir('desafio', s.versao === 'a' ? 'A abriu o cadastro. Ravi ainda não sabe onde buscar a cesta.' : 'B abriu o ponto de retirada. A cesta de Ravi está na mesa 2.');
      }, true);
    }
    if (s.viuA || s.viuB) {
      const lista = document.createElement('ul'); lista.className = 'feira-provas';
      for (const linha of [s.viuA && 'Versão A → Cadastro', s.viuB && 'Versão B → Mesa 2']) {
        if (linha) { const li = document.createElement('li'); li.textContent = linha; lista.append(li); }
      }
      acoes.append(lista);
    }
    if (s.viuA && s.viuB) {
      const grupo = document.createElement('fieldset');
      const legenda = document.createElement('legend'); legenda.textContent = 'Qual entrega atende ao pedido de Ravi?'; grupo.append(legenda);
      for (const [valor,texto] of [['a','Apenas a versão A'],['b','Apenas a versão B'],['ambas','As duas versões']] as const) {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio'; input.name = 'entrega'; input.value = valor; input.checked = s.escolha === valor;
        input.addEventListener('change', () => {
          if (ocupado) return;
          s.escolha = valor; s.tentativa = ''; sessao.guardar(s); retorno.textContent = '';
          enviar.disabled = s.ultimaFalha === valor || (!s.treino && saldo?.vidas === 0);
        });
        label.append(input, document.createTextNode(texto)); grupo.append(label);
      }
      acoes.append(grupo);
      const registro = document.createElement('label');
      registro.textContent = 'Qual número de mesa apareceu no teste?';
      const mesa = document.createElement('input');
      mesa.name = 'mesa';
      mesa.inputMode = 'numeric';
      mesa.maxLength = 2;
      registro.append(mesa);
      acoes.append(registro);
      const enviar = botao('confirmar', s.treino ? 'Conferir no treino' : 'Confirmar resposta', () => {
        if (mesa.value.trim() !== '2') {
          retorno.textContent = 'Reabra a versão que mostrou o local e leia o número da mesa. Esse resultado é a evidência do teste.';
          mesa.focus();
          return;
        }
        confirmar();
      }, 'principal');
      enviar.disabled = !s.escolha || s.ultimaFalha === s.escolha;
    }
    if (s.treino) botao('valendo','Voltar ao desafio que vale progresso', () => iniciarDesafio(false), 'secundaria');
    else {
      botao('treino','Praticar sem gastar vidas', () => iniciarDesafio(true), 'secundaria');
      botao('rever','Rever o exemplo de Lia', () => ir('chegada'), 'secundaria');
    }
  }

  function desenhar(mensagem = '') {
    const [etapa,nome,guia] = roteiro[s.passo];
    raiz.dataset.passo = s.passo; raiz.dataset.treino = String(s.treino); raiz.dataset.dono = donoVisivel;
    titulo.textContent = s.passo === 'fim' && s.treino ? 'Treino concluído.' : nome;
    el('[data-instrucao]').textContent = s.passo === 'desafio' && s.viuA && s.viuB
      ? 'Compare o que aconteceu nos seus dois testes. ' + (s.treino ? 'No treino, você pode tentar de novo.' : 'Confirmar uma resposta errada custa uma vida.') : guia;
    el('[data-etapa]').textContent = etapa + (s.treino ? ' · treino' : '');
    const etapas = ['Chegada','Pedido à IA','Teste','Desafio'];
    raiz.querySelectorAll('.feira-posicao li').forEach((item,i) => {
      if (i === (etapa === 'Desafio extra' ? 3 : etapas.indexOf(etapa))) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    const quadro = cena();
    el('[data-vista]').setAttribute('aria-label', quadro.descricao);
    let local = 'Terminal da feira';
    if (s.passo === 'chegada') local = 'Feira comunitária';
    else if (s.passo.startsWith('bonus')) local = 'Lista de retirada';
    else if (quadro.plano === 'transferencia') local = s.passo === 'desafio' && !s.versao ? 'Site original · Retirada de cestas' : 'Retirada de cestas';
    else if (s.passo === 'entrega') local = 'Entrega da IA';
    else if (quadro.plano === 'terminal') local = 'Site original · Escala da feira';
    el('[data-local]').textContent = local;
    palco.desenhar(quadro);
    acoes.replaceChildren(); retorno.textContent = mensagem;
    alvo.hidden = true; alvo.onclick = null; delete alvo.dataset.acao;
    const pedido = el('[data-pedido]'); pedido.hidden = s.passo !== 'envio';
    if (!pedido.hidden) pedido.textContent = '“No menu da feira, troque só o nome do link Agenda para Meus turnos. Mantenha o destino e os horários. Queremos que uma pessoa encontre o dia e a hora do seu turno sem receber uma pista.”';
    const seguir = (id: string, texto: string, p: Passo) => botao(id, texto, () => ir(p), 'principal');
    switch(s.passo) {
      case 'chegada':
        alvoDaCena('terminal','Abrir o terminal', () => ir('terminal'));
        botao('pular','Já pratico com IA · ir ao desafio', () => iniciarDesafio(false), 'secundaria');
        botao('extra','Jogar meu desafio extra', abrirExtra, 'secundaria').hidden = true;
        if (s.concluida) botao('resultado','Voltar ao meu resultado', () => {s.treino = false; ir('fim');}, 'secundaria');
        break;
      case 'terminal': {
 const ver=botao('observar','Ver o primeiro clique de Lia',()=>ir('clique'),'principal')
 ver.hidden=true
 for(const [i,texto] of ['Inscrição','Agenda','Ajuda'].entries()){
 const b=botao('menu-'+i,texto,()=>{
 const achou=i===1
 const destino=['Ficha de inscrição em branco','Terça, 14h','Contato da organização'][i]
 retorno.textContent=destino+'. '+(achou?'Você achou o turno. Será que Lia tentou o mesmo link?':'A escala fica em outra seção. Experimente outro link.')
 el('[data-local]').textContent=destino
 palco.desenhar(achou?{plano:'teste',resultado:'turno',destino}:{plano:'terminal',rotulo:'Agenda',resultado:i===0?'clicou-inscricao':'menu'})
 el('[data-vista]').setAttribute('aria-label',destino)
 ver.hidden=!achou
 })
 acoes.insertBefore(b,ver)
 }
 break
 }
      case 'clique': seguir('preparar','Preparar o pedido à IA','pedido'); break;
      case 'pedido':
        botao('cores','Trocar as cores do calendário', () => { retorno.textContent = 'O calendário mudaria de cor, mas o nome que confundiu Lia continuaria no menu.'; });
        botao('renomear','Renomear só “Agenda” para “Meus turnos”', () => ir('teste'));
        botao('inscricao','Criar uma nova ficha de inscrição', () => { retorno.textContent = 'Lia já tem uma inscrição. A dificuldade foi encontrar o link para a escala.'; });
        break;
      case 'teste':
        botao('livre','“Em que dia e horário começa seu turno?”', () => ir('envio'));
        botao('indicar','“Eu te mostro onde clicar. Qual horário aparece?”', () => {
          dica = true;
          const quadro = cena(); palco.desenhar(quadro);
          el('[data-vista]').setAttribute('aria-label', 'O ponteiro indica o link da escala para Lia.');
          retorno.textContent = 'Você indicou o caminho. Assim dá para verificar a leitura do horário, mas ainda falta descobrir onde a pessoa clicaria sozinha.';
        });
        break;
      case 'envio': seguir('enviar','Enviar pedido à IA','entrega'); break;
      case 'entrega': seguir('abrir-preview','Abrir a prévia do site','preview'); break;
      case 'preview': alvoDaCena('abrir-turno','Meus turnos', () => ir('prova'), true); break;
      case 'prova': botao('desafio','Testar outra entrega da IA', () => iniciarDesafio(false), 'principal'); break;
      case 'desafio': opcoesDesafio(); break;
      case 'fim':
        if (s.treino) botao('valendo','Fazer o desafio valendo progresso', () => iniciarDesafio(false), 'principal');
        else {
          botao('extra','Desbloquear o caso da cesta · 10 moedas', abrirExtra).disabled = true;
          botao('rever','Rever a cena de Lia', () => ir('chegada'), 'secundaria');
        }
        break;
      case 'bonus': seguir('marcar','Marcar cesta 08 como retirada','bonusMarcado'); break;
      case 'bonusMarcado': seguir('recarregar','Recarregar a lista','bonusErro'); break;
      case 'bonusErro':
        botao('cor','Trocar a cor da etiqueta “Retirada”', () => { retorno.textContent = 'A cor mudaria na tela, mas a retirada ainda se perderia ao recarregar.'; });
        botao('salvar','Salvar a retirada para a próxima visita', () => ir('bonusTeste')); break;
      case 'bonusTeste': seguir('recarregar','Recarregar após a correção','bonusFim'); break;
      case 'bonusFim': seguir('voltar', s.voltaExtra === 'fim' ? 'Voltar ao resultado da aula' : 'Voltar à feira', s.voltaExtra); break;
    }
    if (s.passo.startsWith('bonus') && s.passo !== 'bonusFim') botao('sair-extra','Sair do desafio extra', () => ir(s.voltaExtra), 'secundaria');
    if (saldo) atualizarSaldo(saldo);
    raiz.dispatchEvent(new Event('curso:ia-passo', {bubbles:true}));
  }
  desenhar();
  if (new URLSearchParams(location.search).get('modo') === 'texto') {
    const caderno = el<HTMLDetailsElement>('[data-caderno]'); caderno.open = true; caderno.querySelector('summary')?.focus();
  }
  void sessao.carregar().catch(() => { /* A cena guiada e o treino continuam acessíveis. */ });
  window.addEventListener('pagehide', e => { if (!e.persisted) { sessao.fechar(); palco.fechar(); } });
}
for (const root of document.querySelectorAll<HTMLElement>('[data-feira]')) iniciarFeira(root);
