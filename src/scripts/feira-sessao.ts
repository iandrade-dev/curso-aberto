import { abrirEconomia, type EstadoEconomiaFeira } from './feira-economia';
import { chaveProgressoLocal } from './curso-conta';

type Economia = Omit<Awaited<ReturnType<typeof abrirEconomia>>, 'inicial'>;
type Eventos = {
  trocar(dono: string, gravado: unknown, saldo: EstadoEconomiaFeira): void;
  atualizar(saldo: EstadoEconomiaFeira): void;
};

const prefixo = 'iandrade.feira-ia.sessao.v2:';
const avisoCarteira = 'iandrade.feira-ia.carteira.v2';
const avisoProgresso = 'iandrade.feira-ia.progresso.v2';

function lerPasso(dono: string): unknown {
  try { return JSON.parse(sessionStorage.getItem(prefixo + dono) || 'null'); }
  catch { return null; }
}

function mesmoSaldo(a: EstadoEconomiaFeira | undefined, b: EstadoEconomiaFeira) {
  if (!a || a.vidas !== b.vidas || a.bonus !== b.bonus || a.moedas !== b.moedas || a.modo !== b.modo || a.concluida !== b.concluida) return false;
  // A API informa o tempo restante em relação ao relógio do servidor.
  return a.recargaEm === b.recargaEm ||
    (a.recargaEm !== null && b.recargaEm !== null && Math.abs(a.recargaEm - b.recargaEm) < 1000);
}

export function criarSessaoFeira({ trocar, atualizar }: Eventos) {
  let titular = '';
  let saldo: EstadoEconomiaFeira | undefined;
  let fechada = false;
  let relogio: number | undefined;
  let revisao = 0;
  let versaoSaldo = 0;
  let versaoProgresso = 0;
  let progressoLido = -1;
  let ultima: Promise<Economia>;

  function programar(instante: number | null) {
    window.clearTimeout(relogio);
    if (!fechada && instante !== null && !document.hidden) {
      relogio = window.setTimeout(notificar, Math.max(100, instante - Date.now() + 25));
    }
  }

  function publicar(dono: string, novo: EstadoEconomiaFeira) {
    const mudouDono = titular !== dono;
    if (!mudouDono && novo.concluida === undefined && saldo?.concluida !== undefined) {
      novo = { ...novo, concluida: saldo.concluida };
    }
    const mudouSaldo = !mesmoSaldo(saldo, novo);
    titular = dono;
    saldo = novo;
    programar(novo.recargaEm);
    if (mudouDono) trocar(dono, lerPasso(dono), novo);
    else if (mudouSaldo) atualizar(novo);
  }

  function confirmarTitular(dono: string) {
    if (fechada || dono !== titular) throw new Error('A sessão mudou. Confira o passo atual antes de continuar.');
  }

  function carteiraValidada(carteira: Economia): Economia {
    async function aplicar(operacao: () => Promise<EstadoEconomiaFeira>, grava: boolean) {
      confirmarTitular(carteira.dono);
      const inicio = versaoSaldo;
      const novo = await operacao();
      confirmarTitular(carteira.dono);
      if (grava) {
        versaoSaldo++;
        // Alterações em IndexedDB e no servidor não emitem o evento storage.
        try { localStorage.setItem(avisoCarteira, crypto.randomUUID()); } catch { /* Armazenamento opcional. */ }
      }
      if (grava || inicio === versaoSaldo) publicar(carteira.dono, novo);
      return saldo!;
    }
    return {
      dono: carteira.dono,
      ler: () => aplicar(carteira.ler, false),
      errar: id => aplicar(() => carteira.errar(id), true),
      comprarBonus: () => aplicar(carteira.comprarBonus, true),
    };
  }

  function revalidar(): Promise<Economia> {
    if (fechada) return Promise.reject(new Error('A aula foi fechada.'));
    const pedido = ++revisao;
    const inicio = versaoSaldo;
    const progresso = versaoProgresso;
    ultima = (async () => {
      try {
        const carteira = await abrirEconomia(dono => dono !== titular || progresso !== progressoLido);
        if (fechada) throw new Error('A aula foi fechada.');
        if (pedido !== revisao) return ultima;
        if (titular !== carteira.dono || inicio === versaoSaldo) {
          progressoLido = progresso;
          publicar(carteira.dono, carteira.inicial);
        }
        return carteiraValidada(carteira);
      } catch (erro) {
        if (!fechada && pedido !== revisao) return ultima;
        throw erro;
      }
    })();
    return ultima;
  }

  async function carregar() {
    const antes = titular;
    const carteira = await revalidar();
    // O clique pode ter sido feito antes de outra aba mudar o login.
    if (antes) confirmarTitular(antes);
    return carteira;
  }

  function notificar() {
    if (fechada || document.hidden) return;
    void revalidar().catch(() => {
      if (saldo?.recargaEm && saldo.recargaEm <= Date.now()) programar(Date.now() + 15_000);
    });
  }

  function aoVoltar(evento: PageTransitionEvent) { if (evento.persisted) notificar(); }
  function aoProgresso() {
    versaoProgresso++;
    try { localStorage.setItem(avisoProgresso, crypto.randomUUID()); } catch { /* Armazenamento opcional. */ }
    notificar();
  }
  function aoArmazenar(evento: StorageEvent) {
    if (!evento.key || evento.key === chaveProgressoLocal || evento.key === avisoProgresso) {
      versaoProgresso++;
      notificar();
    } else if (evento.key === avisoCarteira) notificar();
  }
  window.addEventListener('pageshow', aoVoltar);
  window.addEventListener('storage', aoArmazenar);
  document.addEventListener('visibilitychange', notificar);
  document.addEventListener('curso:ia-progresso-atualizado', aoProgresso);

  return {
    carregar,
    dono: () => titular,
    guardar(estado: unknown) {
      if (!titular || fechada) return;
      try { sessionStorage.setItem(prefixo + titular, JSON.stringify(estado)); }
      catch { /* A aula continua nesta visita quando o navegador bloqueia o armazenamento. */ }
    },
    fechar() {
      fechada = true;
      window.clearTimeout(relogio);
      window.removeEventListener('pageshow', aoVoltar);
      window.removeEventListener('storage', aoArmazenar);
      document.removeEventListener('visibilitychange', notificar);
      document.removeEventListener('curso:ia-progresso-atualizado', aoProgresso);
    },
  };
}
