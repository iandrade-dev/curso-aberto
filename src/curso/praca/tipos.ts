import type { Plano } from './arte';
export type Palco = {
  objeto: HTMLElement;
  comandos: HTMLElement;
  plano: Plano;
  falar: (texto: string, objetivo: string) => void;
  mostrar: (retorno: string, feito?: boolean) => void;
  botao: (texto: string, agir: () => void, pai?: HTMLElement) => HTMLButtonElement;
  campo: (nome: string, valor: string, acao: (v: string) => void, pai?: HTMLElement) => HTMLInputElement;
};
export type Cena = (palco: Palco) => void;
