import type { Ensaio, Oficina } from '../curso/oficina-tipos';
import { criarPalco } from '../curso/prova-palco.mjs';
import { desenharOficina } from '../curso/oficina-cena.mjs';
import { abrirEconomia, type EstadoEconomiaFeira } from './feira-economia';
import { concluirNaConta } from './curso-conta';

type Etapa = 'guia' | 'caso' | 'fim';
type Sessao = {
  etapa: Etapa; treino: boolean; vistos: number[]; indice: number; escolha: number;
  rejeitada: number; tentativa: string; resolvida: boolean; retorno: string;
};

function comecar(etapa: Etapa = 'guia', treino = false): Sessao {
  return { etapa, treino, vistos: [], indice: -1, escolha: -1, rejeitada: -1, tentativa: '', resolvida: false, retorno: '' };
}

export function montarOficina(raiz: HTMLElement, oficina: Oficina, id: string, usuario: string, revalidar: () => void) {
  const el = <T extends HTMLElement = HTMLElement>(q: string) => raiz.querySelector<T>(q)!;
  const chave = 'iandrade.oficina.v1:' + usuario + ':' + id;
  const acoes = el('[data-oficina-acoes]');
  const instrumentos = el('[data-instrumentos]');
  const decisao = el('[data-oficina-decisao]');
  const titulo = el('#oficina-titulo');
  const retorno = el('[data-oficina-retorno]');
  let s = comecar(), vivo = true, ocupado = false;
  let saldo: EstadoEconomiaFeira | undefined;
  let relogio: number | undefined;
  try {
    const v = JSON.parse(sessionStorage.getItem(chave) || 'null') as Sessao | null;
    if (v && ['guia','caso','fim'].includes(v.etapa) && Array.isArray(v.vistos)) {
      const ensaio = v.etapa === 'guia' ? oficina.guia : oficina.caso;
      const valido = (n: number) => Number.isInteger(n) && n >= 0 && n < ensaio.experimentos.length;
      s = {...comecar(v.etapa, v.treino === true), ...v, vistos:[...new Set(v.vistos.filter(valido))], indice:valido(v.indice) ? v.indice : -1};
    }
  } catch { /* Sem sessionStorage, a prática funciona durante a visita. */ }
  function guardar() {
    try { sessionStorage.setItem(chave, JSON.stringify(s)); } catch { /* A visita continua. */ }
  }
  const palco = criarPalco(el('[data-oficina-palco]'), {objeto:oficina.objeto}, {desenho:desenharOficina});
  function botao(pai: HTMLElement, id: string, texto: string, acao: () => void, classe = '') {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = texto; b.dataset.acao = id; b.className = classe;
    b.onclick = () => { if (vivo && !ocupado) acao(); };
    pai.append(b);
    return b;
  }
  function passo(etapa: Etapa, treino = false) {
    s = comecar(etapa,treino);
    guardar(); desenhar();
    titulo.focus({preventScroll:true});
    raiz.scrollIntoView({block:'start',behavior:'instant'});
  }
  function pintarSaldo(novo: EstadoEconomiaFeira) {
    if (!vivo) return;
    saldo = novo;
    const hora = novo.recargaEm ? new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit'}).format(novo.recargaEm) : '';
    el('[data-oficina-saldo]').textContent = novo.vidas + ' vidas · ' + novo.moedas + ' moedas' + (!novo.vidas && hora ? ' · Próxima vida às ' + hora : '');
    const b = acoes.querySelector<HTMLButtonElement>('[data-acao="confirmar"]');
    if (b) b.disabled = s.escolha < 0 || s.rejeitada === s.escolha || (s.etapa === 'caso' && !s.treino && !novo.vidas);
    clearTimeout(relogio);
    if (novo.recargaEm) relogio = window.setTimeout(() => void atualizarCarteira(),Math.max(500,novo.recargaEm-Date.now()+150));
  }
  async function carteira() {
    const eco = await abrirEconomia();
    if (!vivo) throw new Error('A aula foi fechada.');
    if (eco.dono !== 'visitante') { revalidar(); throw new Error('Sua sessão mudou.'); }
    pintarSaldo(eco.inicial);
    return eco;
  }
  async function atualizarCarteira() {
    try { await carteira(); }
    catch { /* O treino também está disponível quando a consulta da carteira falha. */ }
  }
  function bancada(caso: Ensaio) {
    const e = caso.experimentos[s.indice];
    const linhas = e?.painel || ['Bancada pronta', 'Escolha uma ação'];
    el('[data-visor-a]').textContent = linhas[0];
    el('[data-visor-b]').textContent = linhas[1];
    el('[data-oficina-palco]').setAttribute('aria-label', linhas.join('. '));
    el('[data-oficina-observacao]').textContent = e?.observacao || 'O resultado da sua escolha aparece aqui.';
    palco.desenhar({objeto:oficina.objeto,id,etapa:s.etapa === 'guia' ? 'guia' : 'caso',experimento:e,indice:s.indice,quantidade:caso.experimentos.length});
  }
  function conferirLocal(caso: Ensaio) {
    const resposta = caso.respostas[s.escolha];
    if (!resposta || s.rejeitada === s.escolha) return;
    s.resolvida = resposta.correta;
    s.rejeitada = resposta.correta ? -1 : s.escolha;
    s.retorno = resposta.feedback;
    guardar(); desenhar();
    (s.resolvida ? acoes.querySelector('button') : retorno)?.focus({preventScroll:true});
  }
  async function confirmar(caso: Ensaio) {
    const r = caso.respostas[s.escolha];
    if (!r || ocupado || s.escolha === s.rejeitada) return;
    if (s.etapa === 'guia' || s.treino) { conferirLocal(caso); return; }
    ocupado = true; acoes.inert = decisao.inert = instrumentos.inert = true;
    try {
      const eco = await carteira();
      if (!saldo?.vidas) { retorno.textContent = 'As vidas estão recarregando. Você pode continuar no treino.'; return; }
      if (r.correta) {
        await concluirNaConta(id, usuario);
        if (!vivo) return;
        s.tentativa = ''; conferirLocal(caso);
        void atualizarCarteira();
      } else {
        s.tentativa ||= crypto.randomUUID(); guardar();
        const novo = await eco.errar(s.tentativa);
        if (!vivo) return;
        s.tentativa = ''; conferirLocal(caso); pintarSaldo(novo);
        s.retorno = r.feedback + ' Você usou uma vida.'; guardar(); retorno.textContent = s.retorno;
      }
    } catch {
      if (vivo) retorno.textContent = 'Não foi possível registrar a resposta. Tente de novo ou abra o treino.';
    } finally {
      ocupado = false; acoes.inert = decisao.inert = instrumentos.inert = false;
      if (vivo && s.resolvida) acoes.querySelector<HTMLButtonElement>('[data-acao=avancar]')?.focus({preventScroll:true});
    }
  }
  function perguntas(caso: Ensaio) {
    const grupo = document.createElement('fieldset');
    const legenda = document.createElement('legend'); legenda.textContent = caso.pergunta; grupo.append(legenda);
    for (const [i,r] of caso.respostas.entries()) {
      const label = document.createElement('label'), input = document.createElement('input');
      input.type='radio'; input.name='decisao-oficina'; input.value=String(i); input.checked=s.escolha===i;
      input.onchange = () => {
        s.escolha = i; s.tentativa = ''; s.retorno = ''; retorno.textContent = ''; guardar();
        b.disabled = s.rejeitada === i || (s.etapa==='caso' && !s.treino && saldo?.vidas === 0);
      };
      label.append(input,document.createTextNode(r.texto)); grupo.append(label);
    }
    decisao.append(grupo);
    const b = botao(acoes,'confirmar',s.etapa === 'caso' && !s.treino ? 'Confirmar decisão' : 'Conferir decisão', () => void confirmar(caso),'principal');
    b.disabled = s.escolha < 0 || s.escolha === s.rejeitada;
    if (s.etapa === 'caso' && !s.treino) {
      const aviso=document.createElement('small'); aviso.textContent='Um erro confirmado custa uma vida.'; decisao.append(aviso);
    }
  }

  function desenhar() {
    raiz.dataset.etapa = s.etapa; raiz.dataset.treino = String(s.treino);
    acoes.replaceChildren(); instrumentos.replaceChildren(); decisao.replaceChildren();
    retorno.tabIndex=-1; retorno.textContent = s.retorno;
    const caso = s.etapa === 'guia' ? oficina.guia : oficina.caso;
    bancada(caso);
    el('[data-oficina-etapa]').textContent = s.etapa === 'guia' ? 'Prática guiada' : s.treino ? 'Treino livre' : s.etapa === 'fim' ? 'Aula concluída' : 'Caso novo';
    titulo.textContent = s.etapa === 'fim' ? s.treino ? 'Treino concluído' : 'Aula concluída' : caso.titulo;
    el('[data-oficina-contexto]').textContent = s.etapa === 'fim' ? oficina.fecho : caso.contexto;
    const faltam = caso.experimentos.filter((_, i) => !s.vistos.includes(i));
    const pista = el('[data-oficina-pista]');
    if (s.etapa === 'fim' || s.resolvida || !faltam.length) pista.textContent = '';
    else if (!s.vistos.length) pista.textContent = 'Experimente cada opção da bancada para abrir a pergunta.';
    else pista.textContent = 'Ainda falta testar ' + faltam.map(e => '“' + e.acao + '”').join(' e ') + '.';
    if (s.etapa === 'fim') {
      // Ao fechar, mantenha o último resultado observado em vez de voltar ao visor vazio.
      if (s.indice < 0) { s.indice=caso.experimentos.length-1; bancada(caso); }
      if (s.treino) botao(acoes,'valendo','Resolver o caso valendo progresso',()=>passo('caso'),'principal');
      else {
        const proxima = raiz.closest('article')?.querySelector<HTMLAnchorElement>('[data-proxima-aula]');
        if (proxima) { const a=proxima.cloneNode(true) as HTMLAnchorElement; a.removeAttribute('data-proxima-aula'); acoes.append(a); }
      }
      botao(acoes,'rever','Rever a prática',()=>passo('guia'),'texto'); return;
    }
    for (const [i,e] of caso.experimentos.entries()) {
      const b=botao(instrumentos,'amostra-'+i,e.acao,()=>{
        s.indice=i; if (!s.vistos.includes(i)) s.vistos.push(i);
        // Preserve o controle acionado quando a pergunta aparece.
        guardar(); desenhar(); instrumentos.querySelector<HTMLButtonElement>('[data-acao="amostra-'+i+'"]')?.focus({preventScroll:true});
      });
      b.setAttribute('aria-pressed',String(i===s.indice));
    }
    if (s.resolvida) {
      botao(acoes,'avancar',s.etapa==='guia'?'Resolver um caso novo':'Ver resultado',()=>{
        if(s.etapa==='guia') passo('caso');
        else {s.etapa='fim'; guardar(); desenhar(); titulo.focus({preventScroll:true});}
      },'principal');
    } else if (s.vistos.length===caso.experimentos.length) perguntas(caso);
    if (s.etapa==='guia' && !s.resolvida) botao(acoes,'pular','Já pratico · ir ao caso novo',()=>passo('caso'),'texto');
    if (s.etapa==='caso' && !s.resolvida) {
      botao(acoes,'modo',s.treino?'Sair do treino':'Treinar sem gastar vidas',()=>passo('caso',!s.treino),'texto');
      botao(acoes,'rever','Rever o exemplo guiado',()=>passo('guia'),'texto');
    }
    if (saldo) pintarSaldo(saldo);
  }
  desenhar(); void atualizarCarteira();
  return () => { vivo=false; clearTimeout(relogio); palco.fechar(); };
}
