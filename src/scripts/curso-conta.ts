export type ProgressoCurso = { completed: string[]; coins: number };
export const chaveProgressoLocal = 'chaminha-v3-done';

export function lerProgressoLocal(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(chaveProgressoLocal) || '[]');
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function guardarConclusaoLocal(id: string): boolean {
  try {
    const progresso = lerProgressoLocal();
    if (!progresso.includes(id))
      localStorage.setItem(chaveProgressoLocal, JSON.stringify([...progresso, id]));
    return true;
  } catch {
    return false;
  }
}

export class ErroCurso extends Error {
  constructor(readonly status: number) {
    super('Não foi possível gravar o progresso local.');
  }
}
export function saldoLocal() {
  return Math.max(
    0,
    lerProgressoLocal().length * 10 - (localStorage.getItem('curso-bonus') === 'sim' ? 10 : 0),
  );
}
export async function buscarProgresso(): Promise<ProgressoCurso> {
  return { completed: lerProgressoLocal(), coins: saldoLocal() };
}
export async function concluirNaConta(id: string, _usuario?: string) {
  if (!guardarConclusaoLocal(id)) throw new ErroCurso(507);
  return buscarProgresso();
}
