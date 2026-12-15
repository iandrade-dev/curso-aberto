import { lerProgressoLocal, saldoLocal } from './curso-conta';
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
    }).catch((error) => {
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
  const ativas = reg.erros.map((erro) => erro.em + duasHoras).filter((fim) => fim > agora);
  return { vidas: Math.max(0, 5 - ativas.length), recargaEm: ativas.length ? Math.min(...ativas) : null };
}

function registrarErro(reg: Registro, id: string) {
  const agora = Date.now();
  if (vidasLocais(reg, agora).vidas && !reg.erros.some((erro) => erro.id === id))
    reg.erros.push({ id, em: agora });
}

export async function abrirEconomia(_consultar?: (dono: string) => boolean) {
  async function ler(alterar?: (dados: Registro) => void): Promise<EstadoEconomiaFeira> {
    const reg = await registro(visitante, alterar);
    const bonus = localStorage.getItem('curso-bonus') === 'sim';
    return {
      ...vidasLocais(reg),
      moedas: saldoLocal(),
      modo: 'visitante',
      bonus,
      concluida: lerProgressoLocal().includes('ia-missao'),
    };
  }
  return {
    dono: visitante,
    inicial: await ler(),
    ler: () => ler(),
    errar: (id: string) => ler((reg) => registrarErro(reg, id)),
    comprarBonus: async () => {
      if (saldoLocal() >= preco) localStorage.setItem('curso-bonus', 'sim');
      return ler();
    },
  };
}
