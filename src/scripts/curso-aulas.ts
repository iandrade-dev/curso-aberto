import {praca} from './cinema-cena';
let encerrarCapa: (()=>void)|undefined;
function capa(lista:HTMLElement){
  const canvas=lista.querySelector<HTMLCanvasElement>('[data-cinema-capa]');
  if(!canvas)return;
  const reduzido=matchMedia('(prefers-reduced-motion: reduce)');
  let timer=0, tempo=0;
  const desenhar=()=>{praca(canvas,tempo,true);tempo+=.1;};
  const controle=lista.querySelector<HTMLButtonElement>('[data-pausa-capa]')!;
  let visivel=false, pausada=reduzido.matches;
  function atualizar(){
    clearInterval(timer);
    controle.textContent=pausada?'Animar cena':'Pausar cena';
    if(visivel&&!pausada)timer=window.setInterval(desenhar,100);
  }
  controle.onclick=()=>{pausada=!pausada;atualizar()};
  const observar=new IntersectionObserver(([entrada])=>{
    visivel=entrada.isIntersecting;
    atualizar();
  });
  desenhar(); observar.observe(canvas);
  encerrarCapa=()=>{observar.disconnect();clearInterval(timer)};
}
document.addEventListener('astro:before-swap',()=>encerrarCapa?.());
import { buscarProgresso, lerProgressoLocal } from './curso-conta';

function load<T>(k:string,f:T):T {try{const v=localStorage.getItem(k);return v ? JSON.parse(v) : f;}catch{return f;}}
function save(k:string,v:unknown) {try{localStorage.setItem(k,JSON.stringify(v));}catch{}}
const done = lerProgressoLocal;
function montar(){
  const lista=document.querySelector<HTMLElement>('[data-lista-curso]');
  if(lista&&!lista.dataset.ready){
    lista.dataset.ready='1';
    capa(lista);
    const abrirTrilha=()=>{for(const grupo of lista.querySelectorAll<HTMLDetailsElement>('[data-grupo-aulas]'))if('#'+grupo.id===location.hash)grupo.open=true;};
    abrirTrilha();
    const eventos = new AbortController();
    const signal = eventos.signal;
    document.addEventListener('astro:before-swap',()=>eventos.abort(),{once:true});
    window.addEventListener('hashchange',abrirTrilha,{signal});
    document.addEventListener('click',e=>{
      const hash=(e.target as Element).closest<HTMLAnchorElement>('a')?.hash;
      if(hash?.startsWith('#trilha-')&&hash===location.hash)abrirTrilha();
    },{signal});
    const links=[...lista.querySelectorAll<HTMLElement>('[data-aula-id]')];
    const contagem=lista.querySelector<HTMLElement>('[data-total-aulas]')!;
    const filtro=lista.querySelector<HTMLInputElement>('[data-busca-aulas]')!;
    const empty=lista.querySelector<HTMLElement>('[data-sem-aulas]')!;
    const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const paint = (completed: string[], account: boolean) => {
      const total = links.filter(link => completed.includes(link.dataset.aulaId!)).length;
      const continuar=lista.querySelector<HTMLAnchorElement>('[data-web-retomar]');
      const web=links.filter(el=>el.dataset.aulaId?.startsWith('web-'));
      const falta=web.find(el=>!completed.includes(el.dataset.aulaId!));
      if(continuar){
        continuar.href=(falta||web[0]).querySelector('a')!.href;
        continuar.textContent=!falta?'Rever a trilha →':falta===web[0]?'Começar a trilha →':'Continuar na aula '+(web.indexOf(falta)+1)+' →';
      }
      contagem.hidden = false;
      contagem.textContent = `${total} de ${links.length} concluídas neste navegador`;
      links.forEach(link => {
        const minutes = link.querySelector<HTMLElement>('[data-aula-minutos]')!;
        const duration = minutes.textContent?.replace(/^✓ /, '') || '';
        minutes.textContent = completed.includes(link.dataset.aulaId!) ? `✓ ${duration}` : duration;
      });
    };
    function atualizarProgresso() {
      paint(done(), false);
      void buscarProgresso().then(account => {
        if (account) paint(account.completed, false);
      }).catch(() => {});
    }
    atualizarProgresso();
    window.addEventListener('pageshow', ({ persisted }) => {
      if (persisted) atualizarProgresso();
    },{signal});
    filtro.addEventListener('input',()=>{
      const q=norm(filtro.value.trim()); let vis=0;
      for(const grupo of lista.querySelectorAll<HTMLDetailsElement>('[data-grupo-aulas]')){
        let matches=0;
        for(const a of grupo.querySelectorAll<HTMLElement>('[data-filtro]')){
          const hit=!q||norm(a.dataset.filtro||'').includes(q);a.hidden=!hit;if(hit)matches++;
        }
        for (const modulo of grupo.querySelectorAll<HTMLElement>('[data-modulo-aulas]')) {
          modulo.hidden = !modulo.querySelector('[data-filtro]:not([hidden])');
        }
        grupo.hidden=matches===0;if(q&&matches)grupo.open=true; vis+=matches;
      }
      empty.hidden=vis>0;
    });
  }
  for(const form of document.querySelectorAll<HTMLFormElement>('[data-curso-projeto]:not([data-ready])')){
    form.dataset.ready='1';const key='iandrade-projeto:'+form.dataset.cursoProjeto;
    const fields=[...form.querySelectorAll<HTMLTextAreaElement>('textarea')];const old=load<Record<string,string>>(key,{});
    fields.forEach(f=>f.value=old[f.name]??'');
    form.addEventListener('input',()=>save(key,Object.fromEntries(fields.map(f=>[f.name,f.value]))));
    form.addEventListener('submit',e=>{e.preventDefault();const md='# '+form.querySelector('h3')?.textContent+'\n\n'+fields.map(f=>'## '+f.dataset.projetoLabel+'\n\n'+f.value.trim()+'\n').join('\n');const url=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));const l=document.createElement('a');l.href=url;l.download='projeto-'+form.dataset.cursoProjeto+'.md';l.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  }
}
document.addEventListener('astro:page-load',montar);
montar();
