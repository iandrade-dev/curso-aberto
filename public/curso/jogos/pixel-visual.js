const H=160,W=320,ns='http://www.w3.org/2000/svg';
const c=v=>'#'+v.toString(16).padStart(6,'0');
export function svgSurface(svg,commands){
 let index=0;
 const append=(name,attr)=>{
  const existing=svg.children[index++];
  const node=existing?.localName===name?existing:document.createElementNS(ns,name);
  for(const [key,v] of Object.entries(attr)){
   const next=String(v);
   if(node.getAttribute(key)!==next)node.setAttribute(key,next);
  }
  if(existing!==node){if(existing)existing.replaceWith(node);else svg.appendChild(node);}
 };
 for(const a of commands){
  if(a[0]==='r'){const [,x,y,width,height,col]=a;append('rect',{x,y,width,height,fill:c(col)});}
  if(a[0]==='e'){const [,cx,cy,rx,ry,col]=a;append('ellipse',{cx,cy,rx,ry,fill:c(col)});}
  if(a[0]==='l'){const [,x1,y1,x2,y2,sw,col]=a;append('line',{x1,y1,x2,y2,'stroke-width':sw,stroke:c(col)});}
 }
 for(let i=svg.children.length-1;i>=index;i--)svg.children[i].remove();
}
export async function setupRenderer({canvas,svg,mode,getPicture,name='LAB'}){
 try{
  // Delay loading the engine until the browser exposes WebGL2. Give the fallback its initial frame immediately.
  const gl=canvas.getContext('webgl2',{antialias:false});
  if(!gl) throw new Error('WebGL2 indisponível');
  const {createRenderer,buildPalette,registerPalette,rampFrom,hexToLinear}=await import('./pixel-engine/pixelcore.js');
  const ramps=[
   [0x0d1e20,0x213b3d,0x4d6665,0x8da8a2,0xe1f2dd],
   [0x14282a,0x32504b,0x63816e,0x99b99e,0xd9ebce],
   [0x2b1d23,0x754538,0xa97849,0xe6b076,0xffdba0,0xfff4cd],
   [0x19353a,0x3a6972,0x6fb0a8,0xbde9cb,0xecffde],
  ];
  const palette='chaminha-labs-'+name;
  registerPalette(palette,buildPalette({ramps:ramps.map(r=>rampFrom(r,20))}));
  const r=createRenderer(canvas,{width:W,height:H,quality:'low',nopasses:['gi','shafts'],autoResize:false}),b=r.batch;
  r.setEnvironment({palette,sky:{top:[.11,.17,.17],bottom:[.18,.26,.23]},ambient:{near:[.8,.8,.74],far:[.72,.8,.79]},bloom:{threshold:.62,intensity:.5,radius:6},grade:{dither:.025}});
  const draw=({commands,lights=[]},time=0)=>{
   r.begin({x:0,y:0},time);
   // Use a common depth; ordered opaque zero-occlusion primitives are submitted from back to front.
   for (const a of commands){
    b.resetStyle().style({z:.51,occ:0,shade:'flat',mat:{unlit:true},emis:a.at(-1)??0,noGI:true});
    if(a[0]==='r'){const [,x,y,w,h,col]=a;b.rect(x,y,w,h,col);}
    if(a[0]==='e'){const [,x,y,rx,ry,col]=a;b.ellipse(x,y,rx,ry,0,col);}
    if(a[0]==='l'){const [,x,y,xx,yy,width,col]=a;b.line(x,y,xx,yy,width,col);}
   }
   for(const [x,y,radius,intensity,col] of lights)r.addLight({x,y,radius,intensity,color:hexToLinear(col),kind:'point'});
   r.end();
  };
  draw(getPicture());
  const fallback=()=>{canvas.hidden=true;svg.hidden=false;mode.textContent='Cena interativa';document.body.dataset.engine='svg';svgSurface(svg,getPicture().commands);};
  canvas.addEventListener('webglcontextlost',fallback,{once:true});
  canvas.hidden=false;svg.hidden=true;document.body.dataset.engine='pixelcore';mode.textContent='Cena interativa';
  return ({picture,time=0})=>{if(!canvas.hidden){try{draw(picture,time)}catch{fallback()}}if(canvas.hidden)svgSurface(svg,picture.commands);};
 }catch{
  canvas.hidden=true;svg.hidden=false;document.body.dataset.engine='svg';mode.textContent='Cena interativa';
  return ({picture})=>svgSurface(svg,picture.commands);
 }
}
export function tapePicture(shot){
 const wide=shot.id==='wide'||shot.id==='glow', glow=shot.id==='glow', cup=shot.id==='cup'||glow, spark=shot.id==='wick';
 const p=shot.p;
 const commands=[],lights=[];
 const r=(x,y,w,h,color,emit=0)=>commands.push(['r',x,y,w,h,color,emit]);
 const e=(x,y,w,h,color,emit=0)=>commands.push(['e',x,y,w,h,color,emit]);
 const l=(x,y,xx,yy,width,color,emit=0)=>commands.push(['l',x,y,xx,yy,width,color,emit]);
 r(0,0,320,160,0x13272a);
 for(let i=0;i<14;i++)r(0,i*7,320,7,[0x142b2f,0x193135,0x1c363a,0x203738][Math.min(3,Math.floor(i/4))]);
 const bx=wide?182:167, by=wide?115:140, s=wide?1:1.6;
 if(glow){e(bx+5,83,124,74,0x344a43);e(bx+5,88,77,55,0x515745);}
 r(wide?19:-31,wide?18:7,106,53,0x16272b);r(wide?23:-27,wide?22:11,98,45,0x2e494f);
 for(let i=0;i<4;i++){const j=wide?23:-27;r(j+i*29,wide?22:11,2,45,0x3e575c);}
 r(wide?23:-27,wide?45:34,98,2,0x52625d);
 if(wide){for(let i=0;i<7;i++){r(235+i*12,25+(i%2)*12,2,18,0x5d6964);r(231+i*12,23+(i%2)*12,9,2,0x485a55);}}
 if(wide){r(0,94,65,5,0x4c4c3f);for(let i=0;i<3;i++){r(i*19+5,84,12,11,0x4f654e);r(i*19+7,80,8,4,0x698878);}}
 r(0,by,320,160-by,glow?0x775b42:0x3c4339);r(0,by,320,5,glow?0xa17b54:0x576553);
 for(let i=0;i<34;i++){const x=(i*157)%320,y=by+7+(i*41)%42;r(x,y,4+i%7,1,glow?0x9b7754:0x566054);}
 e(bx,by+4,35*s,7*s,0x202d2c);
 e(bx,by,23*s,6*s,glow?0x936744:0x575844);e(bx,by-3*s,19*s,5*s,glow?0xb27e52:0x616754);
 r(bx-11*s,by-14*s,22*s,12*s,glow?0xc19465:0x827e69);e(bx,by-14*s,11*s,3*s,glow?0xdeac72:0xa7a17d);
 r(bx-1.3*s,by-21*s,2.6*s,6*s,glow?0x443538:0x363c36);
 if(cup){
  const y=by-63*s,x=bx-23*s;
  l(x,y+5*s,x+3*s,by-7*s,2,0x90a98a);l(x+46*s,y+5*s,x+43*s,by-7*s,2,0x94aea1);
  l(x+3*s,y+3*s,x+43*s,y+3*s,2,glow?0xd1d7a9:0x97aca2);l(x+8*s,y+10*s,x+9*s,by-17*s,1,0x637e76);
 }
 if(spark||glow){
  const f=glow?Math.sin(p*20)*1.6:0,x=spark?Math.round(104+60*p):bx,y=spark?Math.round(by-35*s+12*s*p):by-32*s+f;
  if(glow){r(bx-1,y-14,2,42,0xb7a271);e(bx,y,16,25,0x97815c);}
  e(x,y,spark?6:7,spark?5:13,0xedac63,95);
  e(x+1,y+1,spark?3:4,spark?3:8,0xf9e5a1,185);
  for(let j=0;j<10;j++){const ang=j*2.399,rad=7+j*2+p*11;e(Math.round(x+Math.cos(ang)*rad),Math.round(y+Math.sin(ang)*rad*.75),j%4===0?1.4:.6,j%4===0?1.4:.6,0xd8a56e,65);}
  lights.push([x,y,glow?94:50,.65,0xfbc580]);
 }
 return {commands,lights};
}
