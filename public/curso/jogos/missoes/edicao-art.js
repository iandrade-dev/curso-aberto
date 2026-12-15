import { lookup } from './edicao-model.js';
export const stationX = i=>30+52*i;
const box = commands => (x,y,w,h,color,emit=0) => commands.push(['r',x,y,w,h,color,emit]);
export function room(active, collected) {
  const commands=[],r=box(commands);
  r(0,0,320,160,0x222d44);
  for(let i=0;i<12;i++)r(0,i*9,320,1,0x2b3a52);
  for(let i=0;i<6;i++){
    const x=stationX(i), take=lookup('ABCDEF'[i]), open=i===active;
    r(x-24,23,48,71,0x162238);r(x-22,25,44,4,0x536079);r(x-21,33,42,43,0x35465c);
    r(x-18,35,36,24,0x151e2d);r(x-16,37,32,20,take.tint,open?18:0);
    r(x-14,39,28,16,0x25364a);
    const y=48;
    r(x-12,y,24,3,i===2||i===4?0xeac17e:take.tint);
    r(x-8,y-6,i===0||i===5?16:7,5,take.tint);
    if(i===2||i===3||i===4)r(x+3,y-(i===3?9:4),6,4,0xf7c46e);
    r(x-12,63,24,8,0x222c3b);r(x-16,70,32,2,0x4d596a);
    r(x-21,78,42,5,0x6b675e);r(x-21,83,42,8,0x4e4b49);
    if(collected.has(take.id))r(x+15,65,4,4,0xa8e5bd,15);
  }
  r(0,94,320,66,0x2c394d);
  for(let y=100;y<160;y+=13){r(0,y,320,1,0x445267);for(let x=(y%3)*9;x<320;x+=30)r(x,y,1,13,0x445267);}
  r(0,151,320,2,0x141e2e);
  const x=stationX(active);
  r(x-12,136,24,4,0x1a2538);r(x-8,119,16,16,0x4da7ae);r(x-6,112,12,12,0xf3c48a);
  r(x-8,109,15,5,0x1c2738);r(x-9,113,4,8,0x1c2738);r(x+1,116,2,2,0x2b2731);
  r(x-9,126,4,7,0xf3c48a);r(x+6,125,4,7,0xf3c48a);
  r(x-7,134,6,3,0x78c6ce);r(x+2,134,6,3,0x78c6ce);
  return {commands,lights:[]};
}
export function film(id,p=0) {
  const commands=[],r=box(commands),take=lookup(id);
  r(0,0,320,160,0x25344a);
  for(let y=10;y<104;y+=12)r(0,y,320,1,0x354358);
  if(id==='A'||id==='F'){
    r(72,38,176,79,0x151e2e);r(82,48,156,59,0x4c4164);
    r(133,65,54,21,take.tint);r(126,72,68,5,take.tint);r(145,93,30,3,0xe9ddd9);
    if(id==='F'){r(92,65,19,4,0x9bd8ba);r(209,65,19,4,0x9bd8ba);}
    return {commands};
  }
  r(0,104,320,56,0x77594d);r(0,104,320,4,0xae8170);
  for(let j=0;j<22;j++)r(j*51%320,110+j*17%45,6+j%8,1,0x8a6d5f);
  r(75,118,170,4,0x443a3a);r(83,91,28,30,0x7d718f);r(209,91,28,30,0x7d718f);
  r(82,87,156,7,0xf0dbac);r(83,94,154,3,0xb59475);
  for(let j=0;j<9;j++)r(85+j*16,88,2,8,0xc2a380);
  let y=id==='D'?39+Math.floor(24*p):id==='E'?65:39;
  if(id==='B'){r(119,68,52,13,0xe6b195);r(151,73,13,14,0xf2c6ab);}
  else {r(140,y,40,20,0x585f72);r(143,y+3,34,11,0x8b97aa);r(147,y+18,26,4,0x303d54);}
  if(id==='E'){r(191,61,5,10,0x9bd8ba);r(196,64,10,4,0x9bd8ba);}
  return {commands};
}
