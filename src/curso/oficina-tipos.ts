export type Objeto = 'terminal' | 'arquivo' | 'grafico' | 'camera' | 'ilha' | 'mesa' | 'som';
export type Experimento = { acao: string; painel: [string, string]; observacao: string };
export type Resposta = { texto: string; feedback: string; correta: boolean };
export type Ensaio = { titulo: string; contexto: string; experimentos: Experimento[]; pergunta: string; respostas: Resposta[] };
export type Oficina = { objeto: Objeto; guia: Ensaio; caso: Ensaio; fecho: string };
