export const comContas = import.meta.env.PUBLIC_CURSO_CONTAS === '1';

export type ContaCurso = { username: string; role: 'student' | 'admin' };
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
    if (!progresso.includes(id)) localStorage.setItem(chaveProgressoLocal, JSON.stringify([...progresso, id]));
    return true;
  } catch {
    return false;
  }
}

export function retirarConclusaoLocal(id: string) {
  try {
    const progresso = lerProgressoLocal();
    if (progresso.includes(id)) localStorage.setItem(chaveProgressoLocal, JSON.stringify(progresso.filter(aula => aula !== id)));
  } catch {
    // O servidor mantém a conclusão mesmo que o armazenamento não permita remover a cópia.
  }
}

export class ErroCurso extends Error {
  constructor(readonly status: number) {
    super(`A API do curso respondeu com código ${status}.`);
  }
}

export async function pedirCurso<T>(path: string, method = 'GET', body?: object): Promise<T> {
  const response = await fetch(`/api/curso/v1${path}`, {
    method,
    credentials: 'same-origin',
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  if (!response.ok) throw new ErroCurso(response.status);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function saldoLocal() {
  let bonus = false;
  try { bonus = localStorage.getItem('curso-bonus') === 'sim'; } catch {}
  return Math.max(0, lerProgressoLocal().length * 10 - (bonus ? 10 : 0));
}

// O marcador usa um caractere proibido em nomes de conta.
export const visitante = '@visitante';
export async function buscarProgresso(usuario?: string): Promise<ProgressoCurso | null> {
  if (!comContas || usuario === visitante) return { completed: lerProgressoLocal(), coins: saldoLocal() };
  try {
    return await pedirCurso<ProgressoCurso>('/progress');
  } catch (error) {
    if (error instanceof ErroCurso && error.status === 401) return null;
    throw error;
  }
}

export async function concluirNaConta(id: string, username: string): Promise<ProgressoCurso> {
  if (!comContas || username === visitante) {
    if (!guardarConclusaoLocal(id)) throw new ErroCurso(507);
    return { completed: lerProgressoLocal(), coins: saldoLocal() };
  }
  if (!username) throw new ErroCurso(401);
  return pedirCurso<ProgressoCurso>(`/progress/${encodeURIComponent(id)}`, 'PUT', { username });
}
