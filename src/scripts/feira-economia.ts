import { comContas, saldoLocal, buscarProgresso, ErroCurso, lerProgressoLocal, pedirCurso, retirarConclusaoLocal, type ContaCurso, type ProgressoCurso } from './curso-conta';

const preco = 10;
const duasHoras = 2 * 60 * 60 * 1000;
const visitante = 'visitante';
type Modo = 'visitante' | 'conta' | 'conta-sem-loja';
export type EstadoEconomiaFeira = {
  vidas: number;
  recargaEm: number | null;
  moedas: number;
  bonus: boolean;
  modo: Modo;
  concluida?: boolean;
};
type Registro = {
  erros: { id: string; em: number }[];
  bonus: boolean;
  importandoPara?: string;
};
type CarteiraServidor = {
  username: string;
  lives: number;
  nextLifeAt: number | null;
  serverTime: number;
  coins: number;
  bonus: boolean;
};

let banco: Promise<IDBDatabase> | undefined;
function abrirBanco() {
  if (!banco) {
    banco = new Promise<IDBDatabase>((resolve, reject) => {
      const abrir = indexedDB.open('iandrade-curso-feira', 1);
      abrir.onupgradeneeded = () => abrir.result.createObjectStore('jogadores');
      abrir.onerror = () => reject(new Error('O navegador não conseguiu abrir o progresso da feira.'));
      abrir.onsuccess = () => {
        const db = abrir.result;
        db.onversionchange = () => {
          db.close();
          banco = undefined;
        };
        resolve(db);
      };
    }).catch(error => {
      banco = undefined;
      throw error;
    });
  }
  return banco;
}

// Duas abas precisam ler e alterar a mesma carteira em uma única transação.
async function registro(chave: string, alterar?: (dados: Registro) => void): Promise<Registro> {
  const db = await abrirBanco();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('jogadores', alterar ? 'readwrite' : 'readonly');
    const loja = tx.objectStore('jogadores');
    const leitura = loja.get(chave);
    let dados: Registro;
    let falha: unknown;
    leitura.onsuccess = () => {
      dados = leitura.result || { erros: [], bonus: false };
      if (alterar) {
        try {
          alterar(dados);
          loja.put(dados, chave);
        } catch (error) {
          falha = error;
          tx.abort();
        }
      }
    };
    tx.onabort = () => reject(falha || new Error('O navegador não conseguiu salvar o progresso da feira.'));
    tx.oncomplete = () => resolve(dados);
  });
}

function vidasLocais(reg: Registro, agora = Date.now()) {
  const ativas = reg.erros.map(erro => erro.em + duasHoras).filter(fim => fim > agora);
  return { vidas: Math.max(0, 5 - ativas.length), recargaEm: ativas.length ? Math.min(...ativas) : null };
}

function registrarErro(reg: Registro, id: string) {
  const agora = Date.now();
  if (vidasLocais(reg, agora).vidas && !reg.erros.some(erro => erro.id === id)) reg.erros.push({ id, em: agora });
}

function relogiosAtivos(dados: Registro) {
  const agora = Date.now();
  return dados.erros
    .map(({ id, em }) => ({ id, remainingMs: Math.min(duasHoras, em + duasHoras - agora) }))
    .filter(erro => erro.remainingMs > 0)
    .sort((a, b) => b.remainingMs - a.remainingMs)
    .slice(0, 5);
}

async function enviarRelogios(username: string, dados: Registro) {
  const timers = relogiosAtivos(dados);
  if (!timers.length) return;
  const resposta = await pedirCurso<CarteiraServidor>('/feira/import-timers', 'PUT', { username, timers });
  return daConta(resposta, username);
}

function creditoVisitante() {
  return lerProgressoLocal().includes('ia-missao') ? preco : 0;
}
function daConta(carteira: CarteiraServidor, username: string): EstadoEconomiaFeira {
  if (carteira.username !== username) throw new Error('A conta mudou. Reabra a aula para continuar.');
  return {
    vidas: carteira.lives, moedas: carteira.coins, bonus: carteira.bonus, modo: 'conta',
    recargaEm: carteira.nextLifeAt === null ? null : Date.now() + Math.max(0, carteira.nextLifeAt - carteira.serverTime),
  };
}

export async function abrirEconomia(consultarConclusao?: (dono: string) => boolean) {
  const { account } = comContas ? await pedirCurso<{ account: ContaCurso | null }>('/session') : { account: null };
  const username = account?.username;
  if (!username && comContas && lerProgressoLocal().includes('ia-missao') && localStorage.getItem('curso-bonus') === 'sim') {
    await registro(visitante, dados => { dados.bonus = true; });
    localStorage.removeItem('curso-bonus');
  }
  const chave = username ? 'conta:' + username : visitante;
  let modo: Modo = username ? 'conta' : 'visitante';
  let relogiosPendentes = true;

  async function local(dados: Registro, progressoLido?: ProgressoCurso): Promise<EstadoEconomiaFeira> {
    const vidas = vidasLocais(dados);
    if (modo === 'conta-sem-loja') {
      const progresso = progressoLido ?? await pedirCurso<ProgressoCurso>('/progress');
      const sessao = await pedirCurso<{ account: ContaCurso | null }>('/session');
      if (!username || sessao.account?.username !== username) throw new Error('A conta mudou. Reabra a aula para continuar.');
      const pendente = await registro(visitante);
      const bonusLocal = pendente.bonus && pendente.importandoPara === username;
      return { ...vidas, moedas: progresso.coins, bonus: bonusLocal, modo, concluida: progresso.completed.includes('ia-missao') };
    }
    if (!comContas) return { ...vidas, moedas: saldoLocal(), bonus: localStorage.getItem('curso-bonus') === 'sim',
      modo, concluida: lerProgressoLocal().includes('ia-missao') };
    const credito = creditoVisitante();
    return { ...vidas, moedas: Math.max(0, credito - (dados.bonus ? preco : 0)), bonus: dados.bonus, modo, concluida: credito > 0 };
  }

  async function ler(progressoLido?: ProgressoCurso) {
    if (username && modo === 'conta') {
      try {
        const atual = daConta(await pedirCurso<CarteiraServidor>('/feira'), username);
        if (!relogiosPendentes) return atual;
        // A carteira da conta também funciona em navegadores que bloqueiam o IndexedDB.
        const anterior = await registro(chave).catch(() => undefined);
        if (!anterior) {
          relogiosPendentes = false;
          return atual;
        }
        const importado = await enviarRelogios(username, anterior);
        if (anterior.erros.length) {
          const enviados = new Set(anterior.erros.map(erro => erro.id));
          await registro(chave, r => { r.erros = r.erros.filter(erro => !enviados.has(erro.id)); });
        }
        // Se uma importação consentida encontrou a API antiga, finalize-a na
        // mesma conta assim que a loja puder emitir o recibo definitivo.
        const pendente = await registro(visitante);
        if (pendente.bonus && pendente.importandoPara === username) {
          await importarEconomiaFeira(username);
          retirarConclusaoLocal('ia-missao');
          relogiosPendentes = false;
          return daConta(await pedirCurso<CarteiraServidor>('/feira'), username);
        }
        relogiosPendentes = false;
        return importado ?? atual;
      } catch (error) {
        if (!(error instanceof ErroCurso && error.status === 404)) throw error;
        // O site e a API têm publicações independentes.
        modo = 'conta-sem-loja';
      }
    }
    return local(await registro(chave), progressoLido);
  }

  async function errar(id: string) {
    if (username && modo === 'conta') {
      return daConta(await pedirCurso<CarteiraServidor>('/feira/mistakes/' + encodeURIComponent(id), 'PUT', { username }), username);
    }
    return local(await registro(chave, dados => registrarErro(dados, id)));
  }

  async function comprarBonus() {
    if (!comContas) {
      if (saldoLocal() >= preco) localStorage.setItem('curso-bonus', 'sim');
      return ler();
    }
    if (modo === 'conta-sem-loja') throw new Error('A loja da conta ainda não está disponível. Suas moedas estão guardadas.');
    if (username) {
      try {
        return daConta(await pedirCurso<CarteiraServidor>('/feira/bonus', 'PUT', { username }), username);
      } catch (error) {
        if (error instanceof ErroCurso && error.status === 409) throw new Error('Confira a conta e o saldo de 10 moedas antes de tentar de novo.');
        throw error;
      }
    }
    return local(await registro(chave, dados => {
      if (dados.bonus) return;
      if (creditoVisitante() < preco) throw new Error('Conclua a primeira aula para ganhar 10 moedas.');
      dados.bonus = true;
    }));
  }
  // /progress não inclui o nome de usuário. Leia entre a sessão inicial e a carteira
  // identificada (ou a segunda leitura de sessão, na API antiga).
  const progresso = username && consultarConclusao?.(chave) ? await buscarProgresso().catch(() => null) : null;
  const inicial = await ler(progresso ?? undefined);
  if (progresso) inicial.concluida = progresso.completed.includes('ia-missao');
  return { dono: chave, inicial, ler: () => ler(), errar, comprarBonus };
}

// A interface chama após a importação consentida da aula ter registrado o crédito na conta.
export async function importarEconomiaFeira(titular: string) {
  const legado = localStorage.getItem('curso-bonus') === 'sim';
  const inicial = await registro(visitante, atual => { if (legado) atual.bonus = true; });
  if (legado) localStorage.removeItem('curso-bonus');
  if (!inicial.bonus && !relogiosAtivos(inicial).length) return;
  const { account } = comContas ? await pedirCurso<{ account: ContaCurso | null }>('/session') : { account: null };
  if (account?.username !== titular) throw new Error('Entre na conta para levar seu desafio extra.');
  const username = account.username;
  const dados = await registro(visitante, atual => {
    if (!atual.bonus && !relogiosAtivos(atual).length) return;
    if (atual.importandoPara && atual.importandoPara !== username) {
      throw new Error('Esta aula já está sendo salva na conta que iniciou a importação.');
    }
    atual.importandoPara = username;
  });
  if (dados.importandoPara !== username) return;
  try {
    await enviarRelogios(username, dados);
    if (dados.bonus) daConta(await pedirCurso<CarteiraServidor>('/feira/bonus', 'PUT', { username }), username);
  } catch (error) {
    if (error instanceof ErroCurso && error.status === 404) {
      await registro('conta:' + username, atual => {
        const ids = new Set(atual.erros.map(erro => erro.id));
        let vagas = vidasLocais(atual).vidas;
        for (const erro of [...dados.erros].sort((a, b) => b.em - a.em)) {
          if (!vagas) break;
          if (!ids.has(erro.id) && erro.em + duasHoras > Date.now()) {
            atual.erros.push(erro);
            vagas--;
          }
        }
      });
      if (dados.bonus) {
        throw new Error('A aula foi salva na conta. Seu desafio extra continua neste navegador até a loja da conta ficar disponível.');
      }
    } else throw error;
  }
  const enviados = new Set(dados.erros.map(erro => erro.id));
  await registro(visitante, atual => {
    if (atual.importandoPara === username) {
      atual.bonus = false;
      atual.erros = atual.erros.filter(erro => !enviados.has(erro.id));
      delete atual.importandoPara;
    }
  });
}
