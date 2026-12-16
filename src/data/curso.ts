import dados from './curso-aulas.json';
export type Aula = {
  id: string; title: string; minutes: number; trackId: string; phase?: string; objective: string;
  sections: {title:string; text:string; example?:string; exampleFormat?:'code'; acao?:string; fala?:string; url?:string}[];
  formato?: string;
  challenge?: {prompt:string; options:{text:string; correct:boolean; feedback:string}[]};
  practice: {prompt:string; template:string}; takeaway?: string | string[]; lab?: string;
  sources: {label:string; url:string; note:string}[];
};
export const aulas = dados as Aula[];
export const trilhas = [
  {id:'tubeclub',title:'Vídeo',text:'Escolha uma pauta que você pode provar, monte o vídeo e registre o que faria no próximo episódio.'},
  {id:'imperio',title:'Produção',text:'Leve uma demonstração da pauta ao arquivo final, com roteiro de cena, montagem e revisão.'},
  {id:'web',title:'Web',text:'Conheça a turma e aprenda a criar o site do Cinema na Praça. Depois da publicação, adapte a programação ao celular, resolva a fila de ingressos com JavaScript e teste sua primeira API local.'},
  {id:'ia',title:'Código com IA',text:'Transforme um pedido em uma mudança pequena e deixe evidência para outra pessoa repetir a verificação.'}
];
export const atividades: Record<string,{url:string; name:string}> = {
  'tube-montagem':{url:'/curso/jogos/missoes/edicao.html',name:'Jogar Ilha de edição'},
  'imperio-direcao-de-cena':{url:'/curso/jogos/missoes/producao.html',name:'Jogar Bancada de formatos'},
  'ia-entrega':{url:'/curso/jogos/missoes/codigo.html',name:'Jogar Oficina de código'},
  'tube-embalagem':{url:'/curso/jogos/corte-ab.html',name:'Testar cortes A/B'},
  'tube-publicacao':{url:'/curso/jogos/retencao.html',name:'Testar a curva de retenção'},
  'imperio-audiencia-sem-planilha-fantasia':{url:'/curso/jogos/retencao.html',name:'Testar a curva de retenção'}
};
