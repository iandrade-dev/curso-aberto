// As cenas recebem os valores dos controles. Nenhuma expressão do aluno é executada.
type Controle = {
  nome: string;
  valor: string;
  opcoes?: string[];
  min?: number;
  max?: number;
  fila?: string[];
  chave?: boolean;
};
export type Resultado = { tela: string; dica: string; passou: boolean; arte?: string };
export type Caso = { pedido: string; ferramentas: Controle[]; testar: (...v: string[]) => Resultado };
export type Cenas = Record<string, (solo: boolean) => Caso>;
export const campo = (nome: string, valor = ''): Controle => ({ nome, valor });
export const escolha = (nome: string, ...opcoes: string[]): Controle => ({ nome, opcoes, valor: opcoes[0] });
export const chave = (nome: string): Controle => ({ nome, valor: '', chave: true });
export const faixa = (nome: string, min: number, max: number, inicio = min): Controle => ({
  nome,
  min,
  max,
  valor: String(inicio),
});
export const fila = (nome: string, ...fila: string[]): Controle => ({ nome, fila, valor: '' });
export const caso = (pedido: string, ferramentas: Controle[], testar: Caso['testar']): Caso => ({
  pedido,
  ferramentas,
  testar,
});
export const tela = (
  tela: string,
  passou: boolean,
  dica: string,
  feito: string,
  arte?: string,
): Resultado => ({ tela, passou, dica: passou ? feito : dica, arte });
export const normal = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
export const limpar = (s: string) => normal(s).replace(/\s+/g, '').replaceAll("'", '"').replace(/;$/, '');
export const medidor = (valor: number, total: number) =>
  '<meter min="0" max="' + total + '" value="' + Math.max(0, Math.min(total, valor)) + '"></meter>';
export const blocos = (n: number, total: number) =>
  '<div class="cadeiras">' +
  Array.from({ length: total }, (_, i) => '<i class="' + (i < n ? 'ocupada' : '') + '"></i>').join('') +
  '</div>';
