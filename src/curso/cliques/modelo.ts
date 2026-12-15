import casos from './casos.json';

export const { relatorios, lote, periodo } = casos;
export const origens = ['navegacao', 'pesquisa'] as const;

export const nomes = { navegacao: 'Navegação', pesquisa: 'Pesquisa', total: 'Total' };
export type Origem = (typeof origens)[number];
export type Equipe = 'horta' | 'cinema' | 'radio';
export type Episodio = typeof relatorios.papel.A;
export type Linha = Episodio['origens'][Origem];

export function somar(ep: Episodio) {
  const { navegacao: n, pesquisa: p } = ep.origens;
  const visualizacoes = n.visualizacoes + p.visualizacoes;
  return { impressoes: n.impressoes + p.impressoes, visualizacoes, todas: visualizacoes + ep.externas };
}
export const taxa = (linha: Linha) => (100 * linha.visualizacoes) / linha.impressoes;
export const num = (n: number, casas = 3) => n.toLocaleString('pt-BR', { maximumFractionDigits: casas });
export const pct = (linha: Linha, casas = 3) => num(taxa(linha), casas) + '%';
export const fracao = (linha: Linha) => num(linha.visualizacoes) + ' de ' + num(linha.impressoes);
export const ponte = relatorios.papel.A,
  torre = relatorios.papel.B;
export const medido = somar(torre);

export function copiar(ep: Episodio, nav: number) {
  const { impressoes } = somar(ep);
  const blocos = impressoes / lote;
  if (!Number.isInteger(nav) || nav < 0 || nav > blocos) throw new RangeError('Lotes fora da escala.');
  function parte(id: Origem, quantidade: number) {
    const ref = ep.origens[id];
    const deCadaLote = (lote * ref.visualizacoes) / ref.impressoes;
    return { impressoes: quantidade * lote, visualizacoes: quantidade * deCadaLote, deCadaLote, quantidade };
  }
  const navegacao = parte('navegacao', nav),
    pesquisa = parte('pesquisa', blocos - nav);
  return {
    blocos,
    navegacao,
    pesquisa,
    impressoes,
    visualizacoes: navegacao.visualizacoes + pesquisa.visualizacoes,
  };
}

export const navInicial = torre.origens.navegacao.impressoes / lote;
export const blocos = medido.impressoes / lote;

export function iniciar() {
  return {
    etapa: 0,
    separou: false,
    conheceuPonte: false,
    filme: 'torre' as 'ponte' | 'torre',
    nav: navInicial,
    acertou: [false, false, false],
    comApoio: false,
    responder: false,
    abriuPesquisa: false,
    porOrigem: 'navegacao' as Origem,
    tentativas: 0,
  };
}
export type Progresso = ReturnType<typeof iniciar>;
export const caso = (p: Progresso): Equipe => (p.etapa === 4 ? 'horta' : p.etapa === 5 ? 'cinema' : 'radio');
export function restaurar(valor: string | null): Progresso {
  const zero = iniciar();
  if (!valor) return zero;
  const p = JSON.parse(valor);
  const valido = (n: number) => Number.isInteger(n) && n >= 0 && n <= blocos;
  if (
    !p ||
    !Number.isInteger(p.etapa) ||
    p.etapa < 0 ||
    p.etapa > 7 ||
    !valido(p.nav) ||
    !['ponte', 'torre'].includes(p.filme) ||
    !origens.includes(p.porOrigem) ||
    !Array.isArray(p.acertou) ||
    p.acertou.length !== 3 ||
    !p.acertou.every((v: unknown) => typeof v === 'boolean') ||
    !['separou', 'conheceuPonte', 'comApoio', 'responder', 'abriuPesquisa'].every(
      (k) => typeof p[k] === 'boolean',
    ) ||
    !Number.isSafeInteger(p.tentativas) ||
    p.tentativas < 0
  )
    return zero;
  return p;
}
export function queda(id: Equipe) {
  const { A, B } = relatorios[id];
  return origens.find((o) => taxa(B.origens[o]) < taxa(A.origens[o])) || 'nenhuma';
}
export const encerrar = (p: Progresso) => p.acertou[0] && p.acertou[1] && (!p.comApoio || p.acertou[2]);
