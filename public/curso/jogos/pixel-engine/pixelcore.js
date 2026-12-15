function e(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`,desynchronized:!0});if(!t)throw Error(`WebGL2 is required but not available`);let r=t.getExtension(`EXT_color_buffer_float`),i=t.getExtension(`EXT_color_buffer_half_float`),a=t.getExtension(`OES_texture_float_linear`),o=t.getExtension(`WEBGL_debug_renderer_info`),s={floatTargets:!!(r||i),floatLinear:!!a,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxDrawBuffers:t.getParameter(t.MAX_DRAW_BUFFERS),renderer:String(o?t.getParameter(o.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),software:!1,timerExt:t.getExtension(`EXT_disjoint_timer_query_webgl2`)};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.PACK_ALIGNMENT,1),n(t),{gl:t,caps:s}}const t=/* @__PURE__ */ new WeakMap;function n(e){let n=t.get(e);if(n)return n.bytes=0,n.sizes=/* @__PURE__ */ new WeakMap,n.kinds.clear(),n;let r=n={bytes:0,sizes:/* @__PURE__ */ new WeakMap,kinds:/* @__PURE__ */ new Map};t.set(e,r);let i=t=>{let n=e[t].bind(e);try{e[t]=e=>{if(e){let t=r.sizes.get(e);if(t){r.bytes-=t.b,r.sizes.delete(e);let n=r.kinds.get(t.k);n&&(n.n--,n.bytes-=t.b,n.n<=0&&r.kinds.delete(t.k))}}n(e)}}catch{}};return i(`deleteTexture`),i(`deleteRenderbuffer`),r}function r(e,t){switch(t){case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:return 8;case e.RGBA32F:return 16;case e.R8:return 1;case e.RG8:case e.R16F:return 2;case e.RGB8:return 3;default:return 4}}function i(e,r,i,a){let o=t.get(e)||n(e);o.sizes.set(r,{b:i,k:a}),o.bytes+=i;let s=o.kinds.get(a);s?(s.n++,s.bytes+=i):o.kinds.set(a,{n:1,bytes:i})}function a(e,t){switch(t){case e.RGBA8:return`RGBA8`;case e.RGBA16F:return`RGBA16F`;case e.RGBA16UI:return`RGBA16UI`;case e.RG8:return`RG8`;case e.R8:return`R8`;case e.RG16F:return`RG16F`;case e.R16F:return`R16F`;case e.RGBA32F:return`RGBA32F`;case e.R11F_G11F_B10F:return`R11F_G11F_B10F`;case e.RGB8:return`RGB8`;default:return`0x`+t.toString(16)}}function o(e){let n=t.get(e);return n?n.bytes:0}const s=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function c(e,t,n,r=`program`){let i=d(e,e.VERTEX_SHADER,t,r+`.vs`),a=d(e,e.FRAGMENT_SHADER,n,r+`.fs`),o=e.createProgram();if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let t=e.getProgramInfoLog(o);throw e.deleteProgram(o),Error(`[gl] link failed for ${r}: ${t}`)}e.deleteShader(i),e.deleteShader(a);let s={},c={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let t=0;t<l;t++){let n=e.getActiveUniform(o,t);if(!n)continue;let r=n.name.replace(/\[0\]$/,``),i=e.getUniformLocation(o,n.name);s[r]=i,c[r]=f(e,n.type,n.size,i)}let u={},p=e.getProgramParameter(o,e.ACTIVE_ATTRIBUTES);for(let t=0;t<p;t++){let n=e.getActiveAttrib(o,t);n&&(u[n.name]=e.getAttribLocation(o,n.name))}return{program:o,loc:s,attr:u,use(){e.useProgram(o)},set(e){for(let t in e){let n=c[t];n&&n(e[t])}}}}const l=/* @__PURE__ */ new WeakMap;function u(e,t){l.set(e,t||``)}function d(e,t,n,r){let i=e.createShader(t),a=l.get(e);if(a){let e=/^\s*#version[^\n]*\n/.exec(n);e&&(n=e[0]+a+(a.endsWith(`
`)?``:`
`)+n.slice(e[0].length))}if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)||``,a=n.split(`
`).map((e,t)=>String(t+1).padStart(4)+`: `+e).join(`
`);throw e.deleteShader(i),Error(`[gl] compile failed for ${r}:\n${t}\n${a}`)}return i}function f(e,t,n,r){let i=n>1;switch(t){case e.FLOAT:return i?t=>e.uniform1fv(r,t):t=>e.uniform1f(r,t);case e.FLOAT_VEC2:return t=>e.uniform2fv(r,t);case e.FLOAT_VEC3:return t=>e.uniform3fv(r,t);case e.FLOAT_VEC4:return t=>e.uniform4fv(r,t);case e.INT:case e.BOOL:return i?t=>e.uniform1iv(r,t):t=>e.uniform1i(r,t);case e.INT_VEC2:case e.BOOL_VEC2:return t=>e.uniform2iv(r,t);case e.INT_VEC3:case e.BOOL_VEC3:return t=>e.uniform3iv(r,t);case e.INT_VEC4:case e.BOOL_VEC4:return t=>e.uniform4iv(r,t);case e.FLOAT_MAT2:return t=>e.uniformMatrix2fv(r,!1,t);case e.FLOAT_MAT3:return t=>e.uniformMatrix3fv(r,!1,t);case e.FLOAT_MAT4:return t=>e.uniformMatrix4fv(r,!1,t);case e.SAMPLER_2D:case e.SAMPLER_3D:case e.SAMPLER_2D_ARRAY:case e.INT_SAMPLER_2D:case e.UNSIGNED_INT_SAMPLER_2D:{let n=t===e.SAMPLER_3D?e.TEXTURE_3D:t===e.SAMPLER_2D_ARRAY?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D;return t=>{typeof t==`number`?e.uniform1i(r,t):(e.activeTexture(e.TEXTURE0+t.unit),e.bindTexture(t.target||n,t.tex),e.uniform1i(r,t.unit))}}default:return()=>{throw Error(`[gl] unsupported uniform type 0x`+t.toString(16))}}}function p(e,t){let n=e.createTexture(),o=t.depth?e.TEXTURE_3D:e.TEXTURE_2D,s=t.internalFormat??e.RGBA8,c=t.format??e.RGBA,l=t.type??e.UNSIGNED_BYTE,u=t.filter??e.NEAREST,d=t.wrap??e.CLAMP_TO_EDGE;return e.bindTexture(o,n),t.depth?(e.texImage3D(o,0,s,t.width,t.height,t.depth,0,c,l,t.data??null),e.texParameteri(o,e.TEXTURE_WRAP_R,d)):e.texImage2D(o,0,s,t.width,t.height,0,c,l,t.data??null),e.texParameteri(o,e.TEXTURE_MIN_FILTER,u),e.texParameteri(o,e.TEXTURE_MAG_FILTER,u),e.texParameteri(o,e.TEXTURE_WRAP_S,d),e.texParameteri(o,e.TEXTURE_WRAP_T,d),i(e,n,t.width*t.height*(t.depth||1)*r(e,s),`${t.width}x${t.height}${t.depth?`x`+t.depth:``} ${a(e,s)}`),n}function m(e,t){let n=t.attachments??[{}],r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r);let a=n.map((n,r)=>{let i=p(e,{width:t.width,height:t.height,...n});return e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,i,0),i}),o=null;t.depth&&(o=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,o),o&&i(e,o,t.width*t.height*4,`${t.width}x${t.height} depth`));let s=e.checkFramebufferStatus(e.FRAMEBUFFER);if(s!==e.FRAMEBUFFER_COMPLETE)throw Error(`[gl] framebuffer incomplete: 0x`+s.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null);let c=a.map((t,n)=>e.COLOR_ATTACHMENT0+n);return{fbo:r,tex:a,depth:o,width:t.width,height:t.height,bind(){e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(0,0,t.width,t.height),e.drawBuffers(c)},dispose(){e.deleteFramebuffer(r),a.forEach(t=>e.deleteTexture(t)),o&&e.deleteRenderbuffer(o)}}}function h(e){e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}function g(e,t){return t.floatTargets?{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function _(e,t){let n=t.timerExt,r={},i=[],a=[],o=[],s=null;return{results:r,get pendingCount(){return a.length},get poolSize(){return i.length},begin(t){if(!n||s||a.length>=64)return;let r=i.length?i.pop():e.createQuery();if(!r)return;e.beginQuery(n.TIME_ELAPSED_EXT,r),s=r;let c=o.length?o.pop():{name:``,q:null};c.name=t,c.q=r,a.push(c)},end(){n&&s&&(e.endQuery(n.TIME_ELAPSED_EXT),s=null)},poll(){if(!n||a.length===0)return r;let t=e.getParameter(n.GPU_DISJOINT_EXT),c=0;for(let n=0;n<a.length;n++){let l=a[n],u=l.q;u!==s&&e.getQueryParameter(u,e.QUERY_RESULT_AVAILABLE)?(t||(r[l.name]=e.getQueryParameter(u,e.QUERY_RESULT)/1e6),i.push(u),l.q=null,o.push(l)):a[c++]=l}return a.length=c,r},dispose(){s&&=(e.endQuery(n.TIME_ELAPSED_EXT),null);for(let t of a)t.q&&e.deleteQuery(t.q);for(let t of i)e.deleteQuery(t);a.length=0,i.length=0,o.length=0}}}const v=/* @__PURE__ */ new Float32Array(256);v[0]=1;const y=/* @__PURE__ */ new Map([[16,0]]);let b=1,x=1;const S=(e,t,n)=>{let r=e==null?t:+e;return Math.max(0,Math.min(n*16,Math.round((r===r?r:t)*16)))};function C(e){if(typeof e==`number`){if(!(e>=0&&e<32))throw RangeError(`materialId: id ${e} is outside 0..31`);return e|0}if(!e)return 0;let t=S(e.receive,1,2),n=S(e.gloss,0,1),r=S(e.transl,0,1),i=S(e.reflect,0,1),a=t+n*64+r*64*32+i*64*32*32+(e.unlit?2097152:0),o=y.get(a);if(o!==void 0)return o;if(b>=32)throw RangeError(`materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)`);let s=b++,c=s*8;return v[c]=t/16,v[c+1]=n/16,v[c+2]=r/16,v[c+3]=i/16,v[c+4]=+!!e.unlit,y.set(a,s),x++,s}const w=()=>b,T=()=>x;function E(){for(let e=1;e<b;e++)if(v[e*8+4]>.5)return!0;return!1}function D(e=/* @__PURE__ */ new Uint8Array(256)){for(let t=0;t<32;t++){let n=t*8,r=v,i=t<b;e[t*4]=Math.round((i?r[n]:1)*112),e[t*4+1]=Math.round(r[n+1]*255),e[t*4+2]=Math.round(r[n+2]*255),e[t*4+3]=Math.round(r[n+3]*255);let a=(32+t)*4;e[a]=r[n+4]>.5?255:0,e[a+1]=0,e[a+2]=0,e[a+3]=0}return e}const O=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),k=[`FRONT`,`HERO`,`ACTOR`,`SURFACE`,`WALL`],A=e=>Number.isInteger(e)?e.toFixed(1):String(e),j=e=>Math.max(1,Math.min(255,Math.round(e*255))),M=e=>e/255;function N(e=O,t={}){let n=[];for(let t of Object.keys(e)){let r=e[t];if(!r||typeof r.z!=`number`||!(r.z>0&&r.z<=1))throw Error(`depth band ${t}: z must be in (0, 1]`);n.push({name:t,z:r.z,parallax:typeof r.parallax==`number`?r.parallax:1})}for(let e of k)if(!n.some(t=>t.name===e))throw Error(`depth model needs a ${e} band`);n.sort((e,t)=>e.z-t.z);let r={},i={};for(let e of n)r[e.name]=e.z,i[e.name]=e.parallax;let a=r.WALL,o=r.FRONT,s=n.filter(e=>e.z>a&&e.parallax!==1&&e.z<.97);n.filter(e=>e.z>=.97);let c=s.length?s[s.length-1].z:a,l=(e,t)=>(e+t)/2,u=t.bgStart??(s.length?l(a,s[0].z):l(a,1)),d=s.length>1?l(s[0].z,s[1].z):2,f=s.length>2?l(s[1].z,s[2].z):2,p=[];for(let e=0;e<n.length;e++){let t=n[e],r=n[e+1];if(!r){p.push([1/0,t.parallax]);break}r.parallax!==t.parallax&&p.push([l(t.z,r.z),t.parallax])}let m=e=>{for(let[t,n]of p)if(e<t)return n;return p[p.length-1][1]},h=A(p[p.length-1][1]);for(let e=p.length-2;e>=0;e--)h=`(z) < ${A(p[e][0])} ? ${A(p[e][1])} : ${h}`;let g={playMin:t.playMin??o-.05,playMax:t.playMax??a,behind:t.behind??a+.02,frameZ:t.frameZ??.18,fullFg:t.fullFg??o-.02,skyZ:t.skyZ??.97,airZ:t.airZ??.5,tol:t.tol??.045},_=Math.round(r.HERO*255),v=Math.round(r.ACTOR*255),y=[`#define Z_FRONT ${A(o)}`,`#define Z_WALL ${A(a)}`,`#define Z_FAR ${A(c)}`,`#define Z_SURFACE ${A(r.SURFACE)}`,`#define PLAY_Z_MIN ${A(g.playMin)}`,`#define PLAY_Z_MAX ${A(g.playMax)}`,`#define Z_BEHIND ${A(g.behind)}`,`#define Z_FRAME ${A(g.frameZ)}`,`#define Z_FULL_FG ${A(g.fullFg)}`,`#define Z_BG_START ${A(u)}`,`#define Z_BG_SPLIT1 ${A(d)}`,`#define Z_BG_SPLIT2 ${A(f)}`,`#define Z_AIR ${A(g.airZ)}`,`#define CLS_TOL ${A(g.tol)}`,`#define ZB_ACTOR_MIN ${A(_-1)}`,`#define ZB_ACTOR_MAX ${A(v+1)}`,`#define ZB_HERO_MAX ${A(_+1.5)}`,`#define PARALLAX_OF(z) (${h})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(i),bands:Object.freeze(n),...g,bgStart:u,bgSplit1:d,bgSplit2:f,far:c,zToByte:j,byteToZ:M,parallaxOf:m,glsl:y,parallaxGlsl:h})}const P=N(),F=P.Z;P.PARALLAX,P.playMin,P.playMax;const I=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,L=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, …)
`,R=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ee=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,z=`
float hash21(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  ivec2 ip = ivec2(i);
  float a = hash21(ip), b = hash21(ip + ivec2(1, 0));
  float c = hash21(ip + ivec2(0, 1)), d = hash21(ip + ivec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,B=`
bool thinLine(vec2 p, vec2 a, vec2 b, bool firstIsB) {
  const float TIE = 1.0 / 1024.0;
  vec2 d = b - a;
  vec2 m = 0.5 * (a + b);
  bool xMajor = abs(d.x) >= abs(d.y);
  // "u" = major axis, "v" = minor axis
  float pu = xMajor ? p.x : p.y, pv = xMajor ? p.y : p.x;
  float au = xMajor ? a.x : a.y, av = xMajor ? a.y : a.x;
  float bu = xMajor ? b.x : b.y, bv = xMajor ? b.y : b.x;
  float du = bu - au, dv = bv - av;
  float mv = xMajor ? m.y : m.x;
  float lo = min(au, bu), hi = max(au, bu);
  if (ceil(lo - 0.5) + 0.5 > hi) return all(equal(floor(p), floor(m)));   // no pixel centre in range
  if (pu < lo || pu > hi) return false;
  float v = du != 0.0 ? av + (pu - au) * (dv / du) : av;
  float vr = floor(v + 0.5);                 // nearest pixel boundary
  float row = floor(v);
  if (abs(v - vr) < TIE) {                   // through a pixel corner: rows vr-1 and vr tie
    float toward = mv - v;
    if (abs(toward) < TIE) toward = (firstIsB ? bv : av) - v;
    if (abs(toward) < TIE) toward = 1.0;
    row = toward > 0.0 ? vr : vr - 1.0;
  }
  return row == floor(pv);
}
float distL1(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a, q = p - a;
  float best = min(abs(q.x) + abs(q.y), abs(q.x - d.x) + abs(q.y - d.y));
  if (d.x != 0.0) { vec2 e = q - d * clamp(q.x / d.x, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  if (d.y != 0.0) { vec2 e = q - d * clamp(q.y / d.y, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  return best;
}
bool thinChain(vec2 p, vec2 a, vec2 b) {
  // sampled slightly up-left so a segment exactly on a pixel boundary takes the pixel that starts there
  return distL1(p - vec2(1.0 / 256.0, 1.0 / 512.0), a, b) <= 0.5;
}
`,V=`
#define MAX_CLS 8
uniform float u_clsZ[MAX_CLS];   // nominal z per class; world and unused slots hold -10
uniform int u_clsWorld;          // index of the world class
uniform int u_clsSky;            // index of the screen-anchored sky class, or -1
uniform int u_clsCount;
int scrollClass(float zb) {
  if (zb >= 254.5 && u_clsSky >= 0) return u_clsSky;
  float z = zb / 255.0;
  int best = u_clsWorld;
  float bd = CLS_TOL;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    float d = abs(z - u_clsZ[i]);
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
`,te=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`,H=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,ne=`#version 300 es
precision highp float;
precision highp int;
${H}
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;
layout(location = 2) in vec4 a_color;
layout(location = 3) in uvec4 a_style;
layout(location = 4) in vec4 a_outline;
layout(location = 5) in float a_param;
uniform vec2 u_origin;    // world px of buffer coordinate (0,0)  (= integer camera - pad)
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_color;
flat out ivec4 v_style;
flat out float v_mat;
flat out vec3 v_outline;
flat out float v_param;

void main() {
  int type = int(a_style.z & 15u);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0, g1 = a_g1;
  vec2 pos;
  const float PAD = 1.5;
  if (type == T_RECT) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == T_RECT_ROT || type == T_ELLIPSE) {
    g0.xy -= u_origin;
    vec2 ax = g1.xy, ay = vec2(-g1.y, g1.x);
    vec2 h = g0.zw + PAD;
    pos = g0.xy + ax * (h.x * s.x) + ay * (h.y * s.y);
  } else if (type == T_LINE || type == T_CAPSULE) {
    g0 -= u_origin.xyxy;
    vec2 a = g0.xy, b = g0.zw;
    vec2 d = b - a;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = (type == T_LINE ? 0.5 : max(g1.x, g1.y)) + PAD;
    pos = mix(a - t * r, b + t * r, c.x) + n * (r * s.y);
  } else if (type == T_CIRCLE) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + PAD) * s;
  } else {
    g0 -= u_origin.xyxy;
    g1 -= u_origin.xyxy;
    vec2 lo = min(min(g0.xy, g0.zw), min(g1.xy, g1.zw));
    vec2 hi = max(max(g0.xy, g0.zw), max(g1.xy, g1.zw));
    pos = mix(lo - PAD, hi + PAD, c);
  }
  v_g0 = g0;
  v_g1 = g1;
  v_color = a_color;
  v_style = ivec4(a_style);
  v_outline = a_outline.rgb;
  v_mat = a_outline.a > 0.99 ? 0.0 : a_outline.a;   // 255 = an outline without a material
  v_param = a_param;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,U=`${I}
${H}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_color;
flat in ivec4 v_style;
flat in float v_mat;
flat in vec3 v_outline;
flat in float v_param;
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;   // material id, ao (0 for dynamic primitives)

const vec2 BIAS = vec2(1.0 / 256.0, 1.0 / 512.0);
const float SLACK = 1.0 / 4096.0;
const float BEVEL_W = 2.0;
${B}

// Exact signed distance to a tapered capsule (hull of two discs). g = unit gradient,
// rl = local radius (for the shading dome). Requires |b-a| > |ra-rb| (batch.js guarantees it).
float sdCapsule(vec2 p, vec2 a, vec2 b, float ra, float rb, out vec2 g, out float rl) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 t = ab / len;
  vec2 n = vec2(-t.y, t.x);
  vec2 q = p - a;
  float y = dot(q, t);
  float xs = dot(q, n);
  float x = abs(xs);
  float sx = xs < 0.0 ? -1.0 : 1.0;
  float s = (ra - rb) / len;
  float c = sqrt(max(0.0, 1.0 - s * s));
  float k = c * y - s * x;
  float d;
  vec2 gl;
  if (k < 0.0) {
    float l = length(vec2(x, y));
    d = l - ra;
    gl = l > 1e-5 ? vec2(x, y) / l : vec2(0.0);
    rl = ra;
  } else if (k > c * len) {
    vec2 e = vec2(x, y - len);
    float l = length(e);
    d = l - rb;
    gl = l > 1e-5 ? e / l : vec2(0.0);
    rl = rb;
  } else {
    d = c * x + s * y - ra;
    gl = vec2(c, s);
    rl = mix(ra, rb, clamp(k / max(c * len, 1e-5), 0.0, 1.0));
  }
  g = n * (gl.x * sx) + t * gl.y;
  return d;
}

float capsuleD(vec2 p) {
  vec2 g; float rl;
  return sdCapsule(p, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
}

float ellipseF(vec2 q, vec2 r) { vec2 k = q / r; return dot(k, k); }

void main() {
  vec2 p = gl_FragCoord.xy;       // buffer px centre (y down)
  vec2 pb = p + BIAS;
  int flags = v_style.z;
  int type = flags & 15;
  int shade = (flags >> 4) & 3;
  bool wantOutline = (flags & 64) != 0;
  bool assist = (flags & 128) != 0;
  int flags1 = v_style.w;

  float d = 0.0;        // signed distance (<= 0 inside), exact enough for the 1 px bands
  vec2 g = vec2(0.0);   // outward unit gradient
  float R = v_param;    // dome half-width
  bool edge = false;    // pixel has a 4-neighbour outside the shape

  if (type == T_RECT) {
    vec2 lo = v_g0.xy, hi = v_g0.zw;
    if (p.x < lo.x || p.y < lo.y || p.x >= hi.x || p.y >= hi.y) discard;
    vec2 dq = max(lo - p, p - hi);
    vec2 sg = vec2(p.x * 2.0 < lo.x + hi.x ? -1.0 : 1.0, p.y * 2.0 < lo.y + hi.y ? -1.0 : 1.0);
    if (dq.x > dq.y) { d = dq.x; g = vec2(sg.x, 0.0); } else { d = dq.y; g = vec2(0.0, sg.y); }
    edge = p.x - 1.0 < lo.x || p.y - 1.0 < lo.y || p.x + 1.0 >= hi.x || p.y + 1.0 >= hi.y;
  } else if (type == T_RECT_ROT) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = pb - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 dq = abs(ql) - v_g0.zw;
    if (max(dq.x, dq.y) > SLACK) discard;
    if (dq.x > dq.y) { d = dq.x; g = ax * (ql.x < 0.0 ? -1.0 : 1.0); }
    else { d = dq.y; g = ay * (ql.y < 0.0 ? -1.0 : 1.0); }
    float m = max(abs(ax.x), abs(ax.y));
    edge = max(dq.x, dq.y) + m > SLACK;
  } else if (type == T_LINE) {
    if (!((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, (flags1 & 32) != 0))) discard;
    wantOutline = false;
  } else if (type == T_CAPSULE) {
    float rl;
    d = sdCapsule(pb, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
    R = rl;
    if (d > SLACK) {
      if (!(assist && ((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, false)))) discard;
      d = 0.0; g = vec2(0.0); edge = true;
    } else if (wantOutline) {
      edge = capsuleD(pb + vec2(1.0, 0.0)) > SLACK || capsuleD(pb - vec2(1.0, 0.0)) > SLACK
          || capsuleD(pb + vec2(0.0, 1.0)) > SLACK || capsuleD(pb - vec2(0.0, 1.0)) > SLACK;
    }
  } else if (type == T_CIRCLE) {
    vec2 q = p - v_g0.xy;
    float r = v_g0.z, r2 = r * r;
    float l2 = dot(q, q);
    if (l2 > r2) discard;
    float l = sqrt(l2);
    d = l - r;
    g = l > 1e-5 ? q / l : vec2(0.0);
    R = r;
    vec2 qa = abs(q) + 1.0;   // the farther of the two neighbours on each axis
    edge = qa.x * qa.x + q.y * q.y > r2 || q.x * q.x + qa.y * qa.y > r2;
  } else if (type == T_ELLIPSE) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = p - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 r = v_g0.zw;
    float f = ellipseF(ql, r);
    if (f > 1.0) discard;
    float k1 = sqrt(f);
    vec2 gq = ql / (r * r);
    float k2 = length(gq);
    d = k2 > 1e-6 ? k1 * (k1 - 1.0) / k2 : -min(r.x, r.y);
    vec2 gl = k2 > 1e-6 ? gq / k2 : vec2(0.0);
    g = ax * gl.x + ay * gl.y;
    R = min(r.x, r.y);
    if (shade == 1) { d = (k1 - 1.0) * R; }   // dome from the implicit function: smooth on any aspect
    // neighbours along world x / y expressed in the ellipse frame
    vec2 ex = vec2(ax.x, ay.x), ey = vec2(ax.y, ay.y);
    edge = ellipseF(ql + ex, r) > 1.0 || ellipseF(ql - ex, r) > 1.0
        || ellipseF(ql + ey, r) > 1.0 || ellipseF(ql - ey, r) > 1.0;
  } else {
    // convex polygon: 3 or 4 half-planes; flags1 bits 0..3 mark edges that are real silhouette
    // edges (fan-internal edges do not outline or bevel)
    vec2 V[4] = vec2[4](v_g0.xy, v_g0.zw, v_g1.xy, v_g1.zw);
    int n = type == T_TRI ? 3 : 4;
    float dmax = -1e9, dext = -1e9, band = -1e9;
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      vec2 va = V[i];
      vec2 vb = V[i + 1 == n ? 0 : i + 1];
      vec2 e = vb - va;
      float l = length(e);
      if (l < 1e-6) continue;
      vec2 nn = vec2(e.y, -e.x) / l;
      float di = dot(pb - va, nn);
      dmax = max(dmax, di);
      if (((flags1 >> i) & 1) != 0) {
        if (di > dext) { dext = di; g = nn; }
        band = max(band, di + max(abs(nn.x), abs(nn.y)));
      }
    }
    if (dmax > SLACK) discard;
    d = min(dext, 0.0);
    edge = band > SLACK;
  }

  vec3 col = v_color.rgb;
  float emis = float(v_style.y);
  if (wantOutline && edge) { col = v_outline; emis = 0.0; }

  vec2 nrm = vec2(0.0);
  if (shade == 1) nrm = g * clamp(1.0 + d / max(R, 0.5), 0.0, 1.0);
  else if (shade == 2) nrm = g * clamp(1.0 + d / min(max(R, 0.5), BEVEL_W), 0.0, 1.0);

  float z = float(v_style.x) / 255.0;
  o_albedo = vec4(col, v_color.a);
  o_aux = vec4(z, emis / 255.0, (nrm * 127.0 + 128.0) / 255.0);
  o_mat = vec4(v_mat, 0.0, 0.0, 0.0);
  gl_FragDepth = z;
}
`,W=j(F.ACTOR),G=8388608,re=32<<24,K=.75,ie=(e,t)=>e>>16&255|e&65280|(e&255)<<16|t<<24,ae=e=>e===!0?255:e<0?0:e>255?255:e|0,q=e=>{let t=e.z;return t===void 0?-1:j(t)},oe=e=>{let t=e.emis;return t===void 0?-1:ae(t)},se=/* @__PURE__ */ new Float64Array(2),ce=e=>1+Math.round((e<0?0:e>255?255:e)*14/255);var le=class{constructor(e=4096){this._cap=e,this._defZB=W,this._buf=new ArrayBuffer(e*48),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=/* @__PURE__ */ new Float32Array(256),this._sx=/* @__PURE__ */ new Float32Array(128),this._sy=/* @__PURE__ */ new Float32Array(128),this._sw=/* @__PURE__ */ new Float64Array(128),this._lb=/* @__PURE__ */ new Float64Array(384),this.hasEmissive=!1,this._uploaded=0,this._s=/* @__PURE__ */ new Int32Array(12),this._s[4]=-1,this._s[8]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=j(e)}resetStyle(){return this._s[0]=this._defZB,this._s[7]=0,this._s[2]=0,this._s[3]=0,this._s[4]=-1,this._s[8]=-1,this._s[9]=0,this._restyle(),this}style(e){let t=e._m;if(t!==void 0){let n=e;return t&1&&(this._s[0]=n._zb),t&2&&(this._s[7]=n._occ),t&4&&(this._s[2]=n._emis),t&8&&(this._s[3]=n._shade),t&16&&(this._s[4]=n._outline),t&32&&(this._s[8]=n._egi),t&64&&(this._s[9]=n._mat),this._restyle(),this}let n=e,r=this._s,i=n.occ,a=n.shade,o=n.outline,s=n.emisGI;if(`z`in n){let e=q(n);e>=0&&(r[0]=e)}if(i!==void 0&&(r[7]=ae(i)),`emis`in n){let e=oe(n);e>=0&&(r[2]=e)}if(a!==void 0&&(r[3]=a===`round`?1:a===`bevel`?2:0),o!==void 0&&(r[4]=o===null||o===!1||o<0?-1:o),s!==void 0)r[8]=s===null||s===!1||s<0?-1:s>255?255:s|0;else{let e=n.noGI;e!==void 0&&(r[8]=e?0:-1)}let c=n.mat;return c!==void 0&&(r[9]=C(c)),this._restyle(),this}styleZ(e,t){return this.style(e),this._s[0]=t|0,this._restyle(),this}_restyle(){this._s[1]=this._s[8]>=0?ce(this._s[8]):this._s[7],this._s[5]=(this._s[0]|this._s[2]<<8|this._s[3]<<20|(this._s[4]>=0?4194304:0))>>>0,this._s[10]=this._s[9]<<24,this._s[6]=this._s[4]>=0?ie(this._s[4],this._s[9]>0?this._s[9]:255):this._s[10]}_next(){return this.count===this._cap&&this._grow(),(this._s[8]<0?this._s[2]!==0:this._s[8]>0)&&(this.hasEmissive=!0),this.count++*12}_grow(){let e=this._cap*2,t=new ArrayBuffer(e*48);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e}hash(){let e=this._u,t=this.count*12,n=0x811c9dc5^this.count,r=0;for(let i=0;i<t;i++){let t=e[i];n=Math.imul(n^t,16777619),r=r+Math.imul(t^i,0x9e3779b1)|0}return(n^r>>>7^Math.imul(r,0x85ebca6b))&0x3fffffff}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,t,n,r,i,a=0){if(n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r),n===0||r===0)return this;let o=this._next(),s=this._f,c=this._u;return a===0?(s[o]=e,s[o+1]=t,s[o+2]=e+n,s[o+3]=t+r,s[o+4]=0,s[o+5]=0,s[o+6]=0,s[o+7]=0,c[o+9]=this._s[5]>>>0):(s[o]=e+n*.5,s[o+1]=t+r*.5,s[o+2]=n*.5,s[o+3]=r*.5,s[o+4]=Math.cos(a),s[o+5]=Math.sin(a),s[o+6]=0,s[o+7]=0,c[o+9]=(this._s[5]|65536)>>>0),c[o+8]=ie(i,this._s[1]),c[o+10]=this._s[6],s[o+11]=(n<r?n:r)*.5,this}pixel(e,t,n){let r=this._next(),i=this._f,a=this._u;return e=Math.floor(e),t=Math.floor(t),i[r]=e,i[r+1]=t,i[r+2]=e+1,i[r+3]=t+1,i[r+4]=0,i[r+5]=0,i[r+6]=0,i[r+7]=0,a[r+8]=ie(n,this._s[1]),a[r+9]=(this._s[5]&-4194305)>>>0,a[r+10]=this._s[10],i[r+11]=.5,this}line(e,t,n,r,i,a){if(!(i>=0&&i<=4096))throw RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${i} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return i>=1.5?this.capsule(e,t,n,r,i*.5,i*.5,a):(this._thin(e,t,n,r,ie(a,this._s[1]),this._s[5]),this)}_thin(e,t,n,r,i,a){let o=n-e,s=r-t,c=0;if(Math.abs(o)>=Math.abs(s)?o<0:s<0){let i=e;e=n,n=i,i=t,t=r,r=i,c=re}let l=this._next(),u=this._f,d=this._u;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=r,u[l+4]=0,u[l+5]=0,u[l+6]=0,u[l+7]=0,d[l+8]=i,d[l+9]=(a&-0xc00001|2<<16|c)>>>0,d[l+10]=this._s[10],u[l+11]=.5}capsule(e,t,n,r,i,a,o){return this._capsule(e,t,n,r,i,a,ie(o,this._s[1]),this._s[5],this._s[6],0,!0),this}_capsule(e,t,n,r,i,a,o,s,c,l,u){i<0&&(i=0),a<0&&(a=0);let d=i>a?i:a;if(d<K){u&&this._thin(e,t,n,r,o,(s|l)>>>0);return}let f=n-e,p=r-t,m=i-a;if(f*f+p*p<=m*m+1e-6){i>=a?this._circle(e,t,i,o,s,c):this._circle(n,r,a,o,s,c);return}let h=this._next(),g=this._f,_=this._u;g[h]=e,g[h+1]=t,g[h+2]=n,g[h+3]=r,g[h+4]=i,g[h+5]=a,g[h+6]=0,g[h+7]=0,_[h+8]=o,_[h+9]=(s|3<<16|l|(u&&(i<K||a<K)?G:0))>>>0,_[h+10]=c,g[h+11]=d}circle(e,t,n,r){return n<K?this.pixel(e,t,r):(this._circle(e,t,n,ie(r,this._s[1]),this._s[5],this._s[6]),this)}_circle(e,t,n,r,i,a){let o=this._next(),s=this._f,c=this._u;s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=0,s[o+4]=0,s[o+5]=0,s[o+6]=0,s[o+7]=0,c[o+8]=r,c[o+9]=(i|4<<16)>>>0,c[o+10]=a,s[o+11]=n}ellipse(e,t,n,r,i,a){n<.5&&(n=.5),r<.5&&(r=.5);let o=this._next(),s=this._f,c=this._u;return s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=r,s[o+4]=i?Math.cos(i):1,s[o+5]=i?Math.sin(i):0,s[o+6]=0,s[o+7]=0,c[o+8]=ie(a,this._s[1]),c[o+9]=(this._s[5]|5<<16)>>>0,c[o+10]=this._s[6],s[o+11]=n<r?n:r,this}tri(e,t,n,r,i,a,o){let s=(n-e)*(a-t)-(i-e)*(r-t);if(s===0)return this;let c=n-e,l=r-t,u=i-n,d=a-r,f=e-i,p=t-a,m=Math.sqrt(c*c+l*l)+Math.sqrt(u*u+d*d)+Math.sqrt(f*f+p*p),h=ie(o,this._s[1]);return se[1]=Math.abs(s)/m,s>0?this._poly3(e,t,n,r,i,a,h,7):this._poly3(e,t,i,a,n,r,h,7),this}quad(e,t,n,r,i,a,o,s,c){let l=e*r-n*t+(n*a-i*r)+(i*s-o*a)+(o*t-e*s);if(l===0)return this;let u=n-e,d=r-t,f=i-n,p=a-r,m=o-i,h=s-a,g=e-o,_=t-s,v=Math.sqrt(u*u+d*d)+Math.sqrt(f*f+p*p)+Math.sqrt(m*m+h*h)+Math.sqrt(g*g+_*_),y=ie(c,this._s[1]);return se[1]=Math.abs(l)/v,l>0?this._poly4(e,t,n,r,i,a,o,s,y,15):this._poly4(e,t,o,s,i,a,n,r,y,15),this}_poly3(e,t,n,r,i,a,o,s){let c=this._next(),l=this._f,u=this._u;l[c]=e,l[c+1]=t,l[c+2]=n,l[c+3]=r,l[c+4]=i,l[c+5]=a,l[c+6]=i,l[c+7]=a,u[c+8]=o,u[c+9]=(this._s[5]|7<<16|s<<24)>>>0,u[c+10]=this._s[6],l[c+11]=se[1]}_poly4(e,t,n,r,i,a,o,s,c,l){let u=this._next(),d=this._f,f=this._u;d[u]=e,d[u+1]=t,d[u+2]=n,d[u+3]=r,d[u+4]=i,d[u+5]=a,d[u+6]=o,d[u+7]=s,f[u+8]=c,f[u+9]=(this._s[5]|6<<16|l<<24)>>>0,f[u+10]=this._s[6],d[u+11]=se[1]}_load(e){let t=e.length;if(t===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<t&&(this._scratch=new Float32Array(t*2)),this._scratch.set(e),t>>1;let n=e[0];if(typeof n==`number`)return this._scratch.length<t&&(this._scratch=new Float32Array(t*2)),this._scratch.set(e),t>>1;let r=t;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let i=this._scratch;if(n.length!==void 0)for(let t=0;t<r;t++){let n=e[t];i[t*2]=n[0],i[t*2+1]=n[1]}else for(let t=0;t<r;t++){let n=e[t];i[t*2]=n.x,i[t*2+1]=n.y}return r}poly(e,t){let n=this._load(e);if(n<3)return this;let r=this._scratch,i=0,a=0;for(let e=0,t=n-1;e<n;t=e++){i+=r[t*2]*r[e*2+1]-r[e*2]*r[t*2+1];let n=r[e*2]-r[t*2],o=r[e*2+1]-r[t*2+1];a+=Math.sqrt(n*n+o*o)}if(i===0)return this;let o=ie(t,this._s[1]),s=Math.abs(i)/a;if(i<0)for(let e=0,t=n-1;e<t;e++,t--){let n=r[e*2];r[e*2]=r[t*2],r[t*2]=n,n=r[e*2+1],r[e*2+1]=r[t*2+1],r[t*2+1]=n}let c=this._s[5],l=this._s[6],u=1;for(;u+2<n;){let e=6|u===1|(u+2===n-1?8:0),t=u*2,i=this._next(),a=this._f,d=this._u;a[i]=r[0],a[i+1]=r[1],a[i+2]=r[t],a[i+3]=r[t+1],a[i+4]=r[t+2],a[i+5]=r[t+3],a[i+6]=r[t+4],a[i+7]=r[t+5],d[i+8]=o,d[i+9]=(c|6<<16|e<<24)>>>0,d[i+10]=l,a[i+11]=s,u+=2}if(u+1<n){let e=u*2,t=this._next(),n=this._f,i=this._u;n[t]=r[0],n[t+1]=r[1],n[t+2]=r[e],n[t+3]=r[e+1],n[t+4]=r[e+2],n[t+5]=r[e+3],n[t+6]=r[e+2],n[t+7]=r[e+3],i[t+8]=o,i[t+9]=(c|7<<16|(6|u===1)<<24)>>>0,i[t+10]=l,n[t+11]=s}return this}strip(e,t,n){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let i=this._scratch,a=this._sx,o=this._sy;for(let e=0;e<r;e++)a[e]=i[e*2],o[e]=i[e*2+1];if(typeof t==`number`)return this.polyline(a,o,r,t,n);let s=typeof t==`function`?r:t.length;this._sw.length<(s>r?s:r)&&(this._sw=new Float64Array((s>r?s:r)*2));let c=this._sw;if(typeof t==`function`){let e=1/(r-1);c[0]=t(0);for(let n=1;n<r;n++)c[n]=t(n*e)}else c.set(t);return this.polyline(a,o,r,c,n)}polyline(e,t,n,r,i,a=0){if(n<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(t)){let n=e.length>t.length?e.length:t.length;this._sx.length<n&&(this._sx=new Float32Array(n*2),this._sy=new Float32Array(n*2)),this._sx.set(e),this._sy.set(t),e=this._sx,t=this._sy}if(typeof r!=`number`&&!ArrayBuffer.isView(r)){let e=r.length;this._sw.length<e&&(this._sw=new Float64Array(e*2)),this._sw.set(r),r=this._sw}let o=ie(i,this._s[1]),s=(this._s[5]&-4194305)>>>0,c=n>2?268435456:0,l=typeof r==`number`?null:r;return se[0]=typeof r==`number`?r:0,this._s[4]>=0?(this._chainXY(e,t,n,a,l,ie(this._s[4],this._s[1]),(s&-65281)>>>0,c,0,!0),this._chainXY(e,t,n,a,l,o,s,c,1,!1)):this._chainXY(e,t,n,a,l,o,s,c,0,!0),this}_chainXY(e,t,n,r,i,a,o,s,c,l){let u=((o|s)&-0xc00001)>>>0,d=se[0]*.5-c,f=Math.max(0,i===null?d:i[r]*.5-c);for(let p=0;p+1<n;p++){let n=r+p,m=Math.max(0,i===null?d:i[n+1]*.5-c),h=e[n],g=t[n],_=e[n+1],v=t[n+1],y=f>m?f:m,b=_-h,x=v-g,S=f-m;if(y<K){if(l){let e=0;if(Math.abs(b)>=Math.abs(x)?b<0:x<0){let t=h;h=_,_=t,t=g,g=v,v=t,e=re}let t=this._next(),n=this._f,r=this._u;n[t]=h,n[t+1]=g,n[t+2]=_,n[t+3]=v,n[t+4]=0,n[t+5]=0,n[t+6]=0,n[t+7]=0,r[t+8]=a,r[t+9]=(u|2<<16|e)>>>0,r[t+10]=this._s[10],n[t+11]=.5}}else if(b*b+x*x<=S*S+1e-6){let e=this._next(),t=this._f,n=this._u;t[e]=f>=m?h:_,t[e+1]=f>=m?g:v,t[e+2]=y,t[e+3]=0,t[e+4]=0,t[e+5]=0,t[e+6]=0,t[e+7]=0,n[e+8]=a,n[e+9]=(o|4<<16)>>>0,n[e+10]=this._s[10],t[e+11]=y}else{let e=this._next(),t=this._f,n=this._u;t[e]=h,t[e+1]=g,t[e+2]=_,t[e+3]=v,t[e+4]=f,t[e+5]=m,t[e+6]=0,t[e+7]=0,n[e+8]=a,n[e+9]=(o|3<<16|s|(l&&(f<K||m<K)?G:0))>>>0,n[e+10]=this._s[10],t[e+11]=y}f=m}}lines(e,t,n=-1,r=0){if(!ArrayBuffer.isView(e)){let t=e.length;this._lb.length<t&&(this._lb=new Float64Array(t*2)),this._lb.set(e),e=this._lb}let i=this._s[1],a=this._s[5],o=this._s[6],s=(a&-0xc00001)>>>0,c=n>=0,l=c?ie(n|0,i):0;for(let n=0;n<t;n++){let t=(r+n)*6,u=e[t],d=e[t+1],f=e[t+2],p=e[t+3],m=e[t+4]*.5,h=c?l:ie(e[t+5]|0,i),g=f-u,_=p-d;if(m<K){let e=0;if(Math.abs(g)>=Math.abs(_)?g<0:_<0){let t=u;u=f,f=t,t=d,d=p,p=t,e=re}let t=this._next(),n=this._f,r=this._u;n[t]=u,n[t+1]=d,n[t+2]=f,n[t+3]=p,n[t+4]=0,n[t+5]=0,n[t+6]=0,n[t+7]=0,r[t+8]=h,r[t+9]=(s|2<<16|e)>>>0,r[t+10]=this._s[10],n[t+11]=.5}else if(g*g+_*_<=1e-6){let e=this._next(),t=this._f,n=this._u;t[e]=u,t[e+1]=d,t[e+2]=m,t[e+3]=0,t[e+4]=0,t[e+5]=0,t[e+6]=0,t[e+7]=0,n[e+8]=h,n[e+9]=(a|4<<16)>>>0,n[e+10]=o,t[e+11]=m}else{let e=this._next(),t=this._f,n=this._u;t[e]=u,t[e+1]=d,t[e+2]=f,t[e+3]=p,t[e+4]=m,t[e+5]=m,t[e+6]=0,t[e+7]=0,n[e+8]=h,n[e+9]=(a|3<<16)>>>0,n[e+10]=o,t[e+11]=m}}return this}init(e){this._gl=e,this._prog=c(e,ne,U,`batch`),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let t=(t,n,r,i,a,o=!1)=>{e.enableVertexAttribArray(t),o?e.vertexAttribIPointer(t,n,r,48,a):e.vertexAttribPointer(t,n,r,i,48,a),e.vertexAttribDivisor(t,1)};t(0,4,e.FLOAT,!1,0),t(1,4,e.FLOAT,!1,16),t(2,4,e.UNSIGNED_BYTE,!0,32),t(3,4,e.UNSIGNED_BYTE,!1,36,!0),t(4,4,e.UNSIGNED_BYTE,!0,40),t(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,t,n,r){let i=this._gl,a=this.count;return this.lastCount=a,!i||!this._prog||a===0?0:(i.bindVertexArray(this._vao),i.bindBuffer(i.ARRAY_BUFFER,this._vbo),i.bufferData(i.ARRAY_BUFFER,this._cap*48,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._u,0,a*12),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,t),i.uniform2f(this._prog.loc.u_bufSize,n,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,a),i.bindVertexArray(null),this._uploaded=a,a)}redraw(e,t,n,r){let i=this._gl,a=this._uploaded<this.count?this._uploaded:this.count;return!i||!this._prog||a===0?0:(i.bindVertexArray(this._vao),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,t),i.uniform2f(this._prog.loc.u_bufSize,n,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,a),i.bindVertexArray(null),a)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}};const ue=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},de=/* @__PURE__ */ new Map,fe=/* @__PURE__ */ new Map,pe=/* @__PURE__ */ new WeakMap;function me(e,t){de.set(e,t),fe.delete(e),ye.delete(e)}const he=/* @__PURE__ */ new Float64Array(3);function ge(e,t,n){let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);he[0]=.2104542553*r+.793617785*i-.0040720468*a,he[1]=1.9779984951*r-2.428592205*i+.4505937099*a,he[2]=.0259040371*r+.7827717662*i-.808675766*a}function _e(e,t={}){let n=typeof performance<`u`?()=>performance.now():()=>0,r=t.size??64,i=t.maxDitherDist??.25,a=t.deadZone??.08,o=t.chromaWeight??4,s=Math.min(256,e.length);if(s<1)throw Error(`[palette] empty palette`);let c=n(),l=/* @__PURE__ */ new Uint8Array(1024),u=new Float64Array(s*3);for(let t=0;t<s;t++){let n=e[t],r=n>>16&255,i=n>>8&255,a=n&255;l[t*4]=r,l[t*4+1]=i,l[t*4+2]=a,l[t*4+3]=255,ge(ue(r),ue(i),ue(a)),u[t*3]=he[0],u[t*3+1]=he[1],u[t*3+2]=he[2]}let d=Array.from({length:s},(e,t)=>t).sort((e,t)=>u[e*3]-u[t*3]),f=new Float64Array(s),p=new Float64Array(s),m=new Float64Array(s),h=new Int32Array(s);for(let e=0;e<s;e++){let t=d[e];f[e]=u[t*3],p[e]=u[t*3+1],m[e]=u[t*3+2],h[e]=t}let g=new Int32Array(s+1),_=[],v=[];for(let e=0;e<s;e++){g[e]=_.length;for(let t=0;t<s;t++){if(t===e)continue;let n=u[e*3]-u[t*3],r=(u[e*3+1]-u[t*3+1])*o,a=(u[e*3+2]-u[t*3+2])*o,s=n*n+r*r+a*a;if(s>1e-10&&s<=i*i){let n=u[t*3]-u[e*3],r=u[t*3+1]-u[e*3+1],i=u[t*3+2]-u[e*3+2];_.push(t),v.push(n,r,i,n*n+r*r+i*i)}}}g[s]=_.length;let y=Int32Array.from(_),b=Float64Array.from(v),x=new Float64Array(r);for(let e=0;e<r;e++){let t=(e+.5)/r;x[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}let S=new Uint8Array(r*r*r*4),C={size:r,data:S,palette:l,count:s,buildMs:0},w=0,T=!1,E=n()-c;function D(e){let t=e*r*r*4,n=x[e];for(let e=0;e<r;e++){let i=x[e],o=-1;for(let e=0;e<r;e++,t+=4){let r=x[e],c=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*n),l=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*n),d=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*n),_=.2104542553*c+.793617785*l-.0040720468*d,v=1.9779984951*c-2.428592205*l+.4505937099*d,C=.0259040371*c+.7827717662*l-.808675766*d,w=0,T=s;for(;w<T;){let e=w+T>>1;f[e]<_?w=e+1:T=e}let E=w,D=w-1,O=0,k=1/0;if(o>=0){let e=u[o*3]-_,t=v-u[o*3+1],n=C-u[o*3+2];k=(e*e+t*t+n*n)*(1+1e-12)+1e-300}for(;;){let e=!1;if(E<s){let t=f[E]-_;if(t*t<k){let n=v-p[E],r=C-m[E],i=t*t+n*n+r*r;i<k&&(k=i,O=h[E]),E++,e=!0}else E=s}if(D>=0){let t=f[D]-_;if(t*t<k){let n=v-p[D],r=C-m[D],i=t*t+n*n+r*r;i<k&&(k=i,O=h[D]),D--,e=!0}else D=-1}if(!e)break}o=O;let A=O,j=0,M=k,N=u[O*3],P=u[O*3+1],F=u[O*3+2],I=_-N,L=v-P,R=C-F;for(let e=g[O],t=g[O+1];e<t;e++){let t=e*4,n=b[t],r=b[t+1],i=b[t+2],a=I*n+L*r+R*i;if(a<=0)continue;let o=a/b[t+3];o>.5&&(o=.5);let s=N+n*o-_,c=P+r*o-v,l=F+i*o-C,u=s*s+c*c+l*l;u<M-1e-9&&(M=u,A=y[e],j=o)}j<a&&(j=0),S[t]=O,S[t+1]=A,S[t+2]=Math.round(j*510),S[t+3]=255}}}function O(){let e=e=>Math.min(r-1,e*r/255|0);for(let t=0;t<s;t++){let n=e(l[t*4]),i=e(l[t*4+1]),a=e(l[t*4+2]);for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n+s,l=i+o,u=a+e;if(c<0||l<0||u<0||c>=r||l>=r||u>=r)continue;let d=(c+r*(l+r*u))*4;S[d]===t&&(S[d+2]=0)}let o=(n+r*(i+r*a))*4;S[o]=t,S[o+1]=t,S[o+2]=0}}return{lut:C,get done(){return T},get progress(){return T?1:w/(r+1)},step(e=1/0){if(T)return!0;let t=n();do D(w++);while(w<r&&n()-t<e);return w>=r&&(O(),T=!0),E+=n()-t,C.buildMs=E,T}}}function ve(e,t={}){let n=_e(e,t);return n.step(1/0),n.lut}const ye=/* @__PURE__ */ new Map,be=()=>new Promise(e=>{if(typeof MessageChannel<`u`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e(void 0)},t.port2.postMessage(0)}else setTimeout(e,0)});function xe(e,t={}){let n=typeof e==`string`?fe.get(e):pe.get(e);if(n)return Promise.resolve(n);let r=ye.get(e);if(r)return r.promise;let i=typeof e==`string`?de.get(e):e;if(!i)return Promise.resolve(null);let a=_e(i),o=t.sliceMs??4,s=(async()=>{for(;!a.done;){if(await be(),ye.get(e)!==c)return typeof e==`string`?Ce(e):a.lut;a.step(o)}return Se(e,a.lut),a.lut})(),c={builder:a,promise:s};return ye.set(e,c),s}function Se(e,t){ye.delete(e),typeof e==`string`?fe.set(e,t):pe.set(e,t)}function Ce(e){let t=ye.get(e);if(t)return t.builder.step(1/0),Se(e,t.builder.lut),t.builder.lut;if(typeof e==`string`){let t=fe.get(e);if(!t){let n=de.get(e);if(!n)return null;t=ve(n),fe.set(e,t)}return t}let n=pe.get(e);return n||(n=ve(e),pe.set(e,n)),n}function we(e){return ge(ue(e>>16&255),ue(e>>8&255),ue(e&255)),[he[0],he[1],he[2]]}function Te(e,t,n){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3,o=e=>{let t=e<=.0031308?e*12.92:1.055*Math.max(0,e)**(1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(t*255)))};return o(4.0767416621*r-3.3077115913*i+.2309699292*a)<<16|o(-1.2684380046*r+2.6097574011*i-.3413193965*a)<<8|o(-.0041960863*r-.7034186147*i+1.707614701*a)}function Ee(e,t,n={}){if(!e||!e.length)throw Error(`rampFrom: at least one anchor`);let r=Math.max(1,t|0),i=e.map(we);if(i.length===1){let[e,t,a]=i[0],o=n.spread??.3,s=Math.max(.04,e-o),c=Math.min(.98,e+o),l=[];for(let n=0;n<r;n++){let i=r===1?.5:n/(r-1),u=s+(c-s)*i,d=1-Math.min(1,Math.abs(u-e)/Math.max(.001,o))*.6;l.push(Te(u,t*d,a*d))}return l}let a=[],o=i.length-1;for(let e=0;e<r;e++){let t=r===1?0:e/(r-1)*o,n=Math.min(o-1,Math.floor(t)),s=t-n,c=i[n],l=i[n+1];a.push(Te(c[0]+(l[0]-c[0])*s,c[1]+(l[1]-c[1])*s,c[2]+(l[2]-c[2])*s))}return a}function De(e=16,t=.15,n=.96){let r=[];for(let i=0;i<e;i++)r.push(Te(t+(n-t)*(e===1?0:i/(e-1)),0,0));return r}function Oe(e){let t=ke(e);if(t.count>256)throw Error(t.message);return t.colors}function ke(e,t={}){let n=[],r=/* @__PURE__ */ new Set,i=[],a=e=>(e&=0xffffff,r.has(e)?0:(r.add(e),n.push(e),1)),o=e&&e.names||[];(e&&e.ramps||[]).forEach((e,t)=>{let n=Array.isArray(e)?e:Ee(e.anchors,e.steps,{spread:e.spread}),r=0;for(let e of n)r+=a(e);i.push({name:o[t]??`ramp ${t}`,size:n.length,adds:r})});let s=0;for(let t of e&&e.colors||[])s+=a(t);if(s&&i.push({name:`colors`,size:(e&&e.colors||[]).length,adds:s}),e&&e.grey){s=0;for(let t of De(e.grey))s+=a(t);i.push({name:`grey`,size:e.grey,adds:s})}let c=t.twin??.012,l=n.map(we),u=0;for(let e=0;e<l.length;e++)for(let t=0;t<e;t++)if(Math.hypot(l[e][0]-l[t][0],l[e][1]-l[t][1],l[e][2]-l[t][2])<c){u++;break}let d=n.length,f=t.near??224,p=d<=256,m=[...i].sort((e,t)=>t.adds-e.adds).slice(0,5).map(e=>`${e.name} +${e.adds}`).join(`, `),h=`palette: ${d} colours of 256 (${256-d} left)`;return d>f&&(h=(p?`palette: ${d} colours (near the cap: at most 256, ${256-d} left).`:`buildPalette: ${d} colours (at most 256: ${d-256} over).`)+` Biggest additions: ${m}. ${u} colours are near-twins of another (Oklab < ${c}). What to cut: fewer steps in mix / lit ramps (4–5 instead of 6–9); slice each ramp to the steps a plane really paints (body ± 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:d,left:256-d,colors:n,ramps:i,twins:u,ok:p,message:h}}const Ae=[`low`,`med`,`high`];function je(e){let t={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:``,from:0,everFast:!1},n=/* @__PURE__ */ new Float64Array(12);n[2]=1/0,n[5]=18.5,n[3]=18.5,n[6]=2e4,n[8]=2e3;function r(){t.n=0,t.slow=0,t.fast=0,n[1]=0,n[7]=0}function i(e,r){e>t.hold&&(t.hold=e);let i=r+750*e/45;i>n[9]&&(n[9]=i)}function a(a,o,s){e.apply(Ae[a],o),t.hold=0,n[9]=0,i(45,s),r(),t.slowWins=0,t.everFast=!1,t.changes++,t.last=o}function o(r,i,o=!1){let s=Ae.indexOf(e.tier());s<=t.floor||(t.probing&&(t.probing=!1,t.backoff=Math.min(16,t.backoff*2)),a(o?t.floor:s-1,`slow`,r),t.verify=!0,t.from=s,n[11]=i)}function s(r,i){if(!t.verify||(t.verify=!1,i<=.85*n[11]))return!0;let o=Ae.indexOf(e.tier());return i>250&&(i=250),i<n[2]&&(n[2]=i),n[3]=Math.max(n[5],n[2]*1.3),o<t.ceil&&a(Math.min(t.ceil,Math.max(o+1,t.from)),`same`,r),!1}return{get on(){return t.on},set(e,a=0){if(!e){t.on=!1,t.probing=!1;return}let o=typeof e==`object`?e:{},s=Ae.indexOf(o.floor??`low`),c=Ae.indexOf(o.ceil??`high`);t.floor=s<0?0:s,t.ceil=Math.max(t.floor,c<0?2:c),n[5]=typeof o.slowMs==`number`&&o.slowMs>0?o.slowMs:18.5,n[6]=typeof o.upAfterMs==`number`&&o.upAfterMs>=0?o.upAfterMs:2e4,n[8]=typeof o.windowMs==`number`&&o.windowMs>0?o.windowMs:2e3,t.win=Math.max(3,(typeof o.windowFrames==`number`?o.windowFrames:120)|0),t.downWins=Math.max(1,(typeof o.downWindows==`number`?o.downWindows:2)|0),t.on||(r(),t.slowWins=0,t.backoff=1,t.probing=!1,t.skip=!0,t.verify=!1,t.everFast=!1,n[4]=0,n[2]=1/0,n[3]=n[5],n[10]=0,t.hold=0,n[9]=0,i(30,a)),t.on=!0},get floorIndex(){return t.floor},get ceilIndex(){return t.ceil},frame(i){if(!t.on)return;let a=i-n[0];if(n[0]=i,t.skip){t.skip=!1;return}if(!(a>0)||a>2e4)return;if(t.hold>0){if(i<n[9]){t.hold--;return}t.hold=0}if(t.n++,n[7]+=a,n[1]+=a>250?250:a,a>n[3]&&t.slow++,a<(n[2]<1/0?Math.max(66,n[2]*1.3):66)&&(t.fast++,t.everFast=!0),t.fast===0&&(t.n>=3&&n[7]>=1e3||t.n>=2&&n[7]>=3e3||!t.everFast&&a>=2e3)){let e=n[7]/t.n;n[10]=e,n[4]=0,r(),t.slowWins=0,s(i,e)&&o(i,e,!0);return}if(t.n<3||t.n<t.win&&n[7]<n[8])return;let c=n[1]/t.n,l=t.slow>t.n*.1,u=n[7],d=u/t.n;n[10]=d,Ae.indexOf(e.tier())<=t.floor&&c<n[2]&&(n[2]=c),n[3]=n[2]<1/0?Math.max(n[5],n[2]*1.3):n[5],r(),s(i,d)&&(l?(n[4]=0,++t.slowWins<t.downWins||(t.slowWins=0,o(i,d))):(t.slowWins=0,n[4]+=u,t.probing&&n[4]>8e3&&(t.probing=!1,t.backoff=1)))},newScene(o){if(r(),t.slowWins=0,t.verify=!1,t.hold=0,n[9]=0,i(45,o),!t.on)return;let s=Ae.indexOf(e.tier());s<t.ceil&&n[4]>=n[6]*t.backoff&&(n[4]=0,t.probing=!0,a(s+1,`probe`,o))},hold(e,n){t.on&&i(e,n)},hidden(){t.skip=!0},info(e){return{tier:e,floor:Ae[t.floor],ceil:Ae[t.ceil],slowWindows:t.slowWins,probing:t.probing,changes:t.changes,last:t.last,thresholdMs:n[3],goodMs:n[4],avgMs:n[10],windowFrames:t.n,held:t.hold}}}}const Me=`${I}
${R}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${te}
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  o_mat = vec4(0.0);
  vec2 lp = vec2(ivec2(gl_FragCoord.xy) + u_scroll), hc;
  vec2 v = homeView(lp, u_par, u_camRange, hc) + 0.5;     // home view px (pixel centre)
  float t = clamp(v.y / u_view.y, 0.0, 1.0);
  vec3 c = mix(u_top, u_bottom, t);
  // the glow where it is in the pixel's home view (a well on the far layer: a fixed place on that layer)
  vec2 gc = u_glow.xy - floor(hc * u_glowPar);
  float g = clamp(1.0 - length(v - gc) / max(u_glow.z, 1.0), 0.0, 1.0);
  c += u_glowColor * (g * g * (3.0 - 2.0 * g));
  o_albedo = vec4(linearToSrgb(clamp(c, 0.0, 1.0)), 0.0);
  o_aux = vec4(1.0, 0.0, 128.0 / 255.0, 128.0 / 255.0);
  gl_FragDepth = 1.0;
}
`,Ne=`${I}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_mat;    // RG8: material id, ao (bound only when u_hasMat = 1)
uniform int u_hasMat;
uniform ivec2 u_off;        // buffer px of the chunk's texel (0,0)
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  vec4 aux = texelFetch(u_aux, t, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  if (zb < 0.5) discard;
  o_albedo = texelFetch(u_albedo, t, 0);
  o_aux = aux;
  o_mat = u_hasMat != 0 ? vec4(texelFetch(u_mat, t, 0).rg, 0.0, 0.0) : vec4(0.0);
  gl_FragDepth = zb / 255.0;
}
`,Pe=new Float32Array([0,0,0,0]),Fe=new Float32Array([0,0,128/255,128/255]),Ie=new Float32Array([1]),Le=new Float32Array([0,0,0,0]),Re=e=>(e%4+4)%4;function ze(e,t,n){let r=n.width,i=n.height,a=n.depth||P,o=a.bgStart,l=Math.round(a.playMin*255),u={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE},d=m(e,{width:r,height:i,depth:!0,attachments:[{},{},u]}),f=p(e,{width:1,height:1,...u,data:/* @__PURE__ */ new Uint8Array(2)}),h=c(e,s,Me,`sky`),g=c(e,`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Ne,`layer`);e.useProgram(g.program),e.uniform1i(g.loc.u_albedo,0),e.uniform1i(g.loc.u_aux,1),e.uniform1i(g.loc.u_mat,2),e.uniform1i(g.loc.u_hasMat,0),e.uniform2f(g.loc.u_bufSize,r,i);let _=[],v=null,y=null,b=0,x=!1,S=/* @__PURE__ */ new Set,C={count:1,world:0,sky:-1,far:-1,farPar:/* @__PURE__ */ new Float32Array(2),camRange:/* @__PURE__ */ new Float32Array(2),scroll:/* @__PURE__ */ new Int32Array(16),par:/* @__PURE__ */ new Float32Array(16),z:(/* @__PURE__ */ new Float32Array(8)).fill(-10),frac:/* @__PURE__ */ new Float64Array(16),anchor:/* @__PURE__ */ new Int32Array(16),kind:/* @__PURE__ */ new Uint8Array(8),px:/* @__PURE__ */ new Float64Array(8),py:/* @__PURE__ */ new Float64Array(8),lx:/* @__PURE__ */ new Float64Array(8),ly:/* @__PURE__ */ new Float64Array(8)},w=!1,T=/* @__PURE__ */ new Float32Array(3),E=/* @__PURE__ */ new Float32Array(6),D={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function O(){for(let t of _)for(let n of t.chunks)n.tex&&e.deleteTexture(n.tex),n.aux&&e.deleteTexture(n.aux),n.mat&&e.deleteTexture(n.mat);_=[]}function k(e){let t=[{kind:0,z:a.Z.SURFACE,px:1,py:1,lx:0,ly:0}],n=!1,s=null;for(let r of e){let e=r.parallax?r.parallax[0]:1,i=r.parallax?r.parallax[1]:1;(e!==1||i!==1)&&(r.z>=a.skyZ&&(n=!0),r.z>o&&(!s||r.z>s.z)&&(s=r),t.push({kind:1,z:r.z,px:e,py:i,lx:r.x||0,ly:r.y||0}))}if(!n&&!s&&t.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),t.sort((e,t)=>e.z-t.z),t.length>8)for(w||(w=!0,console.warn(`[gbuffer] more than 6 parallax layers: the farthest share the world scroll class`));t.length>8;){let e=t.length-1;for(;e>=0&&t[e].kind!==1;)e--;t.splice(e,1)}C.count=t.length,C.sky=-1,C.far=-1,C.z.fill(-10);for(let e=0;e<t.length;e++){let n=t[e];C.kind[e]=n.kind,C.px[e]=n.px,C.py[e]=n.py,C.lx[e]=n.lx,C.ly[e]=n.ly,C.par[e*2]=n.px,C.par[e*2+1]=n.py,n.kind===0?C.world=e:n.kind===2&&(C.sky=e),n.kind===1&&(C.z[e]=n.z,s&&n.z===s.z&&(C.far=e))}C.far>=0&&!n&&(C.sky=C.far),C.farPar[0]=C.far>=0?C.px[C.far]:1,C.farPar[1]=C.far>=0?C.py[C.far]:1,C.camRange[0]=s&&C.farPar[0]>0?Math.max(0,Math.round((s.width-(r-2))/C.farPar[0])):0,C.camRange[1]=s&&C.farPar[1]>0?Math.max(0,Math.round((s.height-(i-2))/C.farPar[1])):0}function A(e,t,n,r,i,a){for(let o=r;o<a;o++){let r=o*t;for(let t=n;t<i;t++)if(e[r+t]&255)return 1}return 0}function j(e,t,n,r,i,a){for(let o=r;o<a;o++){let r=o*t;for(let t=n;t<i;t++){let n=e[r+t];if(n&65280){let e=n&255;if(e>=l&&e<=254)return!0}}}return!1}function M(e,t){return e.byteOffset&3?null:new Uint32Array(e.buffer,e.byteOffset,t)}function N(e,t,n,r){let i=[],a=/* @__PURE__ */ new Map;for(let o=0;o<n;o++){let n=/* @__PURE__ */ new Map,s=0;for(;s<t;){if(!(e[o*t+s]&1)){s++;continue}let c=s;for(;c<t&&e[o*t+c]&1&&c-s<r;)c++;let l=s*4096+c,u=a.get(l);if(u&&u[3]<r)u[3]++,n.set(l,u);else{let e=[s,o,c-s,1];i.push(e),n.set(l,e)}s=c}a=n}return i}function F(t,n,r){let i=t.src;if(!i)return;e.pixelStorei(e.UNPACK_ROW_LENGTH,t.w),e.pixelStorei(e.UNPACK_SKIP_PIXELS,n.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,n.cy);let a=r?r.get(n.cw*8192+n.ch):null;if(a&&a.length){let t=a.pop();n.tex=t[0],n.aux=t[1],e.bindTexture(e.TEXTURE_2D,n.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RGBA,e.UNSIGNED_BYTE,i.albedo),e.bindTexture(e.TEXTURE_2D,n.aux),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RGBA,e.UNSIGNED_BYTE,i.aux),D.reused++}else n.tex=p(e,{width:n.cw,height:n.ch,data:i.albedo}),n.aux=p(e,{width:n.cw,height:n.ch,data:i.aux}),D.created++;let o=i.mat;o&&o.length>=t.w*t.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),n.mat?(e.bindTexture(e.TEXTURE_2D,n.mat),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RG,e.UNSIGNED_BYTE,o)):n.mat=p(e,{width:n.cw,height:n.ch,...u,data:o}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),x=!0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),D.uploads++}function I(e){if(v&&!v.has(e.name)&&e.src){for(let t of e.chunks)if(!t.tex)return;e.src=null}}function L(n,r){let i=/* @__PURE__ */ new Map;for(let t of _)for(let n of t.chunks){if(n.mat&&=(e.deleteTexture(n.mat),null),!n.tex||!n.aux)continue;let t=n.cw*8192+n.ch,r=i.get(t);r||i.set(t,r=[]),r.push([n.tex,n.aux])}_=[],x=!1,v=r&&r.keep?new Set(r.keep):null;let a=Math.min(t.maxTextureSize,4096),o=Math.max(1,Math.floor(a/128));D.reused=0,D.created=0,D.uploads=0,D.bytes=0,D.fullBytes=0,D.chunks=0;for(let e of n||[]){let t=e&&e.width|0,n=e&&e.height|0;if(!(t>0&&n>0)||!e.albedo||!e.aux||e.albedo.length<t*n*4||e.aux.length<t*n*4){r&&r.restore&&e&&e.albedo==null&&e.aux==null||console.warn(`[gbuffer] skipping malformed layer "${e&&e.name}"`);continue}let s=Math.ceil(t/128),c=Math.ceil(n/128),l=new Uint8Array(s*c),u=M(e.aux,t*n),d=0;for(let e=0;e<c;e++)for(let r=0;r<s;r++){let i=u?A(u,t,r*128,e*128,Math.min(t,r*128+128),Math.min(n,e*128+128)):1;l[e*s+r]=i,i&1&&d++}let f=[];if(d>=.8*s*c){for(let e=0;e<n;e+=a)for(let r=0;r<t;r+=a)f.push({tex:null,aux:null,cx:r,cy:e,cw:Math.min(a,t-r),ch:Math.min(a,n-e)});for(let e=0;e<l.length;e++)l[e]|=4}else for(let[e,r,i,a]of N(l,s,c,o)){let o=e*128,c=r*128;f.push({tex:null,aux:null,cx:o,cy:c,cw:Math.min(t,o+i*128)-o,ch:Math.min(n,c+a*128)-c});for(let t=r;t<r+a;t++)for(let n=e;n<e+i;n++)l[t*s+n]|=4}let p={name:e.name,z:e.z,px:e.parallax?e.parallax[0]:1,py:e.parallax?e.parallax[1]:1,x:e.x||0,y:e.y||0,w:t,h:n,chunks:f,src:e,cols:s,rows:c,cells:l};for(let e of f)D.bytes+=e.cw*e.ch*8,F(p,e,i);D.fullBytes+=t*n*8,D.chunks+=f.length,_.push(p)}for(let t of i.values())for(let n of t)e.deleteTexture(n[0]),e.deleteTexture(n[1]);for(let e of _)I(e);D.layers=_.length,_.sort((e,t)=>t.z-e.z),k(n||[]),e.bindTexture(e.TEXTURE_2D,null)}function R(t,n,r,i,a){let o=null;for(let e=0;e<_.length;e++)if(_[e].name===t){o=_[e];break}if(!o)return!1;let s=o.src;if(!s)return S.has(t)||(S.add(t),console.warn(`[gbuffer] updateLayerRect("${t}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let c=Math.max(0,Math.floor(n)),l=Math.max(0,Math.floor(r)),d=Math.min(o.w,Math.ceil(n+i)),f=Math.min(o.h,Math.ceil(r+a));if(d<=c||f<=l)return!0;let m=M(s.aux,o.w*o.h);for(let e=Math.floor(l/128);e<=Math.floor((f-1)/128);e++)for(let t=Math.floor(c/128);t<=Math.floor((d-1)/128);t++){let n=e*o.cols+t,r=o.cells[n]&4,i=t*128,a=e*128,s=Math.min(o.w,i+128)-i,c=Math.min(o.h,a+128)-a,l=m?A(m,o.w,i,a,i+s,a+c):1;if(o.cells[n]=l|r,!r&&l&1){let e={tex:null,aux:null,cx:i,cy:a,cw:s,ch:c};F(o,e,null),o.chunks.push(e),o.cells[n]|=4,D.chunks++,D.bytes+=s*c*8}}e.pixelStorei(e.UNPACK_ROW_LENGTH,o.w);for(let t=0;t<o.chunks.length;t++){let n=o.chunks[t];if(!n.tex||!n.aux)continue;let r=Math.max(c,n.cx),i=Math.max(l,n.cy),a=Math.min(d,n.cx+n.cw),m=Math.min(f,n.cy+n.ch);if(a<=r||m<=i)continue;e.pixelStorei(e.UNPACK_SKIP_PIXELS,r),e.pixelStorei(e.UNPACK_SKIP_ROWS,i),e.bindTexture(e.TEXTURE_2D,n.tex),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RGBA,e.UNSIGNED_BYTE,s.albedo),e.bindTexture(e.TEXTURE_2D,n.aux),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RGBA,e.UNSIGNED_BYTE,s.aux);let h=s.mat;h&&h.length>=o.w*o.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),n.mat?(e.bindTexture(e.TEXTURE_2D,n.mat),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RG,e.UNSIGNED_BYTE,h)):(e.pixelStorei(e.UNPACK_SKIP_PIXELS,n.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,n.cy),n.mat=p(e,{width:n.cw,height:n.ch,...u,data:h}),x=!0),e.pixelStorei(e.UNPACK_ALIGNMENT,4))}return e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.bindTexture(e.TEXTURE_2D,null),D.rectUploads++,!0}function ee(e,t=0){for(let n=0;n<_.length;n++){let a=_[n],o=a.x-Math.floor(e[0]*a.px)+1,s=a.y-Math.floor(e[1]*a.py)+1,c=Math.max(0,Math.floor((-t-o)/128)),l=Math.min(a.cols-1,Math.floor((r+t-1-o)/128)),u=Math.max(0,Math.floor((-t-s)/128)),d=Math.min(a.rows-1,Math.floor((i+t-1-s)/128));for(let e=u;e<=d;e++)for(let t=c;t<=l;t++){let n=e*a.cols+t,r=a.cells[n];if(r&1){if(!(r&8)){let i=a.src,o=i?M(i.aux,a.w*a.h):null,s=!o||j(o,a.w,t*128,e*128,Math.min(a.w,t*128+128),Math.min(a.h,e*128+128));r=a.cells[n]=r|8|(s?2:0)}if(r&2)return!0}}}return!1}function z(e){let t=0x811c9dc5;for(let n=0;n<_.length;n++){let r=_[n];t=Math.imul(t^Math.floor(e[0]*r.px),16777619),t=Math.imul(t^Math.floor(e[1]*r.py),16777619)}return t&0x3fffffff}function B(e){let t=e[0],n=e[1];for(let e=0;e<C.count;e++){if(C.kind[e]===2){C.frac[e*2]=0,C.frac[e*2+1]=0,C.anchor[e*2]=0,C.anchor[e*2+1]=0,C.scroll[e*2]=-1,C.scroll[e*2+1]=-1;continue}let r=t*C.px[e],i=n*C.py[e],a=Math.floor(r),o=Math.floor(i);C.frac[e*2]=Math.round((r-a)*4096)/4096,C.frac[e*2+1]=Math.round((i-o)*4096)/4096,C.scroll[e*2]=a-C.lx[e]-1,C.scroll[e*2+1]=o-C.ly[e]-1,C.anchor[e*2]=Re(C.scroll[e*2]),C.anchor[e*2+1]=Re(C.scroll[e*2+1])}}function V(t,n,r,i,a){if(!_.length)return 0;let o=0;e.useProgram(g.program),e.uniform2f(g.loc.u_bufSize,r,i);for(let s=0;s<_.length;s++){let c=_[s],l=c.x-Math.floor(t*c.px)+1+a,u=c.y-Math.floor(n*c.py)+1+a;for(let t=0;t<c.chunks.length;t++){let n=c.chunks[t];if(!n.tex)continue;let a=l+n.cx,s=u+n.cy;a>=r||s>=i||a+n.cw<=0||s+n.ch<=0||(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n.tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n.aux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,n.mat||f),e.uniform1i(g.loc.u_hasMat,+!!n.mat),e.uniform4f(g.loc.u_rect,a,s,a+n.cw,s+n.ch),e.uniform2i(g.loc.u_off,a,s),e.drawArrays(e.TRIANGLE_STRIP,0,4),o++)}}return o}function te(t,n){let a=t.camF[0],o=t.camF[1],s=0;B(t.camF),d.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,Pe),e.clearBufferfv(e.COLOR,1,Fe),e.clearBufferfv(e.COLOR,2,Le),e.clearBufferfv(e.DEPTH,0,Ie),e.useProgram(h.program),e.uniform2f(h.loc.u_view,r-2,i-2),e.uniform3fv(h.loc.u_top,t.skyTop),e.uniform3fv(h.loc.u_bottom,t.skyBottom),e.uniform3fv(h.loc.u_glowColor,t.skyGlowColor),T[0]=t.skyGlow[0]*(r-2),T[1]=t.skyGlow[1]*(i-2),T[2]=t.skyGlow[2]*(i-2),e.uniform3fv(h.loc.u_glow,T);let c=C.sky>=0?C.sky:C.world;e.uniform2i(h.loc.u_scroll,C.scroll[c*2],C.scroll[c*2+1]);let l=C.kind[c]===2;return E[0]=l?1:C.px[c],E[1]=l?1:C.py[c],E[2]=l?0:C.camRange[0],E[3]=l?0:C.camRange[1],E[4]=t.skyGlowPar||0,E[5]=t.skyGlowParY||0,e.uniform2fv(h.loc.u_par,E,0,2),e.uniform2fv(h.loc.u_camRange,E,2,2),e.uniform2fv(h.loc.u_glowPar,E,4,2),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),s++,s+=V(a,o,r,i,0),n&&n.flush(Math.floor(a)-1,Math.floor(o)-1,r,i)>0&&s++,e.disable(e.DEPTH_TEST),e.depthMask(!1),s}function H(t,n,a){y&&b===a||(y&&y.dispose(),y=m(e,{width:r+2*a,height:i+2*a,depth:!0,attachments:[{},{}]}),b=a);let o=t.camF[0],s=t.camF[1],c=r+2*a,l=i+2*a;y.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,Pe),e.clearBufferfv(e.COLOR,1,Fe),e.clearBufferfv(e.DEPTH,0,Ie),e.bindVertexArray(null);let u=V(o,s,c,l,a);return n&&n.redraw(Math.floor(o)-1-a,Math.floor(s)-1-a,c,l)>0&&u++,e.disable(e.DEPTH_TEST),e.depthMask(!1),u}return{target:d,get albedo(){return d.tex[0]},get aux(){return d.tex[1]},get mat(){return d.tex[2]},get hasMat(){return x},get wideTarget(){return y},classes:C,setLayers:L,get pending(){return 0},updateLayerRect:R,emissiveInView:ee,scrollHash:z,render:te,renderWide:H,freeWide(){y&&(y.dispose(),y=null,b=0)},stats:D,layerNames:()=>_.map(e=>e.name),scrollClasses(){let e=[];for(let t of _){let n=t.px===1&&t.py===1,r=C.world;if(!n){for(let e=0;e<C.count;e++)if(C.kind[e]===1&&C.z[e]===t.z&&C.px[e]===t.px&&C.py[e]===t.py){r=e;break}}e.push({name:t.name,z:t.z,px:t.px,py:t.py,x:t.x,y:t.y,w:t.w,h:t.h,cls:r,kind:n?`world`:`layer`})}return C.sky>=0&&e.push({name:`sky`,z:1,px:C.kind[C.sky]===2?0:C.px[C.sky],py:C.kind[C.sky]===2?0:C.py[C.sky],x:0,y:0,w:0,h:0,cls:C.sky,kind:`sky`}),e},describe:()=>_.map(e=>({name:e.name,w:e.w,h:e.h,kept:!!e.src,chunks:e.chunks.map(e=>[e.cx,e.cy,e.cw,e.ch,+!!e.tex])})),dispose(){O(),y&&y.dispose(),d.dispose(),e.deleteTexture(f),e.deleteProgram(h.program),e.deleteProgram(g.program)}}}const Be=`${I}
${R}
${L}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform vec2 u_gain;     // x = emissive gain on the play plane, y = gain of background emitters
out vec4 o;
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  float z = zb / 255.0;
  if (zb < 0.5 || zb > 254.5 || z < PLAY_Z_MIN) { o = vec4(0.0); return; }   // empty, sky, framing foreground
  // play range [FRONT-0.05, WALL]: full gain; behind it the gain falls to bgGain within 0.06 z
  float back = smoothstep(PLAY_Z_MAX + 0.005, PLAY_Z_MAX + 0.06, z);
  float emis = aux.g * 4.0;                                   // 255 → 4× albedo radiance
  float ob = floor(alb.a * 255.0 + 0.5);
  bool own = ob > 0.5 && ob < 15.5;                           // batch.js emisGI: its own light level, no occlusion
  if (own) emis = emis > 0.0 ? (ob - 1.0) * (4.0 / 14.0) : 0.0;
  vec3 rad = srgbToLinear(alb.rgb) * (emis * mix(u_gain.x, u_gain.y, back));
  float occ = z <= PLAY_Z_MAX + 0.02 ? (own ? 0.0 : alb.a) : (emis > 0.0 ? -1.0 : 0.0);
  o = vec4(rad, occ);
}
`,Ve=`${I}
flat in vec4 v_light;
flat in vec3 v_rad;
out vec4 o;
void main() {
  vec2 q = gl_FragCoord.xy - v_light.xy;
  float r2 = dot(q, q) / (v_light.z * v_light.z);
  if (r2 > 1.0) discard;
  // soft: radiance (1 − ρ²)² × 3 (the same flux as the flat disc): no rim where the fluence would step
  float w = v_light.w > 0.5 ? 3.0 * (1.0 - r2) * (1.0 - r2) : 1.0;
  o = vec4(v_rad * w, 0.0);
}
`;function He(e,t,n){let r=n.width,i=n.height,a=m(e,{width:r,height:i,attachments:[{...g(e,t),filter:e.NEAREST}]}),o=c(e,s,Be,`extract`);e.useProgram(o.program),e.uniform1i(o.loc.u_albedo,0),e.uniform1i(o.loc.u_aux,1);let l=c(e,`#version 300 es
precision highp float;
layout(location = 0) in vec4 a_light;   // x, y (buffer px), disc radius, 1 = soft (radiance falls off to the rim)
layout(location = 1) in vec3 a_rad;     // linear radiance
uniform vec2 u_bufSize;
flat out vec4 v_light;
flat out vec3 v_rad;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  vec2 pos = a_light.xy + c * (a_light.z + 1.0);
  v_light = a_light;
  v_rad = a_rad;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Ve,`extract.light`);e.useProgram(l.program),e.uniform2f(l.loc.u_bufSize,r,i);let u=/* @__PURE__ */ new Float32Array(1792),d=[e.COLOR_ATTACHMENT0],f=0,p=e.createVertexArray(),h=e.createBuffer();return e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,u.byteLength,e.STREAM_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,28,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,28,16),e.vertexAttribDivisor(1,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{target:a,get texture(){return a.tex[0]},render(t,n,s,c,d,m=0){if(f=0,a.bind(),e.disable(e.BLEND),e.useProgram(o.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.uniform2fv(o.loc.u_gain,s.gain),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),d<=0)return 1;let g=0;for(let e=0;e<d&&g<256;e++){let t=c[e];if(!(t.intensity>0)||!(t.radius>0))continue;let n=t.gi;if(n!==void 0&&!(n>0))continue;let a=!!t.soft,o=a?Math.min(32,Math.max(4,t.radius*.3)):Math.min(4,Math.max(1.5,t.radius*.04)),l=t.x+m,d=t.y+m,f=t.intensity*s.lightGain*t.radius/o*(n===void 0?1:n),p=Math.min(r-1-o,Math.max(o+1,l)),h=Math.min(i-1-o,Math.max(o+1,d));if(p!==l||h!==d){let e=1-Math.sqrt((p-l)*(p-l)+(h-d)*(h-d))/t.radius;if(e<=0)continue;f*=e*e,l=p,d=h}let _=g*7;u[_]=l,u[_+1]=d,u[_+2]=o,u[_+3]=+!!a,u[_+4]=t.color[0]*f,u[_+5]=t.color[1]*f,u[_+6]=t.color[2]*f,g++}return f=g,g===0?1:(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.colorMask(!0,!0,!0,!1),e.useProgram(l.program),e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferSubData(e.ARRAY_BUFFER,0,u,0,g*7),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,g),e.bindVertexArray(null),e.colorMask(!0,!0,!0,!0),e.disable(e.BLEND),2)},get lightsDrawn(){return f},copyFrom(t,n){e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fbo),e.readBuffer(e.COLOR_ATTACHMENT0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.drawBuffers(d),e.blitFramebuffer(n,n,n+r,n+i,0,0,r,i,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},dispose(){a.dispose(),e.deleteProgram(o.program),e.deleteProgram(l.program),e.deleteVertexArray(p),e.deleteBuffer(h)}}}const Ue=`${I}
#define MAX_POINTS 16
#define MAX_AREAS 8
#define PT_TAPS 72
${R}
${L}
${ee}
${z}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${V}
${te}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll (world px on the play plane)
uniform vec2 u_clsPar[MAX_CLS];       // per scroll class: parallax
uniform vec2 u_camRange;              // camera travel of the scene (px)
uniform vec2 u_farPar;                // parallax of the far layer (the frozen light's own space)
uniform vec4 u_frz;                   // frozen light: xy = 1 / atlas size (half-res texels), z = on
uniform vec4 u_frzBand[MAX_CLS];      // per scroll class: band y (texels), width, height, 1 = the class has a band
uniform int u_frzCls;                 // >= 0: every pixel reads THIS class's band at its position there (overlay mode)
uniform vec4 u_giFar;                 // rgb = constant GI behind the play plane, a = rigid background on
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_sunTex;
uniform sampler2D u_giTex;
uniform sampler2D u_giDir;
uniform sampler2D u_shaftsTex;
uniform sampler2D u_scene;  // a = play-plane occluder (point-light visibility)
uniform vec2 u_invBuf;
uniform vec2 u_camera;      // integer world px of buffer pixel (1,1)
uniform float u_time;
uniform vec3 u_ambNear;
uniform vec3 u_ambFar;
uniform vec3 u_sunColor;    // colour × intensity
uniform vec3 u_ambNearF;    // ambient / sun colour for pixels BEHIND the play plane: dimmed by the scene's constant
uniform vec3 u_ambFarF;     //   darkness only (env.darkFar), never by env.dark, so the background does not re-tone
uniform vec3 u_sunColorF;   //   when the darkness of the place an actor stands in changes
uniform vec4 u_sun;         // toLight.x, toLight.y, wrap, face (share of the key a camera-facing px gets)
uniform vec4 u_gi;          // intensity, depthFalloff, normal strength, direction source (0 gradient, ±1 texture)
uniform vec4 u_light;       // fgLight, emissiveGain, bands, skyGain
uniform vec3 u_fogNear;
uniform vec3 u_fogFar;
uniform vec4 u_fog;         // density, start, heightFalloff, mist
uniform vec4 u_fog2;        // height base y (world px), 1/height range, 1/mist scale, mist speed
uniform vec3 u_shaft;       // zNear, zFar, gain
uniform vec4 u_shaftCol;    // rgb = shaft colour × intensity × 0.4 (what the pass multiplies its amount by), a = beam contrast
uniform vec4 u_shaftQ;      // x levels (0 = smooth, as rendered), y amount of the top level, z far-sun well lo, w far-sun well hi
uniform vec4 u_far;         // x farWell (0..1), y lit-clamp, z mist fps, w fog.form (share of the key's modelling kept through fog)
uniform vec4 u_warm;        // warm cap: x clamp, y shoulder knee (fraction of the clamp), zw r/g ratio range (z >= w: off)
uniform vec4 u_beamA;       // x 1/scale (0 = threshold the half-res beams instead), yzw = octave phases
uniform vec4 u_beamB;       // xy = toward the light (parallel) or origin px (radial), zw = lateral origin px
uniform vec4 u_beamC;       // x radial (0/1), y reference radius, z breathe amplitude, w breathe phase
uniform vec4 u_frame;       // rgb = colour to output for z < a (already grade-inverted), a = env.frame's z (0 = off)
uniform vec4 u_far2;        // x = 1: behind the play plane the occ byte is KEY SHADE (env.sun.farShadow), y = key share in
                            // full shade, z = ambient.form (the fill models normals: up-facing lighter), w = fog.hue
uniform vec4 u_misc;        // x = share of the shaft haze added over SKY px (env.shafts.sky), y = lights.penumbra, z = share of the shafts
                            // and area glow that lands on a px in full baked key shade (sun.farShadowAir; 1 = all), w = share of the
                            // haze taken off such a px (fog.keepShade; 0 = none)
uniform int u_ptCount;
uniform vec4 u_ptPos[MAX_POINTS];    // xy = buffer px, z = falloff length (px; < 0: a soft light, no core), w = cutoff (px)
uniform vec4 u_ptCol[MAX_POINTS];    // rgb = colour × intensity (× lights.tint), a = kind: > 0 point / glow, < 0 spark, 0 pool
uniform vec4 u_ptExt[MAX_POINTS];    // x = aspect (pool height / width), y = 1 soft (flat-topped bell, no core), zw unused
uniform vec3 u_ptT;         // falloff thresholds on u, descending
uniform vec3 u_ptV;         // value of each step × lights.k
uniform vec4 u_ptOpt;       // x shadowMin (least share passing other solids), y soakOwn px, z soakOther px, w free px
uniform vec2 u_ptN;         // x normal strength, y march stride px
uniform vec3 u_ptNear;      // extra tint of the surface term inside the first step (gone halfway to the second)
uniform vec4 u_ptQ;         // x levels (0 smooth, < 0 three hard steps), y fade end (fraction of the last threshold),
                            // z spark light on its carrier's pixels (0..1), w unused
uniform vec4 u_actor;       // rgb = least light an actor pixel receives (linear), a = on
uniform vec4 u_toe;         // rgb = the darkest a lit pixel gets (linear), a = on
uniform int u_areaCount;
uniform vec4 u_area[MAX_AREAS];      // xy = world px of the glow's base (centre), z = half width px, w = height px
uniform vec4 u_areaCol[MAX_AREAS];   // rgb = linear light added at the core level (colour × gain × level), a = onMaterial share
uniform vec4 u_areaK[MAX_AREAS];     // x = shape (0 column, 1 pool), y = share kept per background band further back,
                                     // z = wobble of a pool's edge, w unused
uniform vec3 u_areaLv;      // share of u_areaCol at the core / middle / outer level
uniform vec4 u_rim;         // xy = whole-px step toward the rim light, z = width px (1 … 4), w = 1: the foreground takes it too (2: against the play plane as well)
uniform vec4 u_rimCol;      // rgb = rim colour × gain (linear), a = 1 when env.rim is on
uniform vec4 u_rimK;        // x = share of the neighbour's own emissive light, y = share of the area glow there, z = 0 (albedo × rim) or 1 + rim.solid (the line), w = luminance the rim stops under (0 = none)
uniform vec4 u_rimP;        // the rim as a LIT PLANE (rim.plane): xy = px wide on an edge facing the light along x / y, signed toward the
                            // light (0 = that axis takes none), z = least member thickness px (0 = off: the edge / line rim), w unused
uniform vec4 u_fogL[3];     // rgb = flat fog colour of bg1 / bg2 / bg3 (dimmed by the scene's darkness), a = 1 when set
uniform vec4 u_fogLK[3];    // x = 0 the one curve, 1 own density (y), 2 own fog share (y)
uniform sampler2D u_darkMap; // R8 darkness map of the scene: one texel per tile, world space; 1 = env.dark in full
uniform vec4 u_darkRect;    // xy = world px of the map's top-left corner, zw = 1 / the map's size in px
uniform vec4 u_dark;        // x = env.dark (what a map value of 1 stands for), y = darkAmbient, z = the sky scale the GI pass
                            // traced with (one per scene), w = 1 while a map is set (0: the uniforms are already dimmed)
uniform vec3 u_giSky;       // env.gi.sky × that sky scale: the most skylight a GI texel can hold
uniform vec4 u_ptDith;      // x = width of the world-anchored dither on a point light's smooth falloff (share of the value; 0 = off),
                            // y = flat levels of the spark's falloff (0 = smooth), z = dither between those levels
                            // (share of a level), w unused
uniform vec4 u_ptW;         // x = wobble of a point light's falloff (share of the value), y = wobble of the spark's,
                            // z = normal strength of pools (< 0: the point lights'), w = 1 / cell size of the wobble noise (px)
uniform vec4 u_poolQ;       // pools of plain lights: x = flat levels (0 = smooth), y = dither between levels, z = wobble, w unused
uniform vec4 u_skyA;        // rgb = sky top (linear), a = flat levels of the well (0 = off: the sky pass's gradient as written)
uniform vec4 u_skyB;        // rgb = sky bottom, a = dither between two levels (share of a level)
uniform vec4 u_skyG;        // rgb = glow colour, a = 1: u_skyRamp holds the colour of each level
uniform vec4 u_skyP;        // xy = glow centre (home view px), zw = 1 / radius x, y (px)
uniform vec4 u_skyQ;        // xy = parallax the glow centre scrolls with per axis, z = view height px, w unused
uniform vec3 u_skyRamp[4];  // linear colour of level 1 … 4 (u_skyG.a = 1)
uniform vec4 u_toe2;        // x = how far the toe follows the albedo (0 = off), y = 1 / reference albedo luma, z = fog cut per unit
                            // of a background pixel's emissive (0 = off), w = lower limit of the albedo term (−1 … 0)
uniform vec4 u_ambL[3];     // rgb = ambient of bg1 / bg2 / bg3 pixels (already dimmed by the scene's darkness), a = 1 when set
uniform sampler2D u_mat;    // gMat: r = material id, g = ao
uniform sampler2D u_matTab; // MAT_MAX × 2: row 0 = receive × 112 / 255, gloss, transl, reflect; row 1 = unlit
uniform vec4 u_matK;        // x = 1 while materials or ao are in use, y = occlusion.fill, z = occlusion.key, w = luminance the gloss stops under (0 = none)
uniform vec4 u_unlit;       // undo of the grade for an unlit px: x = 1 / contrast, yzw = 1 / (exposure × tint)
uniform int u_mode;
out vec4 o;
float g_gloss = 0.0;        // gloss of this px's material (the lamps add their highlight to g_spec)
vec3 g_spec = vec3(0.0);
// two flat levels of a highlight: the cosine between the px's normal and the half vector of view and light
float glossLevel(vec2 n, vec3 toL) {
  float sp = dot(vec3(n, sqrt(max(1.0 - dot(n, n), 0.0))), normalize(normalize(toL) + vec3(0.0, 0.0, 1.0)));
  return sp >= 0.985 ? 1.0 : sp >= 0.94 ? 0.5 : 0.0;
}
float g_poolK = 1.0;        // pools (lights with u_ptCol.a == 0) × the darkness of the receiving pixel (darkness map)
float g_dith = 0.5;         // world-anchored Bayer threshold of this pixel (falloff dither)
float g_wob = 0.0;          // world-anchored low-frequency noise of this pixel, −0.5 … 0.5 (irregular falloff contours)
uniform float u_giRange;    // 0 = u_giTex holds linear fluence; > 0 = RGBA8 sqrt-encoded (rgb·rgb·range)

vec3 giFetch(vec2 uv) {
  vec3 g = textureLod(u_giTex, uv, 0.0).rgb;
  return u_giRange > 0.0 ? g * g * u_giRange : g;
}

vec3 bandLight(vec3 L, float n, float thr) {
  float l = max(max(L.r, L.g), L.b);
  if (l <= 1e-5) return L;
  float s = sqrt(l);                                        // band on a perceptual axis
  float q = max(floor(s * n + 0.5 + (thr - 0.5) * 0.6), 0.0) / n;
  return L * (q * q / l);
}

float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(hash21(ivec2(int(i), 77)), hash21(ivec2(int(i) + 1, 77)), u);
}
// Shaft light at this pixel; amt = raw amount (0 … ~1) for the far-sun term.
// Frozen (u_frz.z): the band of a scroll layer read at the layer position llp (px), beams measured there too;
// else the per-frame pass at the screen position.
vec3 shaftLight(vec2 uv, vec2 llp, vec4 band, out float amt) {
  vec4 sh;
  if (u_frz.z > 0.5) {
    if (band.w < 0.5) { amt = 0.0; return vec3(0.0); }
    vec2 t = clamp((llp + 1.5) * 0.5, vec2(0.5), band.yz - 0.5);
    sh = textureLod(u_shaftsTex, (t + vec2(0.0, band.x)) * u_frz.xy, 0.0);
  } else sh = textureLod(u_shaftsTex, uv, 0.0);
  amt = sh.a;
  if (u_shaftQ.x < 0.5 || sh.a <= 1e-5) return sh.rgb * u_shaft.z;
  float q = min(floor(sh.a / u_shaftQ.y * u_shaftQ.x + 0.5), u_shaftQ.x + 1.0) * (u_shaftQ.y / u_shaftQ.x);
  float fb;
  if (u_beamA.x > 0.0) {
    // the pass's beam pattern (shafts.js stage 2) re-evaluated per full-res pixel and made binary
    vec2 p = u_frz.z > 0.5 ? llp + 1.5 : gl_FragCoord.xy;
    float a;
    if (u_beamC.x > 0.5) { vec2 rel = p - u_beamB.xy; a = atan(rel.x, rel.y) * u_beamC.y; }
    else a = dot(p - u_beamB.zw, vec2(-u_beamB.y, u_beamB.x));
    a *= u_beamA.x;
    float b = 0.46 * vnoise1(a + u_beamA.y) + 0.24 * vnoise1(a * 2.37 + u_beamA.z) + 0.30 * vnoise1(a * 0.41 + u_beamA.w);
    fb = 1.0 + u_shaftCol.a * (b >= 0.5 ? 1.0 : -1.0);
    if (u_beamC.z > 0.0) fb *= 1.0 + u_beamC.z * sin(u_beamC.w + 12.566 * vnoise1(a * 0.37 + 5.3));
  } else {
    float base = luma(u_shaftCol.rgb) * sh.a;
    float beam = base > 1e-6 ? luma(sh.rgb) / base : 1.0;   // 1 ± contrast (+ motes) as rendered at half res
    fb = 1.0 + u_shaftCol.a * (beam >= 1.0 ? 1.0 : -1.0);
  }
  return u_shaftCol.rgb * (q * fb * u_shaft.z);
}

// Transmittance of the play-plane solids between this pixel and a light (see the header).
float pointVis(vec2 p, vec2 lp, float dist, bool solid) {
  float n = clamp(ceil(dist / u_ptN.y), 1.0, float(PT_TAPS));
  vec2 dv = (lp - p) / n;
  float s = dist / n, own = 0.0, other = 0.0;
  bool inOwn = solid;
  ivec2 hi = textureSize(u_scene, 0) - 1;
  for (int i = 0; i < PT_TAPS; i++) {
    if (float(i) >= n - 0.5) break;
    float c = texelFetch(u_scene, clamp(ivec2(p + dv * (float(i) + 0.75)), ivec2(0), hi), 0).a;
    if (inOwn) { if (c >= 0.5) own += s; else inOwn = false; }
    else if (c >= 0.5) { other += s; if (other > u_ptOpt.w + 4.0 * u_ptOpt.z) return exp(-own / u_ptOpt.y) * u_ptOpt.x; }
  }
  return exp(-own / u_ptOpt.y) * max(exp(-max(other - u_ptOpt.w, 0.0) / u_ptOpt.z), u_ptOpt.x);
}

// Falloff: u = e^(−d/falloff)·vis·N → value (see the header).
float pointValue(float u) {
  if (u_ptQ.x < -0.5) return u >= u_ptT.x ? u_ptV.x : u >= u_ptT.y ? u_ptV.y : u >= u_ptT.z ? u_ptV.z : 0.0;
  float end = u_ptT.z * u_ptQ.y;
  float v = u >= u_ptT.x ? u_ptV.x
          : u >= u_ptT.y ? mix(u_ptV.y, u_ptV.x, (u - u_ptT.y) / (u_ptT.x - u_ptT.y))
          : u >= u_ptT.z ? mix(u_ptV.z, u_ptV.y, (u - u_ptT.z) / (u_ptT.y - u_ptT.z))
          : u_ptV.z * clamp((u - end) / max(u_ptT.z - end, 1.0e-4), 0.0, 1.0);
  if (u_ptQ.x > 0.5) v = floor(v / u_ptV.x * u_ptQ.x + 0.5) * (u_ptV.x / u_ptQ.x);
  return v;
}

// Surface light of all analytic lights (rgb). carrier: the pixel belongs to the HERO band (a spark barely lights the one
// who carries it).
vec3 pointLight(vec2 p, vec2 n, bool solid, bool carrier) {
  vec3 sum = vec3(0.0);
  float uMin = u_ptQ.x < -0.5 ? u_ptT.z : u_ptT.z * u_ptQ.y;
  for (int i = 0; i < MAX_POINTS; i++) {
    if (i >= u_ptCount) break;
    vec4 lp = u_ptPos[i], ex = u_ptExt[i];
    vec2 d = lp.xy - p;
    float dist = length(d);
    float de = length(vec2(d.x, d.y / ex.x));              // distance in the pool's own shape (aspect = height / width)
    if (de >= lp.w) continue;
    vec4 col = u_ptCol[i];
    float u;
    if (ex.y > 0.5) {
      // soft: NO CORE — the light of a lamp that stands a little IN FRONT of the surface (height h): flat on top,
      // peaks at the SECOND step, a long gentle tail, u' = T.y · (1 + (s / h)²)^−1.5 with s = d / D, D = −ln(T.z) ·
      // falloff (where the plain falloff reaches the third step) and h chosen so u' = T.z at s = 1. The light's own
      // position is no brighter than the plateau round it: a light can stand ON a wall or land on a floor
      float s = de / (-log(u_ptT.z) * lp.z);
      float h2 = 1.0 / (pow(u_ptT.z / u_ptT.y, -2.0 / 3.0) - 1.0);
      u = u_ptT.y * pow(1.0 + s * s / h2, -1.5);
    } else u = exp(-de / lp.z);
    if (u < uMin) continue;
    // form: point lights and sparks with lights.normal; pools with their own strength (rims that face the light are lit)
    float nk = col.a == 0.0 && u_ptW.z >= 0.0 ? u_ptW.z : u_ptN.x;
    float nr = max(0.5, min(nk, 0.75));
    float nn = dot(n, n) > 0.001 && dist > 1.0 ? clamp(1.0 + nk * dot(n, d / dist), 1.0 - nr, 1.0 + nr) : 1.0;
    u *= nn;
    if (u < uMin) continue;
    float vis = pointVis(p, lp.xy, dist, solid);
    if (u_misc.y > 0.0 && col.a > 0.0) {
      // penumbra: two more rays to the light's edges (± penumbra × distance, across the ray): the shadow of a solid
      // gets a half-tone band that widens with its distance from the receiver instead of a stepped hard wedge
      vec2 pr = vec2(-d.y, d.x) * u_misc.y;
      vis = (vis + pointVis(p, lp.xy + pr, length(d + pr), solid) + pointVis(p, lp.xy - pr, length(d - pr), solid)) * (1.0 / 3.0);
    }
    u *= vis;
    // gloss: the lamp's own colour where the surface mirrors it toward the viewer (never a spark on its carrier)
    if (g_gloss > 0.0 && !(col.a < 0.0 && carrier)) g_spec += col.rgb * (vis * glossLevel(n, vec3(d, max(abs(lp.z), 1.0))) * (col.a == 0.0 ? g_poolK : 1.0));
    float v = pointValue(u);
    if (col.a < 0.0 && carrier) v *= u_ptQ.z;
    if (col.a > 0.0) {
      // a point light: the smooth falloff is dithered in WORLD space — where the palette would draw a closed contour
      // arc on a bare surface it draws an ordered-dither seam that stays on the surface — and bent by the wobble
      v *= 1.0 + (g_dith - 0.5) * u_ptDith.x + g_wob * u_ptW.x;
    } else {
      // a spark MOVES: flat levels, so the moving pool changes pixels at two or three ring edges instead of along every
      // palette contour; the edges are bent by the world-fixed wobble and carry a narrow ordered seam. Pools of plain
      // lights STAND: their own levels / dither / wobble (lights.pool.*; levels 0 = smooth, the palette resolves the
      // falloff per material).
      bool pl = col.a == 0.0;
      float lvN = pl ? u_poolQ.x : u_ptDith.y;
      v *= 1.0 + g_wob * (pl ? u_poolQ.z : u_ptW.y);
      if (lvN > 0.5) v = floor(v / u_ptV.x * lvN + 0.5 + (g_dith - 0.5) * (pl ? u_poolQ.y : u_ptDith.z)) * (u_ptV.x / lvN);
      if (pl) v *= g_poolK;
    }
    // optional extra tint next to the light (lights.tintNear), plain light colour further out
    sum += col.rgb * mix(vec3(1.0), u_ptNear, smoothstep(0.5 * (u_ptT.y + u_ptT.x), u_ptT.x, u)) * v;
  }
  return sum;
}

// Area glow at the layer position lp of a pixel of scroll class cls (see the header): three flat levels per area, the
// brightest area per channel. mat = what the landed share (onMaterial) is multiplied by (the layer's albedo × 4; 1 on
// sky px), band = background bands behind the back wall (0 wall, 1 … 3 bg1 … bg3, 4 sky).
vec3 areaGlow(vec2 lp, int cls, vec3 mat, float band) {
  vec3 g = vec3(0.0);
  vec2 par = u_clsPar[cls];
  for (int i = 0; i < MAX_AREAS; i++) {
    if (i >= u_areaCount) break;
    vec4 pt = u_area[i], k = u_areaK[i];
    // the point's place on this layer: where it lines up with the play plane at the point's home camera
    vec2 hc = clamp(pt.xy - VIEW_HALF, vec2(0.0), u_camRange);
    vec2 d = lp + 0.5 - (pt.xy - hc * (vec2(1.0) - par));
    float lv;
    if (k.x > 0.5) {
      // a pool: three nested flat ellipses round the point (pt.zw = half width, half height); the edge is bent by a
      // noise of the pixel's own layer position, so the levels are patches of light and not clean discs
      float e = length(d / pt.zw);
      if (e >= 1.5) continue;
      // (the noise is offset by the point's own place, never by its index in the list: an area keeps its edge when
      // others are added, dropped or reordered, and two identical areas are one)
      // (k.w: the noise cell of a frame that is not 640 × 360-class, 1 / px; 0 = the 9 px cell)
      if (k.z > 0.0) e *= 1.0 + k.z * ((k.w > 0.0 ? vnoise(lp * k.w + pt.xy * vec2(0.37, 0.61)) : vnoise(lp * (1.0 / 9.0) + pt.xy * vec2(0.37, 0.61))) - 0.5);
      lv = e < 0.40 ? u_areaLv.x : e < 0.72 ? u_areaLv.y : e < 1.0 ? u_areaLv.z : 0.0;
    } else {
      float ax = abs(d.x) / pt.z, up = -d.y / pt.w;        // up: 0 at the base, 1 at the top of the glow
      if (up < -0.1 || up >= 1.0 || ax >= 1.0) continue;
      up = max(up, 0.0);
      // three nested tapering columns, each one flat
      lv = ax < 0.40 * pow(max(1.0 - up / 0.42, 0.0), 0.6) ? u_areaLv.x
         : ax < 0.72 * pow(max(1.0 - up / 0.72, 0.0), 0.6) ? u_areaLv.y
         : ax < pow(1.0 - up, 0.6) ? u_areaLv.z : 0.0;
    }
    vec4 col = u_areaCol[i];
    vec3 c = col.rgb * lv;
    if (k.y != 1.0 && band > 0.5) c *= pow(k.y, band);     // weaker on every band further back
    if (col.a > 0.0) c *= mix(vec3(1.0), mat, col.a);      // the share that lands on the layer's material
    g = max(g, c);
  }
  return g;
}

// Background bands behind the back wall, for the per-area falloff: 0 wall, 1 … 3 bg1 … bg3, 4 sky.
float areaBand(float z, float zb) {
  return zb > 254.5 ? 4.0 : z <= Z_BG_START ? 0.0 : z < Z_BG_SPLIT1 ? 1.0 : z < Z_BG_SPLIT2 ? 2.0 : 3.0;
}

// ---- the rim as a LIT PLANE (rim.plane; see the header)
#define RIM_T 24
// is buffer px q OPEN to a rim receiver: a background layer or the sky (fgAll: anything behind the foreground)?
bool rimOpen(ivec2 q, ivec2 hi, bool fgAll, out vec4 na) {
  na = texelFetch(u_aux, clamp(q, ivec2(0), hi), 0);
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  return nzb > 0.5 && (fgAll ? nz >= PLAY_Z_MIN : nz > Z_BEHIND);
}
// One px axis: s = the whole-px step toward the light along it, w = px the rim is wide there, T = least thickness.
// true = px is within w px of an open px that way AND its mass is ≥ T px into the mass and ≥ T px along the edge, on
// the px's own row and on the row T px in.
bool rimAxis(ivec2 px, ivec2 s, int w, int T, ivec2 hi, bool fgAll, out ivec2 q, out vec4 na) {
  int k = 0;
  for (int i = 1; i <= 4; i++) {
    if (i > w) break;
    if (rimOpen(px + s * i, hi, fgAll, na)) { k = i; break; }
  }
  if (k == 0) return false;
  q = clamp(px + s * k, ivec2(0), hi);
  vec4 t;
  for (int j = 1; j <= RIM_T; j++) {                         // into the mass (away from the light)
    if (j > T - k) break;
    if (rimOpen(px - s * j, hi, fgAll, t)) return false;
  }
  // along the edge: the member's width on the px's own row AND on the row T px into the mass. A thin member standing
  // under a thin one (a strand or a post under a bar, a comb of strands) is deep on its own column and long on the
  // bar's row, yet narrow on the far row: neither is a mass
  ivec2 p = abs(s.yx);
  for (int r = 0; r < 2; r++) {
    ivec2 o = r == 0 ? px : px - s * max(T - k, 0);
    int run = 1;
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimOpen(o + p * j, hi, fgAll, t)) break; run++; }
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimOpen(o - p * j, hi, fgAll, t)) break; run++; }
    if (run < T) return false;
  }
  return true;
}
vec3 rimPlane(ivec2 px, float z) {
  if (u_rimCol.a < 0.5 || z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 hi = textureSize(u_aux, 0) - 1, q;
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  int T = int(u_rimP.z + 0.5), wx = int(abs(u_rimP.x) + 0.5), wy = int(abs(u_rimP.y) + 0.5);
  vec4 na;
  bool hit = wy > 0 && rimAxis(px, ivec2(0, u_rimP.y > 0.0 ? 1 : -1), wy, T, hi, fgAll, q, na);
  if (!hit) hit = wx > 0 && rimAxis(px, ivec2(u_rimP.x > 0.0 ? 1 : -1, 0), wx, T, hi, fgAll, q, na);
  if (!hit) return vec3(0.0);
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  vec3 r = u_rimCol.rgb;
  if (nz <= Z_BEHIND) return r;
  if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
  if (u_rimK.y > 0.0 && u_areaCount > 0) {
    int nc = scrollClass(nzb);
    r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
  }
  return r;
}


// Rim light of a play-plane or foreground px (env.rim; see the header): its colour when a neighbour toward the light
// is behind the play plane, plus what bleeds through from that neighbour. × the receiver's albedo by the caller.
vec3 rimLight(ivec2 px, float z) {
  if (u_rimP.z > 0.5) return rimPlane(px, z);              // rim.plane: the lit plane instead of the edge
  if (u_rimCol.a < 0.5 || z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 st = ivec2(u_rim.xy), hi = textureSize(u_aux, 0) - 1;
  // rim.fg 'all': a foreground px stands against whatever is behind the foreground (the play plane too)
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  for (int k = 1; k <= 4; k++) {
    if (float(k) > u_rim.z + 0.5) break;
    ivec2 q = clamp(px + st * k, ivec2(0), hi);
    vec4 na = texelFetch(u_aux, q, 0);
    float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
    if (nzb < 0.5 || (fgAll ? nz < PLAY_Z_MIN : nz <= Z_BEHIND)) continue;   // still the play plane / foreground: look one px further
    vec3 r = u_rimCol.rgb;
    if (nz <= Z_BEHIND) return r;                          // (fg 'all') a play-plane neighbour: the rim colour, no bleed
    if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
    if (u_rimK.y > 0.0 && u_areaCount > 0) {
      int nc = scrollClass(nzb);
      r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
    }
    return r;
  }
  return vec3(0.0);
}

// The rim on its receiver: c + rim × albedo, of which the share rim.solid is the light's own colour whatever the
// albedo; then held under the bloom threshold (u_rimK.w > 0), unless the px was over it before the rim.
vec3 rimAdd(vec3 c, vec3 albedo, vec3 r) {
  vec3 v = c + r * mix(albedo, vec3(1.0), max(u_rimK.z - 1.0, 0.0));
  if (u_rimK.w > 0.0) {
    float cap = max(u_rimK.w, luma(c)), m = luma(v);
    if (m > cap) v *= cap / m;
  }
  return v;
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec3 albedo = srgbToLinear(alb.rgb);
  // the pixel's own layer, its home view and the far-layer position its frozen light comes from
  int cls = scrollClass(zb);
  vec2 lp = vec2(px + u_clsScroll[cls]), homeCam;
  vec2 hv = homeView(lp, u_clsPar[cls], u_camRange, homeCam);
  // frozen light: read in the pixel's own layer (rigid on every layer), or — overlay mode — in one layer's
  // space for every pixel
  int lc = u_frzCls >= 0 ? u_frzCls : cls;
  float shAmt;
  vec3 shafts = shaftLight(uv, vec2(px + u_clsScroll[lc]), u_frzBand[lc], shAmt);
  bool rigid = u_giFar.a > 0.5;

  if (zb > 254.5) {                                         // sky: unlit backdrop + air light
    vec3 air = shafts * u_misc.x;                           // env.shafts.sky: the haze over a painted sky (1 = all of it)
    if (u_areaCount > 0) air += areaGlow(lp, cls, vec3(1.0), 4.0);
    vec3 skyC = albedo;
    if (u_skyA.a > 0.5) {
      // the well in flat levels: the sky pass's own expression at the pixel's home view, elliptical, resolved to
      // u_skyA.a levels whose edges are an ordered dither in the sky's own layer
      vec2 v = hv + 0.5;
      vec2 gc = u_skyP.xy - floor(homeCam * u_skyQ.xy);
      vec3 base = mix(u_skyA.rgb, u_skyB.rgb, clamp(v.y / u_skyQ.z, 0.0, 1.0));
      // only the sky pass's OWN px: what it wrote here is this gradient + its round glow (gbuffer.glsl.js SKY_FS). A px
      // that holds anything else was painted on the sky layer or drawn there by a kit, and keeps its albedo
      float g0 = clamp(1.0 - length(v - gc) * u_skyP.z, 0.0, 1.0);
      vec3 own = linearToSrgb(clamp(base + u_skyG.rgb * (g0 * g0 * (3.0 - 2.0 * g0)), 0.0, 1.0));
      vec3 dv = abs(own - alb.rgb);
      if (max(max(dv.r, dv.g), dv.b) < 2.5 / 255.0) {
        float g = clamp(1.0 - length((v - gc) * u_skyP.zw), 0.0, 1.0);
        g = g * g * (3.0 - 2.0 * g);
        float lv = clamp(floor(g * u_skyA.a + 0.5 + (bayer4(ivec2(lp)) - 0.5) * u_skyB.a), 0.0, u_skyA.a);
        skyC = lv < 0.5 ? base : u_skyG.a > 0.5 ? u_skyRamp[int(min(lv, 4.0)) - 1] : base + u_skyG.rgb * (lv / u_skyA.a);
      }
    }
    vec3 c = skyC * u_light.w + air;
    o = vec4(u_mode == 1 ? vec3(0.0) : u_mode == 2 ? vec3(1.0) : u_mode == 3 ? air : c, 0.0);
    return;
  }
  if (zb < 0.5) { o = vec4(0.0, 0.0, 0.0, 0.0); return; }

  float z = zb / 255.0;
  // the px's material row and baked occlusion (id 0, ao 0 = plain shading)
  vec4 mrow = vec4(1.0, 0.0, 0.0, 0.0);
  float mao = 0.0;
  bool munlit = false;
  if (u_matK.x > 0.5) {
    vec2 mb = texelFetch(u_mat, px, 0).rg;
    int mid = int(mb.r * 255.0 + 0.5);
    mao = mb.g;
    if (mid > 0) {
      mrow = texelFetch(u_matTab, ivec2(mid, 0), 0);
      mrow.x *= ${2.2767857142857144.toFixed(7)};
      munlit = texelFetch(u_matTab, ivec2(mid, 1), 0).r > 0.5;
    }
  }
  // (an unlit material wins over the framing band: its own tone, not the band's)
  if (u_frame.a > 0.0 && z < u_frame.a) if (!munlit) {      // framing band: one fixed tone (env.frame, nearer than its z)
    vec3 fc = u_frame.rgb, fr = vec3(0.0);
    if (u_rimCol.a > 0.5) { fr = rimLight(px, z); fc = rimAdd(fc, albedo, fr); }   // env.rim: the edge of the flat band that faces the light
    // a rim-LINE px is never dithered, on the flat frame as on the play plane (alpha 1 = the grade leaves it alone)
    o = vec4(u_mode != 0 ? vec3(0.0) : fc, u_rimK.z > 0.5 && max(max(fr.r, fr.g), fr.b) > 0.0 ? 1.0 : 0.0);
    return;
  }
  vec2 n = (aux.ba * 255.0 - 128.0) / 127.0;
  float nl = dot(n, n);
  vec2 world = u_camera + gl_FragCoord.xy - 1.5;            // integer world px
  bool behind = z > Z_BEHIND;                               // background layers
  // darkness of the PLACE: play plane and foreground only, read at the pixel's world position
  float dk = 0.0;
  if (u_dark.w > 0.5 && !behind) {
    dk = u_dark.x * textureLod(u_darkMap, (world + 0.5 - u_darkRect.xy) * u_darkRect.zw, 0.0).r;
    g_poolK = smoothstep(0.05, 0.30, dk);
  }
  g_dith = bayer4(ivec2(world));

  // ---- light
  float fgW = mix(u_light.x, 1.0, smoothstep(Z_FRAME, Z_FULL_FG, z));
  vec3 L = mix(behind ? u_ambNearF : u_ambNear, behind ? u_ambFarF : u_ambFar, clamp((z - Z_FRONT) / (Z_FAR - Z_FRONT), 0.0, 1.0));
  int li = z < Z_BG_SPLIT1 ? 0 : z < Z_BG_SPLIT2 ? 1 : 2;   // background band of a px beyond Z_BG_START (bg1 … bg3)
  if (behind) {                                             // a far layer's own ambient (env.ambient.bg1 … bg3)
    if (z > Z_BG_START && u_ambL[li].a > 0.5) L = u_ambL[li].rgb;
  }
  L *= 1.0 - u_dark.y * dk;                                 // the fill keeps a floor in the dark (darkAmbient)
  // ambient.form: the fill comes from the sky, so a facet that faces up gets more of it and one that faces down less —
  // the form a mass keeps where no key reaches it (in shade, behind the play plane where the GI is one constant)
  if (u_far2.z > 0.0 && nl > 0.001) L *= max(1.0 - u_far2.z * n.y, 0.0);
  // baked contact / crevice occlusion dims the fill, and the key less (env.occlusion)
  float aoKey = 1.0;
  if (mao > 0.0) { L *= 1.0 - mao * u_matK.y; aoKey = 1.0 - mao * u_matK.z; }
  vec3 Lfill = L;

  float sunVis = textureLod(u_sunTex, uv, 0.0).r;
  if (behind && u_far.x > 0.0) sunVis *= mix(1.0, smoothstep(u_shaftQ.z, u_shaftQ.w, shAmt), u_far.x);
  // key shade baked into a background layer (paint/surface.js castKeyShade / paintKeyShade write the occ byte there):
  // a function of the layer's own px, so rigid
  if (behind && u_far2.x > 0.5) sunVis *= mix(1.0, u_far2.y, alb.a);
  // how deep this px sits in that baked shade, for what is added after the key (haze, shafts, pools); an emitter's
  // occ byte is its GI level, never shade
  float shade = behind && u_far2.x > 0.5 && aux.g <= 0.0 ? alb.a : 0.0;
  // sun.face < 1: a camera-facing px gets that share of the key, a facet tilted toward the light more, one rolling away
  // less (its face share × nz) — high suns light tops and ledges, faces stay in half light (face 1 = 1 + wrap·N·L)
  float face = u_sun.w < 0.999 ? mix(1.0, sqrt(max(1.0 - nl, 0.0)), 1.0 - u_sun.w) * u_sun.w : 1.0;
  float sunN = clamp(face + u_sun.z * dot(n, u_sun.xy), 0.0, 2.0);
  vec3 sunK = (behind ? u_sunColorF : u_sunColor) * (sunVis * fgW * (1.0 - dk) * aoKey);
  L += sunK * sunN;
  vec3 sunMod = sunK * (sunN - u_sun.w);                   // the key's MODELLING: lit facets +, shaded facets − (fog.form)

  bool giConst = rigid && behind;                           // constant skylight behind the play plane
  vec3 gi = giConst ? u_giFar.rgb / max(u_gi.x, 1.0e-4) : giFetch(uv);
  // darkness map: the GI was traced with ONE sky scale for the scene; give this pixel the skylight of its own place
  if (u_dark.w > 0.5 && !giConst) gi += min(gi, u_giSky) * ((1.0 - dk) / max(u_dark.z, 1.0e-3) - 1.0);
  float giD = z <= Z_WALL ? 1.0 : exp(-(z - Z_WALL) * u_gi.y * 3.0);
  float giN = 1.0;
  if (!giConst && nl > 0.001 && u_gi.z > 0.0) {
    vec2 dir; float conf;
    if (u_gi.w != 0.0) {
      dir = textureLod(u_giDir, uv, 0.0).rg * u_gi.w;       // toward the dominant light
      float dl = length(dir);
      conf = clamp(dl * 4.0, 0.0, 1.0);
      dir = dl > 1e-5 ? dir / dl : vec2(0.0);
    } else {
      vec2 e = 2.0 * u_invBuf;
      float gx = luma(giFetch(uv + vec2(e.x, 0.0))) - luma(giFetch(uv - vec2(e.x, 0.0)));
      float gy = luma(giFetch(uv + vec2(0.0, e.y))) - luma(giFetch(uv - vec2(0.0, e.y)));
      dir = vec2(gx, gy);
      float gl = length(dir);
      conf = clamp(gl / (luma(gi) * 0.2 + 1e-4), 0.0, 1.0);   // relative change over 4 px
      dir = gl > 1e-7 ? dir / gl : vec2(0.0);
    }
    giN = clamp(1.0 + u_gi.z * conf * dot(n, dir), 0.0, 2.0);
  }
  L += gi * (u_gi.x * giD * giN * fgW);

  if (u_light.z > 0.5) L = bandLight(L, u_light.z, bayer4(ivec2(lp)));
  // actors keep a least light: the tones of a character survive in a dark scene
  bool actor = zb >= ZB_ACTOR_MIN && zb <= ZB_ACTOR_MAX;
  if (u_actor.a > 0.5 && actor) L = max(L, u_actor.rgb);

  // ---- analytic point lights: surface term on the play plane and the foreground (never behind it: it would slide)
  vec3 ptL = vec3(0.0);
  if (u_ptCount > 0 && !behind) {
    if (u_ptW.x > 0.0 || u_ptW.y > 0.0) {
      vec2 wq = world * u_ptW.w;
      g_wob = 0.62 * vnoise(wq) + 0.38 * vnoise(wq * 2.3 + 31.7) - 0.5;
    }
    bool solid = z >= PLAY_Z_MIN - 0.004 && alb.a >= 0.5;
    g_gloss = mrow.y;
    ptL = pointLight(gl_FragCoord.xy, n, solid, actor && zb < ZB_HERO_MAX) * (fgW * aoKey);
    g_spec *= fgW * aoKey;
  }
  // receive: the share of the key, the bounce and the lamps a material takes on top of its fill
  if (mrow.x != 1.0) { L = Lfill + (L - Lfill) * mrow.x; ptL *= mrow.x; }

  // Non-emissive light stays under litClamp; with env.warmCap, warm light (r/g in the ratio range) stops at the warm
  // clamp through a shoulder (identity below the knee), so what it lights keeps its material and form
  vec3 lit = albedo * (L + ptL);
  float m = max(max(lit.r, lit.g), lit.b);
  float warm = u_warm.z < u_warm.w ? smoothstep(u_warm.z, u_warm.w, lit.r / max(lit.g, 1e-4)) : 0.0;
  float cap = mix(u_far.y, min(u_far.y, u_warm.x), warm);
  float knee = cap * mix(1.0, u_warm.y, warm);
  if (m > knee) lit *= (cap - knee > 1.0e-4 ? knee + (cap - knee) * (1.0 - exp(-(m - knee) / (cap - knee))) : cap) / m;
  // toe: nothing lit sinks under env.toe (see the header)
  if (u_toe.a > 0.5) {
    float tl = max(max(u_toe.r, u_toe.g), u_toe.b), ml = max(max(lit.r, lit.g), lit.b);
    // u_toe.a = 1: soft maximum (the darks all land ON the toe). u_toe.a = 1 + K (K ≥ 1.5): the lift fades as
    // e^(−l / (K·toe)) — slope 1 − 1/K at black, so tones darker than the toe keep most of their separation.
    // toeAlbedo: the lift is scaled by the albedo, its shape is not
    float tk = u_toe2.x > 0.0 ? 1.0 + u_toe2.x * clamp(luma(albedo) * u_toe2.y - 1.0, u_toe2.w, 1.0) : 1.0;
    lit += u_toe.rgb * (tk * (u_toe.a > 1.5 ? exp(-ml / ((u_toe.a - 1.0) * max(tl, 1.0e-5))) : (sqrt(ml * ml + tl * tl) - ml) / max(tl, 1.0e-5)));
  }
  lit += albedo * (aux.g * 4.0 * u_light.y);
  // transl: light through the px (the key its front does not get; the area glow of its own layer position)
  if (mrow.z > 0.0) {
    vec3 thr = sunK * clamp(1.0 - sunN, 0.0, 1.0);
    if (u_areaCount > 0) thr += areaGlow(lp, cls, vec3(1.0), areaBand(z, zb));
    lit += albedo * thr * mrow.z;
  }
  // gloss: the light's own colour in flat levels, under the bloom threshold
  if (mrow.y > 0.0) {
    vec3 sp = g_spec + sunK * glossLevel(n, vec3(u_sun.xy, 1.0));
    if (max(max(sp.r, sp.g), sp.b) > 0.0) {
      vec3 v = lit + sp * mrow.y;
      if (u_matK.w > 0.0) { float cp = max(u_matK.w, luma(lit)), mv = luma(v); if (mv > cp) v *= cp / mv; }
      lit = v;
    }
  }
  // env.rim: light from behind on the silhouette edge that faces it (play plane and foreground only)
  vec3 rimL = vec3(0.0);
  if (u_rimCol.a > 0.5 && !behind && !munlit) { rimL = rimLight(px, z); lit = rimAdd(lit, albedo, rimL); }
  // unlit: the albedo is the final tone (the grade undone); nothing above reaches it
  if (munlit) lit = srgbToLinear(clamp((alb.rgb - 0.5) * u_unlit.x + 0.5, 0.0, 1.0)) * u_unlit.yzw;
  // the line is never dithered (a seam between two palette entries would dot it)
  bool rimLine = u_rimK.z > 0.5 && max(max(rimL.r, rimL.g), rimL.b) > 0.0;

  // ---- depth fog (never on the play plane)
  float d = clamp((z - u_fog.y) / max(1.0 - u_fog.y, 1e-3), 0.0, 1.0);
  float f = behind ? 1.0 - exp(-2.0 * u_fog.x * d * d) : 0.0;
  // a background band's own fog (env.fog.layers): its density on the same curve, or its share outright
  bool fogBand = behind && z > Z_BG_START;
  if (fogBand && u_fogLK[li].x > 0.5) f = u_fogLK[li].x > 1.5 ? u_fogLK[li].y : 1.0 - exp(-2.0 * u_fogLK[li].y * d * d);
  // height: at the pixel's home world y when rigid (the world row it sits behind when it crosses the centre)
  if (u_fog.z != 0.0) f *= exp(-u_fog.z * max((u_fog2.x - (rigid ? hv.y + homeCam.y : world.y)) * u_fog2.y, 0.0));
  if (u_fog.w > 0.0 && f > 0.0) {
    // the pixel's own layer space: mist bands move with the layer they fog, not with the play plane
    vec2 wp = rigid ? floor(lp * 0.5) : floor(((gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z))) * 0.5);   // 2×2 layer blocks
    // rigid background: the mist does not drift (a drifting quantised field re-forms its bands)
    float t = rigid ? 0.0 : (u_far.z > 0.0 ? floor(u_time * u_far.z) / u_far.z : u_time) * u_fog2.w;
    float mn = 0.65 * vnoise(wp * (2.0 * u_fog2.z) + vec2(t, t * 0.31) * u_fog2.z)
             + 0.35 * vnoise(wp * (5.4 * u_fog2.z) - vec2(t * 1.7, t * 0.2) * u_fog2.z + 17.0);
    mn = floor(mn * 6.0 + 0.5) / 6.0;                       // quantised → flat pixel-art bands
    f = clamp(f * (1.0 + u_fog.w * (mn * 2.0 - 1.0) * 2.0), 0.0, 1.0);
  }
  if (u_toe2.z > 0.0 && behind) f *= 1.0 - clamp(aux.g * 4.0 * u_toe2.z, 0.0, 1.0);   // a far emitter's own glow reaches through the haze
  // fog.keepShade: a px in baked key shade takes less of the haze (the dark end of a far plane survives a day haze)
  if (u_misc.w > 0.0 && shade > 0.0) f *= 1.0 - u_misc.w * shade;
  vec3 fogCol = mix(u_fogNear, u_fogFar, d);
  if (fogBand && u_fogL[li].a > 0.5) fogCol = u_fogL[li].rgb;
  // fog.hue: the haze takes on the material's own hue (its luma unchanged), so a warm far mass in bright daylight stays
  // warm and lighter instead of going to the fog's grey
  if (u_far2.w > 0.0 && f > 0.0) fogCol *= mix(vec3(1.0), clamp(albedo / max(luma(albedo), 1.0e-3), vec3(0.0), vec3(2.5)), u_far2.w);
  vec3 c = mix(lit, fogCol, f);
  // fog.form: the fog veils the body but keeps this share of the key's modelling (lit ledges, shaded flanks) — a
  // function of the pixel's own normal and depth, so it stays rigid
  if (u_far.w > 0.0 && f > 0.0 && !munlit) c = max(c + albedo * sunMod * (f * u_far.w), vec3(0.0));

  // ---- shafts live between zNear..zFar: the play plane occludes them, far layers are washed
  vec3 air = shafts * smoothstep(u_shaft.x, u_shaft.y, z);
  if (u_areaCount > 0 && z >= Z_AIR) air += areaGlow(lp, cls, min(albedo * 4.0, vec3(2.0)), areaBand(z, zb));
  // sun.farShadowAir: shafts and sun pools do not undo a baked shade
  if (u_misc.z < 1.0 && shade > 0.0) air *= mix(1.0, u_misc.z, shade);
  c += air;

  if (u_mode == 1) c = fogCol * f;
  else if (u_mode == 2) c = L + ptL + rimL;
  else if (u_mode == 3) c = air;
  // a = 1 where a point light lights the surface: the grade pass does not dither there
  o = vec4(c, rimLine || max(max(ptL.r, ptL.g), ptL.b) > 0.02 ? 1.0 : 0.0);
  if (munlit) o.a = 2.0;                                    // a fixed tone: the grade adds no bloom and no dither
}
`,We=Object.freeze({normal:0,fog:1,light:2,haze:3}),Ge=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Ke=e=>e<=0?0:e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;Object.freeze({plain:0,point:1,spark:2,glow:3});const qe=[`plain`,`point`,`spark`,`glow`],Je=.25;function Ye(e,t,n){let r=n.width,i=n.height,a={...g(e,t),filter:e.NEAREST},o=m(e,{width:r,height:i,attachments:[a]}),l=m(e,{width:r,height:i,attachments:[a]}),u=c(e,s,Ue,`composite`),d=u.loc;e.useProgram(u.program),e.uniform1i(d.u_albedo,0),e.uniform1i(d.u_aux,1),e.uniform1i(d.u_sunTex,2),e.uniform1i(d.u_giTex,3),e.uniform1i(d.u_shaftsTex,4),e.uniform1i(d.u_giDir,5),e.uniform1i(d.u_scene,6),e.uniform1i(d.u_darkMap,7),e.uniform1i(d.u_mat,8),e.uniform1i(d.u_matTab,9);let f=/* @__PURE__ */ new Uint8Array(256),h=/* @__PURE__ */ new Float32Array(4),_=/* @__PURE__ */ new Float32Array(4),v=p(e,{width:32,height:2,data:D(f)}),y=T(),b=()=>{let t=T();t!==y&&(y=t,e.bindTexture(e.TEXTURE_2D,v),e.texSubImage2D(e.TEXTURE_2D,0,0,0,32,2,e.RGBA,e.UNSIGNED_BYTE,D(f)))};e.uniform2f(d.u_invBuf,1/r,1/i);let x=/* @__PURE__ */ new Float32Array(4),S=/* @__PURE__ */ new Float32Array(4),C=/* @__PURE__ */ new Float32Array(4),w=/* @__PURE__ */ new Float32Array(64),E=/* @__PURE__ */ new Float32Array(64),O=/* @__PURE__ */ new Float32Array(64),k=/* @__PURE__ */ new Float32Array(16),A=/* @__PURE__ */ new Float32Array(64),j=/* @__PURE__ */ new Float32Array(64),M=/* @__PURE__ */ new Float32Array(256),N=/* @__PURE__ */ new Float32Array(256),P=/* @__PURE__ */ new Float32Array(256),F=/* @__PURE__ */ new Float32Array(48),I=/* @__PURE__ */ new Float32Array(48),L=/* @__PURE__ */ new Float32Array(48),R=(/* @__PURE__ */ new Int32Array(48)).fill(-1e9),ee=0,z=NaN,B=null,V=!0;function te(e,t,n,r){let i=-1,a=0,o=-1,s=576;for(let r=0;r<48;r++){if(ee-R[r]>30){i<0&&(i=r);continue}let c=F[r]-e,l=I[r]-t,u=c*c+l*l;if(u<4)return R[r]!==ee&&(L[r]=Math.min(1,L[r]+n),R[r]=ee,F[r]=e,I[r]=t),L[r];R[r]!==ee&&u<s&&(s=u,o=r),R[r]<R[a]&&(a=r)}if(r)return-1;if(o>=0)return L[o]=Math.min(1,L[o]+n),R[o]=ee,F[o]=e,I[o]=t,L[o];if(i<0&&R[a]===ee)return 1;let c=i>=0?i:a;return F[c]=e,I[c]=t,L[c]=V||n>=1?1:Math.min(1,n),R[c]=ee,L[c]}let H={candidates:0,used:0,budget:12,slots:16,dropped:0,droppedIdx:/* @__PURE__ */ new Int16Array(64),overCap:0},ne=/* @__PURE__ */ new Int16Array(64),U=/* @__PURE__ */ new Float32Array(64),W=/* @__PURE__ */ new Set,G=/* @__PURE__ */ new Float32Array(64),re=0,K=e=>e.name||`${qe[e.kind]||`plain`} at view ${Math.round(e.x-1)},${Math.round(e.y-1)}`;function ie(e,t,n,r){if(W.size>96)return;let i=[],a=0;for(let n=0;n<2;n++)for(let r=0;r<t;r++){let t=e[H.droppedIdx[r]];if(!t.name!=(n===1))continue;let o=K(t);W.has(o)||(W.add(o),a++,i.length<4&&i.push(`"${o}" ${Math.round(G[r]*100)} %`))}a!==0&&console.warn(`[renderer] light budget: ${n} analytic lights reach the view and ${r} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${i.join(`, `)}${a>i.length?`, +${a-i.length} more`:``}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max 16). stats.lightBudget lists them.`)}let ae=/* @__PURE__ */ new Float32Array(3),q=/* @__PURE__ */ new Float32Array(4),oe=/* @__PURE__ */ new Int32Array(16),se=(/* @__PURE__ */ new Float32Array(8)).fill(-10),ce=(/* @__PURE__ */ new Float32Array(16)).fill(1),le=/* @__PURE__ */ new Float32Array(2),ue=new Float32Array([1,1]),de={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.LINEAR},fe=p(e,{width:1,height:1,data:new Uint8Array([255]),...de}),pe=null,me=0,he=0,ge=-1,_e=/* @__PURE__ */ new Float32Array(4),ve=/* @__PURE__ */ new Float32Array(4),ye={tex:fe,u:_e,rect:ve};function be(t){let n=t.darkMap;return!n||!n.on||!n.data||!(n.cols>0&&n.rows>0)||n.data.length<n.cols*n.rows?!1:(n.version===ge&&pe||(e.activeTexture(e.TEXTURE7),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!pe||n.cols!==me||n.rows!==he?(pe&&e.deleteTexture(pe),pe=p(e,{width:n.cols,height:n.rows,data:n.data,...de}),me=n.cols,he=n.rows):(e.bindTexture(e.TEXTURE_2D,pe),e.texSubImage2D(e.TEXTURE_2D,0,0,0,me,he,e.RED,e.UNSIGNED_BYTE,n.data)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),ge=n.version),!0)}let xe=/* @__PURE__ */ new Float32Array(4),Se=/* @__PURE__ */ new Float32Array(4),Ce=/* @__PURE__ */ new Float32Array(4),we=/* @__PURE__ */ new Float32Array(4),Te=/* @__PURE__ */ new Float32Array(4),Ee=/* @__PURE__ */ new Float32Array(12),De=Ee,Oe=Ee.subarray(0,4),ke=Ee.subarray(4,8),Ae=Ee.subarray(8,12);function je(e){let t=e.ctx,n=t&&t.lights,a=e.pt;if(!n||!t.scene||a[0]<=0)return 0;let o=a[1],s=a[2],c=e.ptBreath[0],l=e.ptBreath[1],u=e.camI[0],d=e.camI[1],f=e.pool,p=e.ptTint,m=a[3]>=1?Math.min(16,a[3]):12,h=e.time[0],g=h>z?(h-z)*60:h===z?0:1e6,_=e.ptArrive>=0?e.ptArrive:9,v=_>0?g/_:1;t.env!==B&&(B=t.env,V=!0,R.fill(-1e9)),ee++,z=h;for(let e=0;e<n.length;e++){let t=n[e];t.kind===1&&t.intensity>0&&t.radius>0&&te(t.x+u,t.y+d,v,!0)}t.pointRampFrame=t.frame;let y=0,b=0;for(let t=0;t<n.length;t++){let a=n[t];if(!(a.intensity>0)||!(a.radius>0)||a.kind!==1&&a.kind!==2&&a.kind!==3&&!(f[0]>0&&a.intensity>=f[2]&&a.radius>=24))continue;let m=a.intensity,h=a.radius,g=1;if(a.kind===1){let e=te(a.x+u,a.y+d,v,!1),t=e*e*(3-2*e);a.ramp=t,m*=t,c>0&&(m*=1+c*Math.sin(l+(a.x+u)*.731+(a.y+d)*.377))}if(a.kind===2){let t=e.spark;if(m=t[0]*Math.min(1.6,Math.max(a.intensity,t[2]*Math.min(1,a.intensity*10))),!(m>.004))continue;h=a.radius*t[1],g=-1}else if(a.kind===3){if(m=a.intensity*e.glowL[0],h=a.radius*e.glowL[1],g=.001,!(m>.004))continue}else if(a.kind!==1&&(m=f[0]*Math.min(1.5,a.intensity),h=a.radius*f[1],g=0,!(m>.004)))continue;let _=h*s;if(a.x<-_||a.y<-_||a.x>r+_||a.y>i+_)continue;if(y>=64){b++;continue}let x=a.x-r*.5,S=a.y-i*.5;A[y]=Math.sqrt(x*x+S*S)-h+(a.kind===2?-4096:a.kind===1?0:a.kind===3?2048:4096)+(a.important?-8192:0),ne[y]=t;let C=Math.min(a.x+_,r+_-a.x),w=Math.min(a.y+_,i+_-a.y);U[y]=Math.min(1,Math.min(C,w)/Math.max(48,_*.5)),j[y]=U[y]*(a.kind===1?Math.min(1,a.intensity*2):1);let T=y*4,E=e.ptColor[3]>.5&&(a.kind===1||a.kind===2||a.kind!==3&&!(f[3]>.5))?e.ptColor:a.color;M[T]=a.x,M[T+1]=a.y,M[T+2]=Math.max(1,h*o),M[T+3]=_;let D=a.aspect;P[T]=D>0?D:1,P[T+1]=+!!a.soft,P[T+2]=0,P[T+3]=0,N[T]=E[0]*m*p[0],N[T+1]=E[1]*m*p[1],N[T+2]=E[2]*m*p[2],N[T+3]=g,y++}let x=y>m,S=0,C=0;for(let e=0;e<y;e++){let t=1,n=A[e];if(x){let r=0;for(let t=0;t<y;t++){if(t===e)continue;let i=(n-A[t])*(1/96)+.5;i>0&&(r+=j[t]*(i<1?i:1))}if(t=m-r,t<Je&&U[e]>=1&&(G[C]=Math.max(0,t),H.droppedIdx[C++]=ne[e]),!(t>.004))continue;t>1&&(t=1)}let r=S<16?S:15;if(S>=16&&n>=k[r]){x&&t<Je||(G[C]=0,H.droppedIdx[C++]=ne[e]);continue}for(;r>0&&k[r-1]>n;){k[r]=k[r-1];for(let e=0;e<4;e++)w[r*4+e]=w[(r-1)*4+e],E[r*4+e]=E[(r-1)*4+e],O[r*4+e]=O[(r-1)*4+e];r--}k[r]=n;let i=r*4,a=e*4;w[i]=M[a],w[i+1]=M[a+1],w[i+2]=M[a+2],w[i+3]=M[a+3],E[i]=N[a]*t,E[i+1]=N[a+1]*t,E[i+2]=N[a+2]*t,E[i+3]=N[a+3],O[i]=P[a],O[i+1]=P[a+1],O[i+2]=P[a+2],O[i+3]=P[a+3],S<16&&S++}V=!1,H.candidates=y,H.used=S,H.dropped=C,H.overCap=b;let T=0;for(let e=0;e<C;e++){let t=n[H.droppedIdx[e]];T=Math.imul(T^H.droppedIdx[e]+1,16777619),T=Math.imul(T^Math.round(t.x),16777619),T=Math.imul(T^Math.round(t.y),16777619)}return C>0&&T!==re&&ie(n,C,y,m),re=T,b>0&&!W.has(`#over`)&&(W.add(`#over`),console.warn(`[renderer] light budget: more than 64 analytic lights reach the view; ${b} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),S}return{target:o,scratch:l,pointStats:H,get texture(){return o.tex[0]},get dark(){return ye.tex=_e[3]>.5&&pe?pe:fe,ye},get materials(){return e.activeTexture(e.TEXTURE9),b(),e.activeTexture(e.TEXTURE0),v},render(t,n,a=0,s=o){s.bind(),e.disable(e.BLEND),e.useProgram(u.program);let c=je(n);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.gAlbedo),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,t.gAux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,t.sun),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,t.gi),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.shafts),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.giDir||t.gi),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,c>0?n.ctx.scene:t.gAlbedo);let l=n.darkU[3]>.5&&be(n);e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,l&&pe?pe:fe);let f=t.gMat;e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,f||fe),e.activeTexture(e.TEXTURE9),b(),e.bindTexture(e.TEXTURE_2D,v);let p=n.matK;h[0]=f&&t.matOn?1:0,h[1]=p?p[1]:.6,h[2]=p?p[2]:.3,h[3]=p?p[3]:0,e.uniform4fv(d.u_matK,h);{let t=n.grade,r=n.tint,i=Math.max(.001,t[0]);_[0]=1/Math.max(.001,t[1]),_[1]=1/(i*Math.max(.001,r[0])),_[2]=1/(i*Math.max(.001,r[1])),_[3]=1/(i*Math.max(.001,r[2])),e.uniform4fv(d.u_unlit,_)}if(l){let t=n.darkMap,r=t.tile>0?t.tile:8;_e[0]=n.darkU[0],_e[1]=n.darkU[1],_e[2]=n.darkU[2],_e[3]=1,ve[0]=t.x,ve[1]=t.y,ve[2]=1/(t.cols*r),ve[3]=1/(t.rows*r),e.uniform4fv(d.u_darkRect,ve),e.uniform3fv(d.u_giSky,n.giSkyL)}else _e[0]=0,_e[1]=0,_e[2]=1,_e[3]=0;e.uniform4fv(d.u_dark,_e),e.uniform4fv(d.u_ptDith,n.ptDith),e.uniform4fv(d.u_ptW,n.ptW),e.uniform4fv(d.u_poolQ,n.poolQ),e.uniform4fv(d.u_toe2,n.toe2),e.uniform4fv(d.u_ambL,n.ambL),e.uniform4fv(d.u_warm,n.warm);let m=n.skyLv;if(m[0]>.5){let t=r-2,a=i-2,o=(m[2]>0?m[2]:n.skyGlow[2])*a;xe[0]=n.skyTop[0],xe[1]=n.skyTop[1],xe[2]=n.skyTop[2],xe[3]=m[0],Se[0]=n.skyBottom[0],Se[1]=n.skyBottom[1],Se[2]=n.skyBottom[2],Se[3]=m[1],Ce[0]=n.skyGlowColor[0],Ce[1]=n.skyGlowColor[1],Ce[2]=n.skyGlowColor[2],Ce[3]=m[3],we[0]=n.skyGlow[0]*t,we[1]=n.skyGlow[1]*a,we[2]=1/Math.max(1,n.skyGlow[2]*a),we[3]=1/Math.max(1,o),Te[0]=n.skyGlowPar||0,Te[1]=n.skyGlowParY||0,Te[2]=a,Te[3]=0,e.uniform4fv(d.u_skyB,Se),e.uniform4fv(d.u_skyG,Ce),e.uniform4fv(d.u_skyP,we),e.uniform4fv(d.u_skyQ,Te),m[3]>.5&&e.uniform3fv(d.u_skyRamp,n.skyRamp)}else xe[3]=0;e.uniform4fv(d.u_skyA,xe),e.uniform2f(d.u_camera,n.camI[0],n.camI[1]);let g=n.cls;g?(e.uniform1fv(d.u_clsZ,g.z),e.uniform1i(d.u_clsWorld,g.world),e.uniform1i(d.u_clsSky,g.sky),e.uniform1i(d.u_clsCount,g.count),e.uniform2iv(d.u_clsScroll,g.scroll),e.uniform2fv(d.u_clsPar,g.par),e.uniform2fv(d.u_camRange,g.camRange),e.uniform2fv(d.u_farPar,g.farPar)):(e.uniform1fv(d.u_clsZ,se),e.uniform1i(d.u_clsWorld,0),e.uniform1i(d.u_clsSky,-1),e.uniform1i(d.u_clsCount,1),oe[0]=n.camI[0]-1,oe[1]=n.camI[1]-1,e.uniform2iv(d.u_clsScroll,oe),e.uniform2fv(d.u_clsPar,ce),e.uniform2fv(d.u_camRange,le),e.uniform2fv(d.u_farPar,ue));let y=!!t.frozen&&!!g&&n.frz[2]>.5;q[0]=y?n.frz[0]:0,q[1]=y?n.frz[1]:0,q[2]=+!!y,q[3]=0,e.uniform4fv(d.u_frz,q),y&&e.uniform4fv(d.u_frzBand,n.frzBand),e.uniform1i(d.u_frzCls,y&&n.frzOverlay&&g.far>=0?g.far:-1),e.uniform4fv(d.u_giFar,n.giFar),e.uniform3fv(d.u_ambNear,l?n.ambNear0:n.ambNear),e.uniform3fv(d.u_ambFar,l?n.ambFar0:n.ambFar),e.uniform3fv(d.u_sunColor,l?n.sunColor0:n.sunColor),e.uniform3fv(d.u_ambNearF,n.farAmbNear),e.uniform3fv(d.u_ambFarF,n.farAmbFar),e.uniform3fv(d.u_sunColorF,n.farSun),e.uniform4fv(d.u_sun,n.sun),x[0]=n.gi[0],x[1]=n.gi[1],x[2]=n.gi[2],x[3]=t.giDir?n.gi[3]:0,e.uniform4fv(d.u_gi,x),e.uniform4fv(d.u_light,n.light),e.uniform3fv(d.u_fogNear,n.fogNear),e.uniform3fv(d.u_fogFar,n.fogFar),e.uniform4fv(d.u_fog,n.fog),S[0]=n.fog2[0]===n.fog2[0]?n.fog2[0]:n.camI[1]+(i-2),S[1]=n.fog2[1],S[2]=n.fog2[2],S[3]=n.fog2[3],e.uniform4fv(d.u_fog2,S),e.uniform3fv(d.u_shaft,n.shaft),e.uniform4fv(d.u_shaftCol,n.shaftCol),e.uniform4fv(d.u_shaftQ,n.shaftQ),e.uniform4fv(d.u_far,n.far),e.uniform4fv(d.u_far2,n.far2),e.uniform4fv(d.u_misc,n.misc);let T=y?n.frzBeam:n.ctx&&n.ctx.shaftBeam;T&&T[0]>.5?(De[0]=T[1],De[1]=T[2],De[2]=T[3],De[3]=T[4],De[4]=T[5],De[5]=T[6],De[6]=T[7],De[7]=T[8],De[8]=T[9],De[9]=T[10],De[10]=T[11],De[11]=T[12]):De[0]=0,e.uniform4fv(d.u_beamA,Oe),e.uniform4fv(d.u_beamB,ke),e.uniform4fv(d.u_beamC,Ae);let D=n.frame;if(D[3]>0){let e=n.grade,t=n.tint,r=Math.max(.001,e[1]),i=Math.max(.001,e[0]);for(let e=0;e<3;e++){let n=(Ke(D[e])-.5)/r+.5;C[e]=Ge(Math.min(1,Math.max(0,n)))/(i*Math.max(.001,t[e]))}C[3]=D[3]}else C[3]=0;e.uniform4fv(d.u_frame,C),e.uniform1i(d.u_ptCount,c),e.uniform4fv(d.u_actor,n.actor),e.uniform4fv(d.u_toe,n.toe);let k=Math.min(8,n.areaCount|0);if(e.uniform1i(d.u_areaCount,k),k>0&&(e.uniform4fv(d.u_area,n.area),e.uniform4fv(d.u_areaCol,n.areaCol),e.uniform4fv(d.u_areaK,n.areaK),e.uniform3fv(d.u_areaLv,n.areaLv)),e.uniform4fv(d.u_rimCol,n.rimCol),n.rimCol[3]>.5&&(e.uniform4fv(d.u_rim,n.rim),e.uniform4fv(d.u_rimK,n.rimK),e.uniform4fv(d.u_rimP,n.rimP)),e.uniform4fv(d.u_fogL,n.fogL),e.uniform4fv(d.u_fogLK,n.fogLK),c>0){e.uniform4fv(d.u_ptPos,w),e.uniform4fv(d.u_ptCol,E),e.uniform4fv(d.u_ptExt,O),e.uniform3fv(d.u_ptT,n.ptT);let t=n.ptV,r=n.pt[0];ae[0]=t[0]*r,ae[1]=t[1]*r,ae[2]=t[2]*r,e.uniform3fv(d.u_ptV,ae),e.uniform4fv(d.u_ptOpt,n.ptOpt),e.uniform4fv(d.u_ptQ,n.ptQ),e.uniform3fv(d.u_ptNear,n.ptNear),e.uniform2fv(d.u_ptN,n.ptN)}return e.uniform1f(d.u_giRange,t.giRange|0),e.uniform1i(d.u_mode,a),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),s.tex[0]},dispose(){o.dispose(),l.dispose(),pe&&e.deleteTexture(pe),e.deleteTexture(fe),e.deleteTexture(v),e.deleteProgram(u.program)}}}const Xe=`${I}
${R}
${B}
${ee}
${z}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_g2;
flat in vec4 v_g3;
flat in vec4 v_g4;
flat in vec4 v_g5;
flat in vec4 v_color;
flat in ivec4 v_flags;
uniform sampler2D u_aux;
uniform sampler2D u_mat;      // gMat: r = material id
uniform sampler2D u_matTab;   // the material table (a = reflect)
uniform sampler2D u_sun;
uniform sampler2D u_giTex;
uniform vec2 u_invBuf;
uniform vec3 u_ambient;
uniform vec3 u_sunColor;
uniform vec4 u_gi;          // x = GI intensity
uniform float u_giRange;    // > 0: u_giTex is RGBA8 sqrt-encoded (rgb·rgb·range)
uniform sampler2D u_darkMap; // the composite's darkness map (world space; see composite.glsl.js DARKNESS)
uniform vec4 u_darkRect;    // xy = world px of the map's top-left, zw = 1 / map size in px
uniform vec4 u_dark;        // x = env.dark, y = darkAmbient, w = 1 when a map is on
uniform vec2 u_origin;      // world px of buffer px (0, 0) (shared with the vertex shader)
uniform vec2 u_camF;        // the frame's float camera (layer anchoring: floor(camF · parallax), as the G-buffer does)
uniform sampler2D u_scene;  // the frame before this pass (blend 'mix', shimmer); a 1×1 stand-in when nothing reads it
out vec4 o;

// linear rgb ↔ Oklab (blend 'mix'). The matrices are Björn Ottosson's Oklab (published as public domain / MIT).
vec3 toOklab(vec3 c) {
  c = max(c, vec3(0.0));
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(l, 1.0 / 3.0); m = pow(m, 1.0 / 3.0); s = pow(s, 1.0 / 3.0);
  return vec3(0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
              1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
              0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 fromOklab(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return max(vec3(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                  -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                  -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s), vec3(0.0));
}
// caustic: F2 − F1 and F3 − F1 of a cellular field whose feature points circle (radius 0.3 cell) with phase; causticAt
// samples it at layer px lp (warped by a coarse noise so the net is organic)
vec2 causticF(vec2 u, float phase, int seed) {
  vec2 i = floor(u);
  float f1 = 9.0, f2 = 9.0, f3 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    float h1 = hash21(c + ivec2(seed * 31, 0)), h2 = hash21(c + ivec2(0, seed * 31 + 7919));
    float ang = 6.2831853 * (phase + h1);
    vec2 q = vec2(c) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(ang), sin(ang + 6.2831853 * h2));
    float d = length(q - u);
    if (d < f1) { f3 = f2; f2 = f1; f1 = d; } else if (d < f2) { f3 = f2; f2 = d; } else if (d < f3) f3 = d;
  }
  return vec2(f2 - f1, f3 - f1);
}

// value noise whose lattice repeats every w cells in x and y (w = 0: no repeat) — a drift of w cells is seamless
float vnoiseW(vec2 p, float w) {
  vec2 i = floor(p), f = p - i, j = i + 1.0;
  f = f * f * (3.0 - 2.0 * f);
  if (w > 0.5) { i -= w * floor(i / w); j -= w * floor(j / w); }   // float mod: defined for negative cells too
  ivec2 i0 = ivec2(i), i1 = ivec2(j);
  float a = hash21(i0), b = hash21(ivec2(i1.x, i0.y)), c = hash21(ivec2(i0.x, i1.y)), d = hash21(i1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 causticAt(vec2 lp, vec2 cell, float phase, int seed) {
  vec2 u = lp / cell;
  u += (vec2(vnoiseW(lp / (cell * 2.7), 0.0), vnoiseW(lp / (cell * 2.7) + 19.7, 0.0)) - 0.5) * 0.7;
  return causticF(u, phase, seed);
}
// world px of buffer px → the px of a layer with parallax par (the layer's own position: rigid under camera moves)
vec2 layerPx(vec2 p, float par) {
  vec2 w = u_origin + floor(p);
  return w - (u_origin + 1.0) + floor(u_camF * par);
}
// veil shape: 1 inside … 0 outside, edge (share of the radius) wide; fade = thinning along a plume (0 elsewhere)
float veilShape(vec2 p, out float along) {
  along = 0.0;
  float e;
  if (v_flags.x == 9) {
    vec2 a = v_g0.xy, ax = v_g0.zw - a;
    float l2 = max(dot(ax, ax), 1e-4), len = sqrt(l2);
    vec2 q = p - a, nrm = vec2(-ax.y, ax.x) / len;
    float s = dot(q, ax) / l2, sc = clamp(s, 0.0, 1.0);
    float r = max(mix(v_g4.x, v_g4.y, sc), 0.5);
    float dp = abs(dot(q, nrm) - v_g4.z * sc * sc) / r;
    float da = s < 0.0 ? -s * len / max(v_g4.x, 0.5) : s > 1.0 ? (s - 1.0) * len / max(v_g4.y, 0.5) : 0.0;
    e = (1.0 - length(vec2(dp, da))) / max(v_g3.x, 1e-3);
    along = sc * v_g4.w;
  } else {
    if (v_flags.x == 7) {
      // box: a rim of the same thickness on every side (edge × the smaller half size), so a long bank fades only at
      // its ends, not across its whole length
      vec2 d = v_g0.zw - abs(p - v_g0.xy);
      e = min(d.x, d.y) / max(v_g3.x * min(v_g0.z, v_g0.w), 1e-3);
    } else {
      vec2 q = (p - v_g0.xy) / max(v_g0.zw, vec2(1e-3));
      e = (1.0 - length(q)) / max(v_g3.x, 1e-3);
    }
  }
  return clamp(e, 0.0, 1.0);
}
// veil density at buffer px p / layer px lp — 0..1
float veilDensity(vec2 p, vec2 lp) {
  float along;
  float sh = veilShape(p, along);
  if (sh <= 0.0) return 0.0;
  vec2 u = lp + v_g1.zw;
  float w = floor(v_g2.z / 16.0);
  if (v_g5.w != 0.0) { float cs = cos(v_g5.w), sn = sin(v_g5.w); u = vec2(cs * u.x - sn * u.y, sn * u.x + cs * u.y); w = 0.0; }
  u /= max(v_g2.xy, vec2(1.0));
  float n = vnoiseW(u, w) * 0.55 + vnoiseW(u * 2.0 + 17.3, w * 2.0) * 0.3 + vnoiseW(u * 4.0 + 41.7, w * 4.0) * 0.15;
  n = smoothstep(0.22, 0.78, n);                     // full contrast: the noise really carves
  float g = v_g2.w;
  // grain 0: the shape alone; 1: noise carves holes in the body and breaks the rim
  float dn = clamp(sh * (1.0 + 0.5 * g) - g * (1.0 - n) * 0.9 - along, 0.0, 1.0);
  // core: a solid body inside the rim (full where sh = 1); its border (sh ≈ 0.4–0.85) wobbles with the noise, never a
  // ruled inset line
  if (v_g5.y > 0.0) dn = max(dn, v_g5.y * clamp((sh - 0.62 + 0.45 * (n - 0.5)) / 0.12, 0.0, 1.0) * (1.0 - along));
  return dn;
}

void main() {
  vec2 p = gl_FragCoord.xy;
  int type = v_flags.x;
  float a = v_color.a;
  float shadeMul = 1.0;
  if (type == 10) {
    // SHIMMER: whole-px sideways shift of the frame, rows anchored to the layer
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g2.w);
    float rowH = max(v_g2.x, 1.0);
    int row = int(floor(lp.y / rowH)), sd = int(v_g1.w);
    float h0 = hash21(ivec2(row, sd + 3));
    float seg = v_g2.y > 0.5 ? floor((lp.x + h0 * v_g2.y) / v_g2.y) : 0.0;
    float h1 = hash21(ivec2(row, int(seg) * 13 + sd)), h2 = hash21(ivec2(int(seg) * 7 + sd, row + 911));
    float w = 0.65 * sin(6.2831853 * (v_g1.z + h1)) + 0.35 * sin(6.2831853 * (2.0 * v_g1.z + h2));
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.z * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float dx = floor(v_g1.x * rim * w + 0.5);
    if (abs(dx) < 0.5) discard;
    ivec2 px = ivec2(p), src = px + ivec2(int(dx), 0);
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.x >= bs.x) discard;
    if (v_flags.w > 0) {
      float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5), zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
      if ((zb > 0.5 && zb < float(v_flags.w) - 0.5) || (zs > 0.5 && zs < float(v_flags.w) - 0.5)) discard;
    }
    o = vec4(texelFetch(u_scene, src, 0).rgb, 1.0);
    return;
  }
  vec3 mirrorC = vec3(1.0);
  if (type == 12) {
    // MIRROR: the frame above the waterline, flipped into the band below it, broken into rows
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    // q = (along the line, across it): the line runs along x (axis y) or along y (axis x)
    bool ax = v_g3.z > 0.5;
    vec2 q = ax ? p.yx : p.xy;
    vec2 lo = ax ? v_g0.yx : v_g0.xy, hi2 = ax ? v_g0.wz : v_g0.zw;
    float wl = floor(v_g1.x + 0.5) - (ax ? u_origin.x : u_origin.y);   // the mirror line in buffer rows (columns)
    // the rect lies past the line (below a floor line, right of a pane's edge) or wholly before it: it shows the other
    // side. A rect that STRADDLES the line counts as past it (its rows before the line draw nothing)
    bool past = hi2.y > wl;
    float d = past ? floor(q.y) - wl : wl - 1.0 - floor(q.y);
    if (d < 0.0) discard;
    float rowH = max(v_g2.x, 1.0), row = floor(d / rowH);
    float t = clamp(d / max(v_g4.z > 0.5 ? v_g4.z : past ? hi2.y - max(lo.y, wl) : min(hi2.y, wl) - lo.y, 1.0), 0.0, 1.0);
    ivec2 key = ivec2(int(row) + int(floor(v_g1.z)) * 7919, int(v_g1.w) + 5003);
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.z * t) discard;                                      // dropped rows show the surface as it is
    float dx = floor((h2 * 2.0 - 1.0) * v_g2.y * (0.3 + 0.7 * t) + 0.5) + v_g3.w;
    float al = floor(q.x) + dx;
    if (v_g4.y > 1.5) { float sm = max(floor(v_g4.y * t + 0.5), 1.0); al = floor(al / sm) * sm + floor(sm * 0.5); }
    float off = floor(d * max(v_g2.w, 0.05));
    float ac = past ? wl - 1.0 - off : wl + off;
    ivec2 src = ax ? ivec2(int(ac), int(al)) : ivec2(int(al), int(ac));
    a *= 1.0 - clamp(v_g4.x, 0.0, 1.0) * t;
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.y < 0 || src.x >= bs.x || src.y >= bs.y) discard;
    float zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
    if (zs < 0.5) discard;                                             // nothing there to reflect
    if (v_g3.x > 0.5 || v_g3.y > 0.5) { if (zs < v_g3.x - 0.5 || zs > v_g3.y + 0.5) discard; }
    mirrorC = texelFetch(u_scene, src, 0).rgb;
  } else if (type == 0) {
    float d = length(p - v_g0.xy) / max(v_g0.z, 1e-3);
    if (d >= 1.0) discard;
    a *= pow(1.0 - d, v_g0.w);
  } else if (type == 1) {
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
  } else if (type == 2) {
    if (v_g1.x <= 0.0) {
      if (!thinLine(p, v_g0.xy, v_g0.zw, false)) discard;
    } else {
      vec2 pb = p + vec2(1.0 / 256.0, 1.0 / 512.0);
      vec2 ab = v_g0.zw - v_g0.xy, q = pb - v_g0.xy;
      float h = clamp(dot(q, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 e = q - ab * h;
      if (dot(e, e) > v_g1.x * v_g1.x) discard;
    }
  } else if (type == 5) {
    vec2 q = p - v_g0.xy;
    q.y /= max(v_g1.z, 1e-3);
    float d2 = dot(q, q), ri = max(v_g0.z - v_g0.w, 0.0);
    if (d2 > v_g0.z * v_g0.z || (ri > 0.0 && d2 <= ri * ri)) discard;
  } else if (type == 3) {
    vec2 q = p - v_g0.xy;
    if (dot(q, q) > v_g0.z * v_g0.z) discard;
  } else if (type == 6 || type == 7 || type == 9) {
    vec2 lp = layerPx(p, v_g3.y);
    float levels = max(mod(v_g2.z, 16.0), 1.0);
    float dn = veilDensity(p, lp);
    float th = bayer4(ivec2(lp)) - 0.5;
    float lv = clamp(floor(dn * levels + 0.5 + th * v_g3.w), 0.0, levels);
    if (lv < 0.5) discard;
    a *= lv / levels;
    if (v_g3.z != 0.0) {
      // lit side: the density falls toward the light → this px is on the edge that faces it
      vec2 L = vec2(cos(v_g1.x), sin(v_g1.x)) * max(2.0, min(v_g2.x, v_g2.y) * 0.35);
      float g = dn - veilDensity(p + L, lp + L);
      float side = clamp(floor(g * 4.0 + 0.5 + th * 0.6), -1.0, 1.0);
      shadeMul = 1.0 + v_g3.z * side;
    }
  } else if (type == 8) {
    float rowH = max(v_g2.w, 1.0);
    int sd = int(v_g1.x + 0.5);                          // 0 down, 1 right, 2 up, 3 left
    bool sideways = sd == 1 || sd == 3;
    float y = sd == 0 ? p.y - v_g0.y : sd == 2 ? v_g0.y - p.y : sd == 1 ? p.x - v_g0.x : v_g0.x - p.x;
    if (y < 0.0 || y >= v_g0.z) discard;
    float row = floor(y / rowH), t = (row * rowH) / max(v_g0.z, 1.0);   // 0 at the root … 1 at the tip
    ivec2 key = ivec2(int(row) + int(v_g1.w) * 7919, int(v_g1.z));
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.x * t) discard;                                     // breaks: more of them toward the tip
    float hw = max(0.5, v_g0.w * (1.0 - v_g2.z * t) * (0.6 + 0.8 * h2));
    float cx = (sideways ? v_g0.y : v_g0.x) + (h2 - 0.5) * 2.0 * v_g2.y * (0.3 + t);
    if (abs(floor(sideways ? p.y : p.x) + 0.5 - cx) > hw) discard;
    a *= 1.0 - 0.6 * t;
  } else if (type == 11) {
    // CAUSTIC: net lines + knots, broken by grain, thinned (dithered) by the rim and the top → bottom fade
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g3.z), cell = max(v_g2.xy, vec2(2.0));
    int sd = int(v_g1.w);
    // the field at this px and one px right / down: distance to a border in PX = value / gradient (any cell aspect)
    vec2 F = causticAt(lp, cell, v_g1.z, sd);
    vec2 Fx = causticAt(lp + vec2(1.0, 0.0), cell, v_g1.z, sd) - F, Fy = causticAt(lp + vec2(0.0, 1.0), cell, v_g1.z, sd) - F;
    float dl = F.x / max(length(vec2(Fx.x, Fy.x)), 1e-4), dk = F.y / max(length(vec2(Fx.y, Fy.y)), 1e-4);
    float wl = v_g1.x * 0.5;
    bool knot = dk < wl * 2.2;
    if (dl >= wl && !knot) discard;
    if (!knot && vnoiseW(lp / (cell * 1.3) + vec2(float(sd) * 3.1, 5.0), 0.0) < v_g2.z) discard;
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.w * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float ty = clamp((p.y - v_g0.y) / max(v_g0.w - v_g0.y, 1.0), 0.0, 1.0);
    float keep = rim * mix(v_g3.x, v_g3.y, ty);
    if (keep < 0.999 && keep <= vnoiseW(lp / (cell * 0.6) + 31.7, 0.0)) discard;   // whole stretches drop out
    a *= knot ? 1.0 : 0.55;
  }
  ivec2 px = ivec2(p);
  if (v_flags.w > 0 || v_g5.x > 0.5) {
    float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
    // hidden behind anything nearer in the G-buffer
    if (v_flags.w > 0 && zb > 0.5 && zb < float(v_flags.w) - 0.5) discard;
    // receiver band: only on px of that depth band (empty px never match)
    if (v_g5.x > 0.5) {
      float zn = floor(v_g5.x / 256.0), zf = v_g5.x - zn * 256.0;
      if (zb < 0.5 || zb < zn - 0.5 || zb > zf + 0.5) discard;
    }
  }
  if ((v_flags.z & 2) != 0) {
    // on material: only where the px's material reflects, by its reflect share
    int mid = int(texelFetch(u_mat, px, 0).r * 255.0 + 0.5);
    float rf = mid > 0 ? texelFetch(u_matTab, ivec2(mid, 0), 0).a : 0.0;
    if (rf <= 0.0) discard;
    a *= rf;
  }
  vec3 c = srgbToLinear(v_color.rgb) * v_g1.y * shadeMul * mirrorC;
  if ((v_flags.z & 1) != 0) {
    vec2 uv = p * u_invBuf;
    vec3 gi = textureLod(u_giTex, uv, 0.0).rgb;
    if (u_giRange > 0.0) gi = gi * gi * u_giRange;
    // the darkness of the PLACE dims the fill (darkAmbient share) and the key, as on the play plane
    float dk = u_dark.w > 0.5 ? u_dark.x * textureLod(u_darkMap, (u_origin + p - u_darkRect.xy) * u_darkRect.zw, 0.0).r : 0.0;
    c *= u_ambient * (1.0 - u_dark.y * dk) + u_sunColor * textureLod(u_sun, uv, 0.0).r * (1.0 - dk) + gi * u_gi.x;
  }
  if (v_flags.y == 2) {
    // 'mix': the hue-safe air mix over the frame copy (paint/air.js mixAir: the same numbers)
    vec3 B = toOklab(texelFetch(u_scene, px, 0).rgb), V = toOklab(c);
    float t = clamp(a, 0.0, 1.0), cb = length(B.yz), cv = length(V.yz);
    float cosd = cb > 0.02 && cv > 0.02 ? dot(B.yz, V.yz) / (cb * cv) : 1.0;
    float k = clamp(0.5 - cosd, 0.0, 1.0);
    vec2 ab = mix(mix(B.yz, V.yz, t), V.yz * (0.35 + 0.65 * t), k);
    o = vec4(fromOklab(vec3(mix(B.x, V.x, t), ab)), 1.0);
    return;
  }
  o = vec4(c * a, v_flags.y != 0 ? 0.0 : a * (1.0 - v_g5.z));
}
`,Ze=(e,t)=>{let n=t<=0?0:t>=1?255:t*255+.5|0;return(e>>16&255|e&65280|(e&255)<<16|n<<24)>>>0};var Qe=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*104),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=/* @__PURE__ */ new Float32Array(13),this._ss=/* @__PURE__ */ new Float32Array(5),this._hs=/* @__PURE__ */ new Float32Array(5),this._cs=/* @__PURE__ */ new Float32Array(10),this._ms=/* @__PURE__ */ new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let t=this._ss;t[0]=.6,t[1]=1,t[2]=.6,t[3]=1,t[4]=0;let n=this._hs;n[0]=1,n[1]=32,n[2]=.3,n[3]=1,n[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let i=this._ms;i[0]=1,i[1]=1,i[2]=.35,i[3]=1,i[4]=0,i[5]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=0,i[11]=0}mirrorStyle(e){let t=this._ms;if(e.row!==void 0&&(t[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(t[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(t[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(t[3]=Math.max(.05,e.stretch)),e.src!==void 0){let n=e.src;n&&n.length>=2?(t[4]=Math.max(1,j(Math.min(n[0],n[1]))),t[5]=Math.max(1,j(Math.max(n[0],n[1])))):(t[4]=0,t[5]=0)}return e.seed!==void 0&&(t[6]=e.seed|0),e.axis!==void 0&&(t[7]=+(e.axis===`x`)),e.dx!==void 0&&(t[8]=Math.round(e.dx)),e.fade!==void 0&&(t[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(t[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(t[11]=Math.max(0,e.depth)),this}mirror(e,t,n,r,i,a=0xffffff,o=1,s=0){if(!(n>0)||!(r>0)||!(o>0))return this;let c=this._ms,l=this._put(12,e,t,e+n,t+r,i,a,o,Math.floor(s),c[6]);if(l<0)return this;let u=this._f;return u[l+10]=c[0],u[l+11]=c[1],u[l+12]=c[2],u[l+13]=c[3],u[l+14]=c[4],u[l+15]=c[5],u[l+16]=c[7],u[l+17]=c[8],u[l+18]=c[9],u[l+19]=c[10],u[l+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let t=this._hs;return e.row!==void 0&&(t[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(t[1]=Math.max(0,e.cell)),e.edge!==void 0&&(t[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(t[3]=e.parallax),e.seed!==void 0&&(t[4]=e.seed|0),this}causticStyle(e){let t=this._cs;return e.cell!==void 0&&(typeof e.cell==`number`?(t[0]=e.cell,t[1]=e.cell):(t[0]=e.cell[0],t[1]=e.cell[1])),e.width!==void 0&&(t[2]=Math.max(.5,e.width)),e.grain!==void 0&&(t[3]=e.grain),e.edge!==void 0&&(t[4]=e.edge),e.fade!==void 0&&(t[5]=e.fade[0],t[6]=e.fade[1]),e.parallax!==void 0&&(t[7]=e.parallax),e.seed!==void 0&&(t[8]=e.seed|0),this}shimmer(e,t,n,r,i=1,a=0){if(!(n>0)||!(r>0)||!(i>=.5)||this.skipAir)return this;let o=this._put(10,e,t,e+n,t+r,i,0,1,a,this._hs[4]);if(o<0)return this;let s=this._f,c=this._hs;return s[o+10]=c[0],s[o+11]=c[1],s[o+12]=c[2],s[o+13]=c[3],this._readsScene=!0,this}caustic(e,t,n,r,i,a=1,o=0){if(!(n>0)||!(r>0)||!(a>0))return this;let s=this._cs,c=this._put(11,e,t,e+n,t+r,s[2],i,a,o,s[8]);if(c<0)return this;let l=this._f;return l[c+10]=s[0],l[c+11]=s[1],l[c+12]=s[3],l[c+13]=s[4],l[c+14]=s[5],l[c+15]=s[6],l[c+16]=s[7],this}veilStyle(e){let t=this._vs;return e.cell!==void 0&&(typeof e.cell==`number`?(t[0]=e.cell,t[1]=e.cell):(t[0]=e.cell[0],t[1]=e.cell[1])),e.levels!==void 0&&(t[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(t[3]=e.grain),e.edge!==void 0&&(t[4]=e.edge),e.parallax!==void 0&&(t[5]=e.parallax),e.shade!==void 0&&(t[6]=e.shade),e.dither!==void 0&&(t[7]=e.dither),e.light!==void 0&&(t[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(t[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(t[10]=e.seed|0),e.core!==void 0&&(t[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(t[12]=e.turn===`axis`?NaN:+e.turn||0),this}streakStyle(e){let t=this._ss;return e.gap!==void 0&&(t[0]=e.gap),e.jitter!==void 0&&(t[1]=e.jitter),e.taper!==void 0&&(t[2]=e.taper),e.row!==void 0&&(t[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(t[4]=e.dir===`right`?1:e.dir===`up`?2:e.dir===`left`?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let t=e.on;this._on=t&&t.length>=2?Math.max(1,j(Math.min(t[0],t[1])))*256+Math.max(1,j(Math.max(t[0],t[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let t=this._flags;return e.blend!==void 0&&(t=t&-65281|(e.blend===`add`?256:e.blend===`mix`?512:0)),e.lit!==void 0&&(t=t&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(t=t&-131073|(e.onMat?131072:0)),e.z!==void 0&&(t=t&0xffffff|(e.z>0?j(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=t>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,t=new ArrayBuffer(e*104);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e}return this.count++*26}_put(e,t,n,r,i,a,o,s,c=0,l=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,f=this._u;d[u]=t,d[u+1]=n,d[u+2]=r,d[u+3]=i,d[u+4]=a,d[u+5]=this._gain,d[u+6]=c,d[u+7]=l,f[u+8]=Ze(o,s),f[u+9]=(this._flags|e)>>>0;for(let e=10;e<26;e++)d[u+e]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&65280)==512&&(this._readsScene=!0),u}veil(e,t,n,r,i,a=1,o=0,s=0){return this._veil(6,e,t,n,r,i,a,o,s)}veilRect(e,t,n,r,i,a=1,o=0,s=0){return this._veil(7,e+n/2,t+r/2,n/2,r/2,i,a,o,s)}plume(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=0){if(!(s>0)||!(i>0||a>0))return this;let f=this._veilRec(9,e,t,n,r,o,s,u,d);if(f>=0){let o=this._f;o[f+18]=i,o[f+19]=a,o[f+20]=c,o[f+21]=l,o[f+25]!==o[f+25]&&(o[f+25]=Math.atan2(n-e,r-t))}return this}_veilRec(e,t,n,r,i,a,o,s,c){let l=this._vs,u=this._put(e,t,n,r,i,l[8],a,o,s,c+l[10]*997);if(u<0)return u;let d=this._f;return d[u+10]=l[0],d[u+11]=l[1],d[u+12]=l[2]+16*l[9],d[u+13]=l[3],d[u+14]=l[4],d[u+15]=l[5],d[u+16]=l[6],d[u+17]=l[7],d[u+23]=l[11],d[u+25]=l[12]!==l[12]&&e!==9?0:l[12],u}_veil(e,t,n,r,i,a,o,s,c){return o>0&&r>0&&i>0&&this._veilRec(e,t,n,r,i,a,o,s,c),this}streak(e,t,n,r,i,a=1,o=0,s=0){if(!(a>0)||!(n>0)||!(r>0))return this;let c=this._put(8,e,t,n,r,this._ss[4],i,a,o|0,Math.floor(s));if(c<0)return this;let l=this._f,u=this._ss;return l[c+10]=u[0],l[c+11]=u[1],l[c+12]=u[2],l[c+13]=u[3],this}tri(e,t,n,r,i,a,o,s=1){return s>0&&this._put(4,e,t,n,r,0,o,s,i,a),this}quad(e,t,n,r,i,a,o,s,c,l=1){return l<=0||(this._put(4,e,t,n,r,0,c,l,i,a),this._put(4,e,t,i,a,0,c,l,o,s)),this}poly(e,t,n=1,r=e.length>>1){if(n<=0||r<3)return this;let i=e[0],a=e[1];for(let o=1;o+1<r;o++)this._put(4,i,a,e[o*2],e[o*2+1],0,t,n,e[o*2+2],e[o*2+3]);return this}band(e,t,n,r,i,a,o,s=1){let c=n-e,l=r-t,u=Math.sqrt(c*c+l*l);if(s<=0||u<1e-6)return this;let d=-l/u,f=c/u,p=i*.5,m=a*.5;return this.quad(e+d*p,t+f*p,n+d*m,r+f*m,n-d*m,r-f*m,e-d*p,t-f*p,o,s)}ring(e,t,n,r,i,a=1,o=1){return a>0&&n>0&&r>0&&this._put(5,e,t,n,r,0,i,a,o>0?o:1,0),this}star(e,t,n,r,i=1,a=1){if(!(i>0))return this;let o=Math.floor(e),s=Math.floor(t),c=a>=2?2:1,l=Math.max(0,Math.round(n));if(this.rect(o,s,c,c,r,i),l<1)return this;let u=Math.ceil(l/2),d=l-u;if(this.rect(o-u,s,u,c,r,i).rect(o+c,s,u,c,r,i),this.rect(o,s-u,c,u,r,i).rect(o,s+c,c,u,r,i),d>0){let e=i*.5;this.rect(o-l,s,d,c,r,e).rect(o+c+u,s,d,c,r,e),this.rect(o,s-l,c,d,r,e).rect(o,s+c+u,c,d,r,e)}return this}ellipse(e,t,n,r,i,a=1){return n>0&&r>0?this.ring(e,t,n,n,i,a,r/n):this}glow(e,t,n,r,i=1,a=2){return n>0&&i>0&&this._put(0,e,t,n,a,0,r,i),this}rect(e,t,n,r,i,a=1){return n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r),n>0&&r>0&&a>0&&this._put(1,e,t,e+n,t+r,0,i,a),this}line(e,t,n,r,i,a,o=1){if(o<=0)return this;if(i<1.5){let i=n-e,s=r-t;if(Math.abs(i)>=Math.abs(s)?i<0:s<0){let i=e;e=n,n=i,i=t,t=r,r=i}this._put(2,e,t,n,r,0,a,o)}else this._put(2,e,t,n,r,i*.5,a,o);return this}circle(e,t,n,r,i=1){return i<=0?this:n<.75?this.point(e,t,1,r,i):(this._put(3,e,t,n,0,0,r,i),this)}point(e,t,n,r,i=1){if(i<=0)return this;let a=n<1?1:Math.round(n),o=Math.floor(e-(a-1)*.5),s=Math.floor(t-(a-1)*.5);return this._put(1,o,s,o+a,s+a,0,r,i),this}pixel(e,t,n,r=1){return this.point(e,t,1,n,r)}points(e,t){if(this._air&&this.skipAir)return this;let n=this._flags,r=this._gain;for(let i=0,a=0;i<t;i++,a+=6){let t=e[a+4];if(!(t>0))continue;let i=this._next(),o=this._f,s=this._u,c=e[a+2],l=1;if(e[a+5]>=.5&&c*.5>=.75)l=3,o[i]=e[a],o[i+1]=e[a+1],o[i+2]=c*.5,o[i+3]=0;else{let t=e[a+5]>=.5||c<1?1:Math.round(c),n=(t-1)*.5,r=Math.floor(e[a]-n),s=Math.floor(e[a+1]-n);o[i]=r,o[i+1]=s,o[i+2]=r+t,o[i+3]=s+t}o[i+4]=0,o[i+5]=r,o[i+6]=0,o[i+7]=0,s[i+8]=Ze(e[a+3]|0,t),s[i+9]=(n|l)>>>0;for(let e=10;e<26;e++)o[i+e]=0;o[i+22]=this._on,o[i+24]=this._clear,(n&65280)==512&&(this._readsScene=!0)}return this}init(e,t){this._gl=e,this._bufW=t.width,this._bufH=t.height;let n=this._prog=c(e,`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;       // x: line radius, y: gain
layout(location = 2) in vec4 a_color;    // sRGB rgb + alpha
layout(location = 3) in uvec4 a_flags;   // type, blend (0 alpha, 1 add), lit (bit 0) + on material (bit 1), z byte (0 = no depth test)
layout(location = 4) in vec4 a_g2;
layout(location = 5) in vec4 a_g3;
layout(location = 6) in vec4 a_g4;
layout(location = 7) in vec4 a_g5;
uniform vec2 u_origin;
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_g2;
flat out vec4 v_g3;
flat out vec4 v_g4;
flat out vec4 v_g5;
flat out vec4 v_color;
flat out ivec4 v_flags;
void main() {
  int type = int(a_flags.x);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0;
  vec2 pos;
  if (type == 1 || type == 10 || type == 11 || type == 12) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == 2) {
    g0 -= u_origin.xyxy;
    vec2 d = g0.zw - g0.xy;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = max(a_g1.x, 0.5) + 1.5;
    pos = mix(g0.xy - t * r, g0.zw + t * r, c.x) + n * (r * s.y);
  } else if (type == 4) {
    g0 -= u_origin.xyxy;
    vec2 cc = a_g1.zw - u_origin;
    pos = gl_VertexID == 0 ? g0.xy : gl_VertexID == 1 ? g0.zw : cc;
  } else if (type == 5) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z * vec2(1.0, max(a_g1.z, 1e-3)) + 1.0) * s;
  } else if (type == 6 || type == 7) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.zw + 1.0) * s;
  } else if (type == 9) {
    g0 -= u_origin.xyxy;
    float R = max(a_g4.x, a_g4.y) + abs(a_g4.z) + 1.0;
    pos = mix(min(g0.xy, g0.zw) - R, max(g0.xy, g0.zw) + R, c);
  } else if (type == 8) {
    g0.xy -= u_origin;
    float hw = g0.w + a_g2.y * 1.3 + 1.0;
    int sd = int(a_g1.x + 0.5);                          // the way it runs: 0 down, 1 right, 2 up, 3 left
    if (sd == 1) pos = vec2(mix(g0.x - 1.0, g0.x + g0.z + 1.0, c.x), g0.y + hw * s.y);
    else if (sd == 2) pos = vec2(g0.x + hw * s.x, mix(g0.y - g0.z - 1.0, g0.y + 1.0, c.y));
    else if (sd == 3) pos = vec2(mix(g0.x - g0.z - 1.0, g0.x + 1.0, c.x), g0.y + hw * s.y);
    else pos = vec2(g0.x + hw * s.x, mix(g0.y - 1.0, g0.y + g0.z + 1.0, c.y));
  } else {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + 1.0) * s;
  }
  v_g0 = g0;
  v_g1 = a_g1;
  v_g2 = a_g2;
  v_g3 = a_g3;
  v_g4 = a_g4;
  v_g5 = a_g5;
  v_color = a_color;
  v_flags = ivec4(a_flags);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Xe,`fx`);e.useProgram(n.program),e.uniform1i(n.loc.u_aux,0),e.uniform1i(n.loc.u_sun,1),e.uniform1i(n.loc.u_giTex,2),e.uniform1i(n.loc.u_darkMap,3),e.uniform1i(n.loc.u_scene,4),e.uniform1i(n.loc.u_mat,5),e.uniform1i(n.loc.u_matTab,6),this._dummy=p(e,{width:1,height:1,data:/* @__PURE__ */ new Uint8Array(4)}),e.uniform2f(n.loc.u_bufSize,t.width,t.height),e.uniform2f(n.loc.u_invBuf,1/t.width,1/t.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,104,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,104,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,104,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,104,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,104,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,104,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,104,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,104,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,t,n){let r=this._gl,i=this.count,a=this._prog;if(this.lastCount=i,!r||!a||i===0)return 0;let o=this._readsScene?this._copyScene(r,e):null;e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(a.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,t.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,t.gi),r.uniform2f(a.loc.u_origin,n.camI[0]-1,n.camI[1]-1),r.uniform2f(a.loc.u_camF,n.camF[0],n.camF[1]),r.uniform3fv(a.loc.u_ambient,n.ambNear),r.uniform3fv(a.loc.u_sunColor,n.sunColor),r.uniform4fv(a.loc.u_gi,n.gi),r.uniform1f(a.loc.u_giRange,t.giRange|0);let s=t.dark;return s&&s.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,s.tex),r.uniform4fv(a.loc.u_dark,s.u),r.uniform4fv(a.loc.u_darkRect,s.rect)):r.uniform4f(a.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,o||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,t.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,t.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*104,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,i*26),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,i),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),i}_copyScene(e,t){let n=this._sceneCopy;if(!n||n.width!==t.width||n.height!==t.height){n&&n.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),i=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),a=r===e.FLOAT?i>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};n=this._sceneCopy=m(e,{width:t.width,height:t.height,attachments:[a]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,n.fbo),e.blitFramebuffer(0,0,t.width,t.height,0,0,t.width,t.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),n.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&=(this._sceneCopy.dispose(),null),this._dummy&&=(e.deleteTexture(this._dummy),null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}};const $e=`${I}
${R}
${ee}
${V}
uniform sampler2D u_hdr;
uniform sampler2D u_bloom;
uniform sampler2D u_aux;
uniform sampler2D u_albedo;  // material colour (sRGB) for the landed share of the bloom
uniform vec4 u_land;         // x = landed share of the bloom on surfaces, y = gain on albedo, z = cap (× plain add)
uniform sampler3D u_lutA;
uniform sampler3D u_lutB;
uniform sampler2D u_palA;
uniform sampler2D u_palB;
uniform vec2 u_invBuf;
uniform vec4 u_grade[2];     // [0] exposure, contrast, saturation, dither · [1] env.dof: focus z, range, strength (0 = off), 1 / range
uniform vec3 u_tint;
uniform vec4 u_opts;         // shoulder, palette mix, snap (0/1/2 = off / A / A+B), bloom gain
uniform vec4 u_post;         // bloom quantum (0 = smooth), dither behind the play plane, framing band z (0 = none), hdr.a flags point light (0/1)
uniform ivec2 u_clsAnchor[MAX_CLS];
out vec4 o;

vec3 snap(sampler3D lut, sampler2D pal, vec3 s, float thr, float width) {
  int n = textureSize(lut, 0).x;
  vec4 e = texelFetch(lut, min(ivec3(s * float(n)), ivec3(n - 1)), 0);
  int i1 = int(e.r * 255.0 + 0.5), i2 = int(e.g * 255.0 + 0.5);
  float t = e.b * 0.5;                                    // 0 .. 0.5
  float p = width > 0.0 ? max(0.0, 0.5 - (0.5 - t) / width) : 0.0;
  return texelFetch(pal, ivec2(p > thr ? i2 : i1, 0), 0).rgb;
}

// env.dof: how far out of focus a px of depth byte zb is, 0 … 1 (0 behind the play plane, on sky and empty px).
float dofW(float zb) {
  if (zb < 0.5 || zb > Z_BEHIND * 255.0) return 0.0;
  return clamp((abs(zb / 255.0 - u_grade[1].x) - u_grade[1].y) * u_grade[1].w, 0.0, 1.0);
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
  bool frame = u_post.z > 0.0 && zb > 0.5 && zb < u_post.z * 255.0;
  vec3 bloom = textureLod(u_bloom, uv, 0.0).rgb * u_opts.w;
  if (u_post.x > 0.0) {                                   // two flat levels: ≥ ½ quant → quant, ≥ 1½ quant → 2 quant
    float bl = max(max(bloom.r, bloom.g), bloom.b);
    bloom *= bl > 1e-5 ? min(floor(bl / u_post.x + 0.5), 2.0) * u_post.x / bl : 0.0;
  }
  vec4 hdr = texelFetch(u_hdr, px, 0);                    // a = 1: lit by a point light (composite) → no dither
  if (u_post.w > 0.5 && hdr.a > 1.5) frame = true;        // a = 2: an UNLIT material px (fixed tone): no bloom, no dither
  if (u_grade[1].z > 0.0) {                               // env.dof (see the header)
    float w = dofW(zb);
    if (w > 0.0) {
      int c0 = scrollClass(zb);
      ivec2 hi = textureSize(u_hdr, 0) - 1;
      vec3 sum = hdr.rgb;
      float n = 1.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        if (i == 0 && j == 0) continue;
        ivec2 q = clamp(px + ivec2(i, j), ivec2(0), hi);
        float qz = floor(texelFetch(u_aux, q, 0).r * 255.0 + 0.5);
        if (dofW(qz) <= 0.0 || scrollClass(qz) != c0) continue;
        sum += texelFetch(u_hdr, q, 0).rgb; n += 1.0;
      }
      hdr.rgb = mix(hdr.rgb, sum / n, w * u_grade[1].z);
    }
  }
  if (u_land.x > 0.0 && zb > 0.5 && zb < 254.5) {
    vec4 ax = texelFetch(u_aux, px, 0);
    if (ax.g < 0.002) {                                   // a lit surface (not an emitter): the glow lands on its material
      vec3 alb = srgbToLinear(texelFetch(u_albedo, px, 0).rgb);
      bloom = mix(bloom, min(bloom * alb * u_land.y, bloom * u_land.z), u_land.x);
    }
  }
  vec3 c = hdr.rgb + (frame ? vec3(0.0) : bloom);
  c = max(c * u_grade[0].x * u_tint, vec3(0.0));
  float sh = u_opts.x;
  if (sh < 0.999) c = mix(c, sh + (1.0 - sh) * (1.0 - exp(-(c - sh) / (1.0 - sh))), step(vec3(sh), c));
  vec3 s = linearToSrgb(min(c, vec3(1.0)));
  s = (s - 0.5) * u_grade[0].y + 0.5;
  s = mix(vec3(luma(s)), s, u_grade[0].z);
  s = clamp(s, 0.0, 1.0);

  int cls = scrollClass(zb);
  if (u_opts.z > 0.5) {
    float thr = bayer4(px + u_clsAnchor[cls]);
    float width = frame || (u_post.w > 0.5 && hdr.a > 0.5) ? 0.0 : zb > Z_BEHIND * 255.0 ? u_post.y : u_grade[0].w;
    vec3 a = snap(u_lutA, u_palA, s, thr, width);
    if (u_opts.z > 1.5) a = mix(a, snap(u_lutB, u_palB, s, thr, width), u_opts.y);
    s = a;
  }
  o = vec4(s, float(cls) / 255.0);
}
`,et=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),tt=`${I}
${R}
${V}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_tex;     // the texture being inspected (scene / sun / gi / shafts / linear)
uniform vec2 u_invBuf;
uniform int u_view;
uniform float u_gain;
uniform vec4 u_lview;        // lightStops view: x unused, y = stops black → white, z = log2 of the light shown white
out vec4 o;
vec3 tone(vec3 c) { return linearToSrgb(c / (1.0 + c)); }   // Reinhard, so HDR values stay readable
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec4 t = textureLod(u_tex, uv, 0.0);
  vec3 c;
  if (u_view == 1) c = alb.rgb;
  else if (u_view == 2) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - aux.r);                 // near = white
  else if (u_view == 3) c = vec3(aux.b, aux.a, 0.5);                                            // flat = grey
  else if (u_view == 4) c = alb.rgb * min(aux.g * 4.0, 1.0) + vec3(aux.g > 0.0 ? 0.0 : 0.02);
  else if (u_view == 5) c = mix(alb.rgb * 0.2, vec3(1.0), alb.a);                               // occluders white
  else if (u_view == 6) c = mix(tone(t.rgb * u_gain), vec3(0.10, 0.16, 0.36), t.a * 0.7);       // occluders blue
  else if (u_view == 7) c = vec3(t.r);                                                          // sun visibility (shadow × cookie)
  else if (u_view == 13) c = vec3(t.g);                                                         // the shadow term alone
  else if (u_view == 14) {
    float id = floor(t.r * 255.0 + 0.5);
    c = zb < 0.5 ? vec3(0.0) : id < 0.5 ? vec3(0.12) : 0.55 + 0.45 * cos(6.2831853 * (id * 0.381966 + vec3(0.0, 0.33, 0.67)));
  }
  else if (u_view == 15) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - t.g);
  else if (u_view == 8) c = tone(t.rgb * u_gain);
  else if (u_view == 9) c = tone(t.rgb * u_gain);
  else if (u_view == 11) {
    // the light view: light × u_gain (the renderer passes 0.5: light 2 = white); ABOVE white a diagonal hatch whose
    // density is the stop: 1 line in 4 for light 2–4, 2 in 4 for 4–8, 3 in 4 for 8 and more. A pool brighter than 2
    // shows its shape as hatch bands instead of a flat white floor.
    vec3 x = max(t.rgb * u_gain, vec3(0.0));
    c = linearToSrgb(min(x, vec3(1.0)));
    float m = max(max(x.r, x.g), x.b);
    if (m >= 1.0) {
      float k = min(floor(log2(m)), 2.0);
      if (float((px.x + px.y) & 3) <= k) c *= 0.72;
    }
  }
  else if (u_view == 12) {
    // 'lightstops': light in STOPS, never clips. Every doubling is one equal step of grey (u_lview.y stops from black to
    // white, white at light 2^u_lview.z), hue kept: light 1 ≈ 0.67, 2 ≈ 0.78, 4 ≈ 0.89, 8 = white, 1/8 ≈ 0.33.
    vec3 x = max(t.rgb, vec3(0.0));
    float m = max(max(x.r, x.g), x.b);
    float v = clamp((log2(max(luma(x), 1.0e-6)) - u_lview.z) / u_lview.y + 1.0, 0.0, 1.0);
    c = m > 1.0e-6 ? v * linearToSrgb(x / m) : vec3(0.0);     // the hue as the eye reads it (sRGB), value in stops
  }
  else c = linearToSrgb(clamp(t.rgb * u_gain, 0.0, 1.0));
  o = vec4(c, float(scrollClass(zb)) / 255.0);
}
`;function nt(e,t,n){let r=n.width,i=n.height,a=m(e,{width:r,height:i,attachments:[{filter:e.LINEAR}]}),o=m(e,{width:r,height:i,attachments:[{filter:e.LINEAR}]}),l=c(e,s,$e,`grade`),u=l.loc;e.useProgram(l.program),e.uniform1i(u.u_hdr,0),e.uniform1i(u.u_bloom,1),e.uniform1i(u.u_aux,2),e.uniform1i(u.u_palA,3),e.uniform1i(u.u_palB,4),e.uniform1i(u.u_lutA,5),e.uniform1i(u.u_lutB,6),e.uniform1i(u.u_albedo,7),e.uniform2f(u.u_invBuf,1/r,1/i);let d=c(e,s,tt,`debugview`),f=d.loc;e.useProgram(d.program),e.uniform1i(f.u_albedo,0),e.uniform1i(f.u_aux,1),e.uniform1i(f.u_tex,2),e.uniform2f(f.u_invBuf,1/r,1/i);let h=p(e,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),g=p(e,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),_=/* @__PURE__ */ new Float32Array(4),v=/* @__PURE__ */ new Float32Array(1),y=/* @__PURE__ */ new Float32Array(4),b=/* @__PURE__ */ new Float32Array(4),x=/* @__PURE__ */ new Float32Array(4),S=/* @__PURE__ */ new Map,C=/* @__PURE__ */ new Set;function w(t){if(t==null)return null;let n=S.get(t);if(n!==void 0)return n;let r=Ce(t);if(!r)return C.has(t)||(C.add(t),console.warn(`[lut] palette "${String(t)}" is not registered — passing colours through`)),null;let i=r.size,a={lut:p(e,{width:i,height:i,depth:i,data:r.data}),pal:p(e,{width:256,height:1,data:r.palette}),size:i,buildMs:r.buildMs};return S.set(t,a),e.bindTexture(e.TEXTURE_3D,null),e.bindTexture(e.TEXTURE_2D,null),a}function T(t,n){e.uniform1fv(t.u_clsZ,n.z),e.uniform1i(t.u_clsWorld,n.world),e.uniform1i(t.u_clsSky,n.sky),e.uniform1i(t.u_clsCount,n.count)}return{target:a,scratch:o,get texture(){return a.tex[0]},resolve:w,render(t,n,r,i,o,s,c=a,d=null){let f=s?w(i.palette):null,p=f&&i.opts[1]>0?w(i.paletteB):null;c.bind(),e.disable(e.BLEND),e.useProgram(l.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,f?f.pal:g),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,p?p.pal:g),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,f?f.lut:h),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,p?p.lut:h),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,d||g),b[0]=d&&i.land?i.land[0]:0,b[1]=i.land?i.land[1]:0,b[2]=i.land?i.land[2]:0,e.uniform4fv(u.u_land,b),e.uniform4fv(u.u_grade,i.grade),e.uniform3fv(u.u_tint,i.tint),_[0]=i.opts[0],_[1]=i.opts[1],_[2]=f?p?2:1:0,_[3]=i.opts[3],e.uniform4fv(u.u_opts,_);let m=i.post;return y[0]=m?m[0]:0,y[1]=m?m[1]:i.grade[3],y[2]=i.frame?i.frame[3]:0,i.ctx&&i.ctx.bloomQuantized&&(y[0]=0),y[3]=+!!i.ptQ,e.uniform4fv(u.u_post,y),e.uniform2iv(u.u_clsAnchor,o.anchor),T(u,o),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,null),c.tex[0]},renderDebug(t,n,r,i,o,s=1,c=a){return c.bind(),e.disable(e.BLEND),e.useProgram(d.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(f.u_view,et[t]||et.linear),v[0]=s,e.uniform1fv(f.u_gain,v),x[0]=1,x[1]=9,x[2]=3,e.uniform4fv(f.u_lview,x),T(f,o),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),c.tex[0]},dispose(){a.dispose(),o.dispose(),e.deleteProgram(l.program),e.deleteProgram(d.program),e.deleteTexture(h),e.deleteTexture(g);for(let t of S.values())t&&(e.deleteTexture(t.lut),e.deleteTexture(t.pal));S.clear()}}}const rt=/* @__PURE__ */ new Map;function it(e,t,n){e=Math.max(1,Math.round(+e||0)),t=Math.max(1,Math.round(+t||0));let r=n!==void 0&&n>0?+n:Math.min(e,t)/360,i=`${e}x${t}@${r}`,a=rt.get(i);if(a)return a;let o=e*t/230400;return a=Object.freeze({w:e,h:t,k:r,area:o,px:(e,t=1)=>e===0?0:Math.sign(e)*Math.max(t,Math.round(Math.abs(e)*r)),len:e=>e*r,count:(e,t=1)=>Math.max(t,Math.round(e*o)),fx:t=>Math.round(t*e),fy:e=>Math.round(e*t)}),rt.size>64&&rt.clear(),rt.set(i,a),a}let at=it(640,360);const ot=/* @__PURE__ */ new Int32Array(3);function st(e,t){return!(e>0)||!(t>0)?(ot[1]||ot[0]++,at.k):e===at.w&&t===at.h?at.k:Math.min(e,t)/360}Object.freeze([[`palette`,`null`,`registered palette name or a STABLE colour array; null = no snap`,`24–96 colours as hue ramps`],[`paletteB / paletteMix`,`null / 0`,`second palette and cross-fade 0..1`,``],[`grade.exposure`,`1`,`multiplies the lit image before the shoulder`,`0.8–1.2`],[`grade.contrast`,`1`,`contrast about 0.5 (sRGB)`,`0.9–1.1`],[`grade.saturation`,`1`,`0 = grey`,`0.75–1.1`],[`grade.tint`,`[1,1,1]`,`multiplies the image (keep ~neutral: tint shifts every material)`,``],[`grade.shoulder`,`0.6`,`identity below, soft roll-off to 1 above`,`0.5–0.8`],[`grade.dither`,`0.03`,`width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1×`,`0–0.06`],[`grade.ditherFar`,`0`,`the same behind the play plane [bg]`,`0`],[`grade.bands`,`0`,`> 0: light quantised to that many perceptual bands before shading`,`0`],[`sky.top / sky.bottom`,`[.03,.03,.03] / [.05,.05,.05]`,`sky gradient (unlit; × sky.gain) [bg]`,``],[`sky.gain`,`1`,`sky brightness [bg]`,`0.5–1.5`],[`sky.glow {x,y,radius,color}`,`.5, .1, .6, black`,`glow blob (x, y view fractions; radius of the view height) [bg]`,`radius 0.45–0.6`],[`sky.glow {levels,dither,radiusY,ramp}`,`3 when sky.glow is given, else 0; 0.2, = radius, –`,`the glow as 1–4 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)`,`levels 3, dither 0.2`],[`well {x, y?, parallax}`,`–, –, 0.25`,`anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]`,``],[`ambient.near / ambient.far`,`[.3,.3,.3] / [.4,.4,.4]`,`fill at z = FRONT → at the last background band`,`near 0.05–0.3, far 0.1–0.45`],[`ambient.bg1 / bg2 / bg3`,`–`,`a background band's own constant ambient [bg]`,``],[`ambient.ceiling`,`– (silent)`,`true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it — the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not`,`true while lighting a scene`],[`ambient.form`,`0`,`the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 − form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]`,`0.4–0.7 with relief normals`],[`fgLight`,`0.1`,`share of key / GI the framing foreground (z < frameZ) gets`,`0–0.2`],[`sun.enabled`,`true`,`key light on`,``],[`sun.dir`,`[0.35, 0.94]`,`direction the light TRAVELS (x right, y down)`,`mostly down`],[`sun.color / sun.intensity`,`white / 1 (0.6 without a sun block)`,`key light`,`intensity 0–1.6`],[`sun.wrap`,`0.6`,`normal wrap of the key (face + wrap·N·L)`,`0.3–0.9; relief 0.9–1`],[`sun.face`,`1`,`share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face × nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face × the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })`,`noon 0.35–0.5; 1 elsewhere`],[`sun.shadowLength / softness / bias / slack / maxDist`,`90 / .5 / .012 / .75 / 48`,`depth-offset shadows (shadowLength and maxDist are px that scale with the frame)`,``],[`sun.casterMin / casterClamp / farFade / shadowStrength`,`.24 / Z.HERO / [WALL+.015, bgStart] / 1`,`who casts; receivers fade before the background`,``],[`sun.cast {dist, floor, floorFar, near, spread, soak, topDist}`,`160, .2, .55, [40,88], .06, [2.5,6], = dist`,`play-plane cast shadow (umbra floor, steps by distance)`,`floor 0.18–0.25, floorFar ~0.55`],[`sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}`,`140, 0 (off), 0, .55, .5, [1,.25], 12, 0`,`dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)`,`contrast ≤ 0.3, speed 0`],[`sun.cookie {kind, aspect, farAspect}`,`'dapple', 1.5, 3`,"kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind × speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed × its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which",`contrast 0.3–0.45, scale 200–300, speed 4–10, far 0.5–0.8`],[`sun.cast {casterDist, self}`,`48, true`,"FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light — the key never shades it with its own body — and throws its shadow casterDist px, no farther. For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra",`casterDist 24–64`],[`sun.cast.actorDist`,`– (no cap of its own)`,`px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px × the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)`,`12–32 × the frame unit`],[`sun.farShadowAir`,`1`,`share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]`,`0.2–0.5`],[`fog.keepShade`,`0`,`share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]`,`0.4–0.7`],[`rim {plane, minThick}`,`false, 10`,`the rim as a LIT PLANE (plane: true — ask for this one): an edge that faces the light along x is round(width × |dir.x|) px wide, one that faces it along y round(width × |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3`,`width 2, minThick 8–14, gain 1–2.5`],[`sun.farWell / farWellRange`,`0 / [.05,.35]`,`farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]`,`0; 1 with a well`],[`sun.farShadow`,`– (off)`,`key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]`,`0.1–0.25`],[`litClamp`,`0.7`,`the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm key needs ≥ 1, or it stops at a light grey and snaps to whatever pale entry is nearest`,`0.42–0.7 lamps; 1–1.1 sunlit white`],[`warmCap {clamp, knee, ratio}`,`off (clamp .45, knee .6, ratio [1.15,1.6])`,`light whose r/g is in ratio stops at clamp through a shoulder`,``],[`emissiveGain`,`0.5`,`self-brightness of emissive pixels (albedo × emis × 4 × gain)`,`0.25–1`],[`gi.intensity`,`1`,`scale of the bounce / emitter light`,`0.6–1.4`],[`gi.emissiveGain`,`1`,`how strongly emissive pixels light the scene`,`1–3 (small emitters need more)`],[`gi.bgGain`,`0.3`,`emitters on background layers, relative`,``],[`gi.lightGain`,`0.35`,`addLight() disc gain`,``],[`gi.sky / gi.skyBelow`,`[0,0,0] / 1`,`skylight radiance and its share from below (world-space sky map)`,`outdoors 0.1–0.25; closed 0`],[`gi.far`,`0.55`,`constant GI behind the play plane = sky × far [bg]`,``],[`gi.depthFalloff / normal / dirSign`,`2 / .7 / 1`,`GI behind the wall, normal response, direction sign`,``],[`gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity`,`.008 / 1 / 4 / .02 / .5 / .1 / 0`,`transport details (passes/gi.js)`,`solidDepth 6–12 in caves`],[`gi.cadence / cadenceFrom / lowPool / edgeFade`,`2 / 0 / 1 / 0`,`perf knobs`,``],[`fog {near, far, density, start}`,`[.21]×3, [.52]×3, .825 (0 without a block), .46`,`depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]`,`bg1 ~20–25 %, bg2 ~45 %, bg3 ~75 %`],[`fog.hue`,`0`,`share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]`,`0.4–0.6 high-key daylight`],[`fog.form`,`0`,`share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]`,`0.4–0.7 with relief normals behind`],[`fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}`,`0, view bottom, view height, 0, 90, 6, 10, 0`,`height fog, quantised mist (no drift when rigid), far emitters cut through [bg]`,`mist ≤ 0.05`],[`shafts.enabled / mode / dir / origin`,`true when env.shafts is given, else off / auto / sun.dir / –`,`god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]`,`parallel`],[`shafts.color / intensity / gain`,`[1,1,1] / .75 / 1`,`haze colour and strength [bg]`,`intensity 0.3–1`],[`shafts.sky`,`1`,`share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0–0.2 keeps it on the far layers only [bg]`,`0–0.2 over a painted sky`],[`shafts.decay / density / zNear / zFar / zFrame`,`.985 / 1.5 / .5 / .95 / .2`,`march reach and the volume's depth range [bg]`,`decay 0.96–0.99`],[`shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum`,`.4 / .15 / .4 / 20 / .9 / 1 / 0`,`volume definition [bg]`,``],[`shafts.source {x, y, radius, radiusY, power} / sources[≤2]`,`sky.glow`,`bright source region; radiusY ≫ radius + power 2 = flat-topped column [bg]`,``],[`shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}`,`{36, .26, 0, .1, 0, 0}`,`beam structure (frozen at t = 0 when rigid) [bg]`,`contrast ≤ 0.3`],[`shafts.levels / levelTop`,`3 / .9`,`haze resolved to flat levels with binary beam edges at full res [bg]`,`levels 3`],[`shafts.peak / peakNear / peakRange`,`1 / 1 / [.45,.95]`,`frozen-light resolve: mean vs brightest moment per layer pixel [bg]`,``],[`shafts.noise / motes / fps / anchor / overlay`,`0 / 0 / 12 / world / –`,`dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]`,``],[`bloom.enabled / threshold / knee / intensity`,`true / .95 / .5 / 1.6`,`glow source and strength`,`threshold 0.9–1.2, intensity 1–3`],[`bloom.radius / halo / tight / emissive / sky / max / gain`,`10 / .1 / 1.4 / .8 / .1 / 6 / 1`,`shape of the glow (a wide halo on small emitters draws a flat "soap bubble")`,`radius 10, halo 0.1`],[`bloom.quant / hyst / half / dither / ditherFar`,`.05 / .2 / 0 / 0 / 0`,`glow as flat levels with hysteresis (no flicker between palette steps)`,`quant 0.05`],[`bloom.land / landGain / landMax`,`.85 / 4 / 1.5`,`share of the glow that lands on a surface as light on its material (× albedo × landGain, ≤ landMax × the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)`,`land .85; 0 only for a lens-glare look`],[`bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}`,`{1.8, 8, 10, .02, .04, true, 0, 0}`,`a light's presence in the air: wide smooth halo round 'point' lights' emitters`,`gain ≤ 2, radius 6–10`],[`lights.enabled / k`,`true / 3`,`analytic surface term of addLight kinds point / spark / glow / pools`,`k 2–4`],[`lights.falloff / cutoff / steps`,`.55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]`,`u = e^(−d / (falloff·radius)) → value through steps; cut at cutoff·radius`,``],[`lights.levels / fade`,`0 / .4`,`flat levels of the falloff (0 smooth, −1 three hard steps); fade end. Flat levels on a standing light = hard concentric discs`,`levels 0`],[`lights.color / tint / tintNear`,`own / [1,1,1] / [1,1,1]`,`one colour for every point / spark light; multiplier; extra tint near the light`,``],[`lights.soak / shadow / free / normal / stride`,`28 / 6 / 3 / .3 / 2`,`occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)`,`speckle: shadow 2, soak 40; figures by a lamp: shadow 12–16`],[`lights.penumbra`,`0`,`soft occluder shadows: two more rays to the light's edges (± penumbra × distance) — the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3× the march cost of point / glow lights)`,`0.15–0.25 by shelves, beams, props`],[`lights.shadowMin`,`0`,`least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)`,`0.25–0.45`],[`lights.dither / wobble / wobbleScale`,`.02 / .4 / 9`,`world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light)`,`dither ≤ 0.02, wobble 0.1–0.4`],[`lights.breath / breathPeriod / arrive / budget`,`.02 / 4.2 / 9 / 12`,`slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)`,`breath ≤ 0.03`],[`loop`,`0 (off)`,`seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s`,`the clip length (films / GIF loops)`],[`lights.spark {k, reach, lit, self, levels, dither, wobble}`,`{.5, 1.5, .12, .2, 3, .1, .35}`,`small carried light; weak on the HERO band (its carrier)`,`levels 3`],[`lights.glow {k, reach}`,`{1, .6}`,`kind 'glow': own colour, lit scenes too`,``],[`lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}`,`{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}`,`'plain' lights as pools of light in a dark scene`,`k 2–2.5`],[`dark / darkGain`,`0 / 1`,`darkness of the play plane + foreground (× setDarkMap map)`,`0–0.95`],[`darkAmbient`,`0.6`,`share of the fill that dims with darkness (rest = floor that keeps form)`,`0.6–0.85`],[`darkFar / darkFarGain / darkFarRate`,`= dark / 1 / 3.5`,`constant darkness behind the play plane, eased per second [bg]`,``],[`toe`,`–`,`[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift`,`K 5`],[`toeAlbedo`,`–`,`[gain, refLuma, low]: toe follows albedo (dark keeps form)`,`[0.3, 0.014, 0]`],[`actorLight`,`–`,`least light an actor-band pixel (HERO … ACTOR) receives`,`open-shade level`],[`frame`,`–`,`[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour — no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)`,`the palette's darkest ink; z .1–.18`],[`areas / areaGlow {color, gain, levels, spread, height}`,`– / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}`,`columns of glow rising from world points, in each layer's own px [bg]`,``],[`areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}`,`≤ 8; color / gain = areaGlow's, column, 1, 0, 1`,`one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w × h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f², bg3 f³, sky f⁴); onMaterial = share that lands × the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]`,`pool w 80–160; falloff 0.6–0.8; onMaterial 0.5–1`],[`areaGlow.wobble`,`0.25`,`how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]`,`0.15–0.3`],[`rim {dir, width, color, gain, emissive, glow, fg}`,`– (off); sun.dir, 1, sun.color, 1, 0, 0, true`,`light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1–4 px) is a background layer or the sky adds albedo × color × gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane`,`gain 0.4–1.5, width 1; glow ≤ 1`],[`rim {line, solid, bloom}`,`false, 0.5, false`,"the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo × color × gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo × color × gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim",`solid 0.4–0.8; gain 1–3`],[`fog.layers {bg1, bg2, bg3: {density, amount, color}}`,`– (the one fog curve)`,`a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near → fog.far). One haze step per plane [bg, rigid]`,`amount .2 / .45 / .7`],[`occlusion {fill, key}`,`0.6, 0.3`,`how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]`,`fill 0.4–0.8, key 0.2–0.4`],[`dof {focus, range, strength}`,`– (off); the middle of the play band, its half depth + .02, 0.6`,`depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 × 3 neighbours of the same scroll layer by strength × how far its z lies outside focus ± range (full at 2 × range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here`,`strength 0.4–0.8`]]);function ct(e,t){let n=e&&e.loop>0?+e.loop:0;return n>0&&t>0?n/Math.max(1,Math.round(n/t)):t}const lt=(e,t)=>e&&e.loop>0?0:t,ut=`${I}
flat in vec4 v_rect;
flat in vec4 v_src;
flat in vec4 v_clip;
flat in vec4 v_color;
uniform sampler2D u_atlas;   // R8, texel > 0 = set
out vec4 o;
void main() {
  vec2 p = gl_FragCoord.xy;
  if (p.x < v_clip.x || p.y < v_clip.y || p.x >= v_clip.z || p.y >= v_clip.w) discard;
  if (v_src.z > 0.0) {
    ivec2 t = ivec2(floor((p - v_rect.xy) / v_src.z)) + ivec2(v_src.xy);
    if (texelFetch(u_atlas, t, 0).r < 0.5) discard;
  }
  o = vec4(v_color.rgb * v_color.a, v_color.a);
}
`,dt=1024;var ft=class{constructor(e,t,n=1024){this.width=e,this.height=t,this._cap=n,this._buf=new ArrayBuffer(n*52),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=t,this._atlasH=256,this._atlas=new Uint8Array(dt*this._atlasH),this._entries=/* @__PURE__ */ new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,t=new ArrayBuffer(e*52);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e}return this.count++*13}_put(e,t,n,r,i,a,o,s,c){let l=this._next(),u=this._f;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=r,u[l+4]=i,u[l+5]=a,u[l+6]=o,u[l+7]=0,u[l+8]=this._cx0,u[l+9]=this._cy0,u[l+10]=this._cx1,u[l+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[l+12]=(s>>16&255|s&65280|(s&255)<<16|d<<24)>>>0}rect(e,t,n,r,i,a=1){n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r);let o=Math.round(e),s=Math.round(t),c=Math.round(e+n),l=Math.round(t+r);return c>o&&l>s&&a>0&&this._put(o,s,c-o,l-s,0,0,0,i,a),this}px(e,t,n,r=1){return r>0&&this._put(Math.round(e),Math.round(t),1,1,0,0,0,n,r),this}bitmap(e,t,n,r,i,a,o=1,s=1){if(!e||o<=0||t<=0||n<=0)return this;let c=this._entries.get(e);if((!c||c.w!==t||c.h!==n)&&(c=this._add(e,t,n),!c))return this;let l=s<1?1:Math.round(s);return this._put(Math.round(r),Math.round(i),t*l,n*l,c.x,c.y,l,a,o),this}clip(e,t,n,r){return this._cx0=Math.round(e),this._cy0=Math.round(t),this._cx1=Math.round(e+n),this._cy1=Math.round(t+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let t=this._entries.get(e);return t&&this._copy(e,t),this}_add(e,t,n){if(t>dt||e.length<t*n)return console.warn(`[ui] bitmap too large or shorter than w*h — skipped`),null;for(this._shelfX+t>dt&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+n>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn(`[ui] bitmap atlas is full`)),null;let e=new Uint8Array(dt*this._atlasH*2);e.set(this._atlas),this._atlas=e,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:t,h:n};return this._shelfX+=t,n>this._shelfH&&(this._shelfH=n),this._entries.set(e,r),this._copy(e,r),r}_copy(e,t){let n=this._atlas;for(let r=0;r<t.h;r++){let i=(t.y+r)*dt+t.x;for(let a=0;a<t.w;a++)n[i+a]=e[r*t.w+a]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,dt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,t.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,t.y),r.texSubImage2D(r.TEXTURE_2D,0,t.x,t.y,t.w,t.h,r.RED,r.UNSIGNED_BYTE,n),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=m(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let t=this._prog=c(e,`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_rect;     // x, y, w, h (view px, integers)
layout(location = 1) in vec4 a_src;      // atlas x, y, bitmap scale (0 = solid rect), unused
layout(location = 2) in vec4 a_clip;     // x0, y0, x1, y1
layout(location = 3) in vec4 a_color;    // sRGB rgb + alpha
uniform vec2 u_viewSize;
flat out vec4 v_rect;
flat out vec4 v_src;
flat out vec4 v_clip;
flat out vec4 v_color;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = a_rect.xy + a_rect.zw * c;
  v_rect = a_rect;
  v_src = a_src;
  v_clip = a_clip;
  v_color = a_color;
  gl_Position = vec4(pos / u_viewSize * 2.0 - 1.0, 0.0, 1.0);
}
`,ut,`ui`);e.useProgram(t.program),e.uniform1i(t.loc.u_atlas,0),e.uniform2f(t.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,52,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,52,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,52,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,52,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=p(e,{width:dt,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,t=this._prog,n=this.target,r=this.count;return this.lastCount=r,!e||!t||!n||(n.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(t.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*52,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*13),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}};const pt=`${I}
#define MAX_CLS 8
uniform sampler2D u_final;     // BUF, RGBA8, LINEAR; a = scroll class / 255
uniform sampler2D u_ui;        // VIEW, RGBA8 premultiplied, LINEAR
uniform vec4 u_view;           // x, y of the view's top-left (device px, y down), scale, flip height (0 = no flip)
uniform vec2 u_bufSize;
uniform vec2 u_viewSize;
uniform vec2 u_frac[MAX_CLS];
uniform vec2 u_shake;          // displacement of the world image, view px
uniform vec3 u_zoom;           // punch-in: xy = view px of the window's top-left, z = whole factor (1 = off)
uniform int u_clsCount;
uniform int u_clsWorld;
out vec4 o;

vec2 sharp(vec2 t, float s) {
  vec2 seam = floor(t + 0.5);
  return seam + clamp((t - seam) * s, -0.5, 0.5);
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  if (u_view.w > 0.0) fc.y = u_view.w - fc.y;
  vec2 v = (fc - u_view.xy) / u_view.z;            // continuous view px, (0,0) = top-left
  // Where the world image is sampled. Device pixels the shake pulls in from outside the view show
  // what the view's outermost device pixel shows (the edge repeats; the pad row is not used for
  // this: at a scene boundary it lies outside the baked layers).
  float zs = u_view.z * u_zoom.z;                  // device px per px of the world image
  vec2 edge = vec2(0.5 / zs);
  vec2 vw = clamp(u_zoom.xy + (v - u_shake) / u_zoom.z, edge, u_viewSize - edge);
  ivec2 hi = ivec2(u_bufSize) - 1;
  // nearest class whose own shifted sample really is of that class
  vec2 hitTs = vec2(0.0), weakTs = vec2(0.0), worldTs = vec2(0.0);
  bool found = false, weak = false;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    vec2 ts = sharp(vw + u_frac[i], zs);
    int c = int(texelFetch(u_final, clamp(ivec2(floor(ts)) + 1, ivec2(0), hi), 0).a * 255.0 + 0.5);
    if (i == u_clsWorld) worldTs = ts;
    if (c == i) { hitTs = ts; found = true; break; }
    if (c > i) { weakTs = ts; weak = true; }              // class i is absent here: something farther shows
  }
  // Disocclusion (a farther layer's own sample is hidden behind a nearer one in the buffer):
  // show what lies beside the occluder's edge in the occluder's own frame — the sample of the
  // FARTHEST class that still saw through to something farther — instead of smearing the occluder.
  vec2 ts = found ? hitTs : weak ? weakTs : worldTs;
  vec3 col = textureLod(u_final, (ts + 1.0) / u_bufSize, 0.0).rgb;
  vec4 ui = textureLod(u_ui, sharp(v, u_view.z) / u_viewSize, 0.0);
  o = vec4(col * (1.0 - ui.a) + ui.rgb, 1.0);
}
`;function mt(e,t,n){let r=c(e,s,pt,`present`),i=r.loc;e.useProgram(r.program),e.uniform1i(i.u_final,0),e.uniform1i(i.u_ui,1),e.uniform2f(i.u_bufSize,n.width,n.height),e.uniform2f(i.u_viewSize,t.width,t.height);let a=p(e,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),o=/* @__PURE__ */ new Float32Array(16),l=/* @__PURE__ */ new Float32Array(16),u=/* @__PURE__ */ new Float32Array(4),d=/* @__PURE__ */ new Float32Array(2),f=new Float32Array([0,0,1]),m={scale:1,x:0,y:0,w:t.width,h:t.height,canvasW:0,canvasH:0,integer:!0};function h(t,n,o,s,c,l,p,m,h,g){e.disable(e.BLEND),e.useProgram(r.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n||a),u[0]=c,u[1]=l,u[2]=p,u[3]=m,e.uniform4fv(i.u_view,u),e.uniform2fv(i.u_frac,s),d[0]=h,d[1]=g,e.uniform2fv(i.u_shake,d),e.uniform3fv(i.u_zoom,f),e.uniform1i(i.u_clsCount,o.count),e.uniform1i(i.u_clsWorld,o.world),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}return{layout:m,zoom:f,setZoom(e,n=t.width/2,r=t.height/2){let i=Math.min(8,Math.max(1,Math.round(+e||1))),a=t.width/i,o=t.height/i;f[2]=i,f[0]=i>1?Math.min(Math.floor(t.width-a),Math.max(0,Math.round(n-a/2))):0,f[1]=i>1?Math.min(Math.floor(t.height-o),Math.max(0,Math.round(r-o/2))):0},render(n,r,i,a,s,c,l,u,d){let p=c>0?c:Math.floor(Math.min(a/t.width,s/t.height));p<1&&(p=Math.min(a/t.width,s/t.height));let g=Number.isInteger(p),_=Math.round(t.width*p),v=Math.round(t.height*p),y=Math.floor((a-_)/2),b=Math.floor((s-v)/2);m.scale=p,m.x=y,m.y=b,m.w=_,m.h=v,m.canvasW=a,m.canvasH=s,m.integer=g;let x=p*f[2];for(let e=0;e<i.count*2;e++){let t=u?i.frac[e]:0;o[e]=g?Math.round(t*x)/x:t}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,a,s),e.disable(e.SCISSOR_TEST),e.clearBufferfv(e.COLOR,0,l),e.enable(e.SCISSOR_TEST),e.scissor(Math.max(0,y),Math.max(0,s-b-v),_,v);let S=d?d[0]:0,C=d?d[1]:0;g&&(S=Math.round(S*p)/p,C=Math.round(C*p)/p),h(n,r,i,o,y,b,p,s,S,C),e.disable(e.SCISSOR_TEST)},compose(e,t,n,r){r.bind(),h(e,t,n,l,0,0,1,0,0,0)},dispose(){e.deleteProgram(r.program),e.deleteTexture(a)}}}const ht={high:16,med:12,low:8},gt=e=>Math.min(16,Math.max(4,Math.round(8*e))),_t=e=>Math.round(e.Z.SURFACE*255)+1;_t(P);const vt=e=>Number.isInteger(e)?e.toFixed(1):String(e),yt=200/255,bt=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];function xt(e){let t=Math.min(1,Math.max(0,e))*10,n=Math.min(9,Math.floor(t));return bt[n]+(bt[n+1]-bt[n])*(t-n)}const J=e=>`z >= ${vt(e.playMin-.004)} && z <= ${vt(e.playMax+.02)}`,St=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity
uniform vec2 u_toLight;
out vec4 o_color;
float solidAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  return (${e} && t.g >= 0.5) ? t.g : 0.0;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  float own = solidAt(ip), m = own;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${vt(yt)}) break;
    m = max(m, solidAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,Ct=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAlbedo;  // a = occluder opacity
uniform sampler2D u_gAux;     // r = z byte
uniform sampler2D u_mapOcc;   // world px: g = the scene's own solid
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2 u_toLight;
out vec4 o_color;
float solidAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z >= 0) { if (q.x < 0 || q.y < 0 || q.x > hi.x || q.y > hi.y) return 0.0; }
  else q = clamp(q, ivec2(0), hi);
  float z = texelFetch(u_gAux, q, 0).r, a = texelFetch(u_gAlbedo, q, 0).a;
  if (!(${e} && a >= 0.5)) return 0.0;
  if (u_mapRect.z >= 0 && texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).g > 0.5) return 0.0;
  return a;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_gAux, 0) - 1;
  float own = solidAt(ip, hi), m = own;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${vt(yt)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,wt=(e,t,n,r)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${e}
#define NEAR ${e>=12?8:4}
uniform sampler2D u_gAux;     // r = z byte, g = emissive, ba = normal
uniform sampler2D u_occ;      // the FRAME's play-plane solids, dilated (r = within ${r} px toward the light, g = here)
uniform sampler2D u_map;      // WORLD px, the scene's play layer: r = z byte, g = occluder opacity
uniform sampler2D u_mapOcc;   // WORLD px, the scene's solids dilated like u_occ
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2  u_camera;       // integer world px of buffer pixel (1,1)
uniform vec2  u_toLight;      // unit vector receiver -> light (screen space, y down)
uniform vec4  u_shadow;       // x shadowLength, y bias, z slack, w softness
uniform vec4  u_range;        // x maxDist, y casterMin, z fadeZ0, w fadeZ1
uniform float u_strength;     // shadow strength
uniform float u_clampZ;       // casters nearer than this cast as if they were at this depth
uniform vec4  u_cookie;       // x 1/scale, y contrast, z threshold, w edge softness
uniform vec4  u_drift;        // xy = drift of octave A, zw = drift of octave B (noise units)
uniform vec4  u_cast;         // x march px (0 = off), y floor, z spread (tan), w cookie strength on far layers
uniform vec2  u_soak;         // px of own body above a solid receiver: x = still lit, y = still half tone
uniform vec3  u_castFar;      // x umbra floor far from the caster, y / z = caster distances (px) of the two steps toward it
uniform float u_castTop;      // px marched from the lit top of a slab (<= u_cast.x)
uniform vec2  u_form;         // x = px a form caster (occ OCC_CAST) throws its shadow, y = 1: every solid is one (cast.self false)
uniform float u_actor;        // px a mover (a frame px that is not the play layer's own) throws its shadow (1e4 = no cap)
uniform vec4  u_cloud;        // x = 1: the cookie is CLOUD SHADOW, y = aspect on the play plane, z = on the planes behind, w = half-tone band (noise units)
out vec4 o_color;


float parallaxOf(float z) { return PARALLAX_OF(z); }
${V}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${vt(.596078431372549)} && v < ${vt(yt)})); }

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}
float cellF1(vec2 p) {            // distance to the nearest feature point, in cell units
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = i + ivec2(x, y);
    vec2 o = vec2(float(x), float(y)) + vec2(h21(c), h21(c + ivec2(7919, 104729))) - u;
    d = min(d, dot(o, o));
  }
  return sqrt(d);
}

float cookie(vec2 cp) {
  vec2 q = cp * u_cookie.x;
  // domain warp → irregular patches; cell flecks break their rims into leaf-gap dapples
  vec2 wv = vec2(vnoise(q * 1.9 + u_drift.zw + 13.1), vnoise(q * 1.9 - u_drift.zw + 71.9)) - 0.5;
  float n = 0.58 * vnoise(q + wv * 0.9 + u_drift.xy) + 0.28 * vnoise(q * 2.3 - wv * 0.7 + u_drift.zw)
          + 0.14 * vnoise(q * 5.3 + u_drift.xy * 2.1);
  float cell = cellF1(q * 6.5 + wv * 2.5 + u_drift.zw * 2.3);
  float m = n + (0.38 - cell) * 0.20;
  float c = smoothstep(u_cookie.z - u_cookie.w, u_cookie.z + u_cookie.w, m);
  return 1.0 - u_cookie.y * (1.0 - c);
}

// CLOUD SHADOW at the layer position lp of a px (see the header): large masses in two flat levels, translated by
// whole px. behind: a plane behind the play plane shows the field at its own scale and speed (× its parallax).
float cloudCookie(vec2 lp, vec2 par, bool behind, int c) {
  float pk = behind ? clamp(par.x, 0.2, 1.0) : 1.0;
  vec2 p = lp - floor(u_drift.xy * pk);
  vec2 q = vec2(p.x, p.y * (behind ? u_cloud.z : u_cloud.y)) * (u_cookie.x / pk) + float(c) * vec2(7.31, 3.17);
  float n = 0.60 * vnoise(q) + 0.27 * vnoise(q * 2.07 + 17.3) + 0.13 * vnoise(q * 4.3 + 41.7);
  float lv = n >= u_cookie.z + u_cloud.w ? 1.0 : n >= u_cookie.z - u_cloud.w ? 0.5 : 0.0;
  return 1.0 - u_cookie.y * (1.0 - lv);
}

// One caster of the depth-offset shadow: depth zo at t px toward the light → 0..1 (far-end ramp included).
float occl(float zo, float z, float t, bool solid) {
  float gap = z - max(zo, u_clampZ);                       // front decoration casts like an actor would
  if (zo < u_range.y || gap <= u_shadow.y) return 0.0;     // framing fg / empty / not nearer
  // dressing that sits ON a slab (tufts, lips at FRONT depth) shades the slab's hidden top, not its face
  if (solid && zo < u_clampZ - 0.002) return 0.0;
  float reach = gap * u_shadow.x;                          // this occluder's shadow length
  // far-end ramp: at least 4 px wide when soft, so the half-tone band below is ≥ 2 px
  float w = u_shadow.w > 0.0 ? max(4.0, u_shadow.w * (2.0 + 0.6 * reach)) : 1.0e-3;
  return clamp((reach + u_shadow.z - t) / w, 0.0, 1.0);
}

// Depth-offset shadow, 0 = lit … 1 = shadowed, resolved to {0, 0.5, 1} (no dither).
float shadowTerm(ivec2 ip, float z, ivec2 size, bool solid) {
  float len = u_shadow.x;
  float maxT = min((z - u_range.y) * len + u_shadow.z, u_range.x);
  if (maxT < 1.0) return 0.0;
  bool hasMap = u_mapRect.z >= 0;
  float sh = 0.0;
  for (int i = 0; i < STEPS; i++) {
    // every pixel of the first NEAR px, then spreading out to maxT
    float k = float(i - NEAR + 1) / float(STEPS - NEAR);
    float t = i < NEAR ? float(i + 1) : float(NEAR) + (maxT - float(NEAR)) * k * sqrt(k);
    if (t > maxT) break;
    ivec2 q = ip + ivec2(floor(u_toLight * t + 0.5));
    if (hasMap) {
      // the scene's own casters, at the tap's world position (the same at every camera) …
      float zm = texelFetch(u_map, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
      sh = max(sh, occl(zm, z, t, solid));
      // … and whatever the frame drew there (actors, moving props); nothing outside the buffer. A px that is not the
      // play layer's own is a MOVER: it shades no farther than u_actor px
      if (q.x >= 0 && q.y >= 0 && q.x < size.x && q.y < size.y) {
        float zf = texelFetch(u_gAux, q, 0).r;
        if (t <= u_actor || abs(zf - zm) < 0.002) sh = max(sh, occl(zf, z, t, solid));
      }
    } else sh = max(sh, occl(texelFetch(u_gAux, clamp(q, ivec2(0), size - 1), 0).r, z, t, solid));   // z byte / 255 = z; 0 = empty
  }
  return sh < 0.25 ? 0.0 : sh < 0.75 ? 0.5 : 1.0;
}

// Play-plane solids at buffer px q: x = any solid within ${r} px toward the light, y = solid here. The scene's
// own from the world mask (exists outside the view too), the frame's from u_occ (inside the buffer only).
vec2 occAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).rg;
  vec2 o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).rg;
  if (q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).rg);
  return o;
}
// The same for a CASTER d px from its receiver: with a caster map the frame's own solids (u_occ: the movers) count
// only within u_actor px.
float casterAt(ivec2 q, ivec2 hi, float d) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).r;
  float o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
  if (d <= u_actor && q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).r);
  return o;
}

// The exact px from a march sample to the solid its dilated value saw (0 … ${r-1}): the march steps ${r} px at a
// time, so without it the distance to a caster would depend on where in a stride the receiver sits.
float aheadTo(ivec2 q, ivec2 hi) {
  for (int j = 0; j < ${r}; j++) if (occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y > 0.5) return float(j);
  return float(${r-1});
}

// Play-plane cast shadow → sun visibility in {floor, half tone, 1}. here = the solid under this px (its opacity; 0 =
// none): on a FORM CASTER — its own face, or an actor standing in front of it — the march first leaves that body.
float castTerm(ivec2 ip, ivec2 size, bool solid, float here) {
  ivec2 hi = size - 1;
  float fl = u_cast.y, half_ = 0.5 * (1.0 + fl);
  float lvl = 1.0, start = 1.0, spread = u_cast.z, reach = u_cast.x, base = 0.0;
  bool form = isForm(here);
  if (form) {
    if (solid) spread = 0.0;                               // (its own face: one ray, like a slab's)
  } else if (solid) {
    // the face of a slab: how much of its own body lies between this pixel and the light?
    float run = float(${Math.max(r,8)} + 1);                 // (soak is whole px at any frame size: at least 8 px looked at)
    for (int k = 1; k <= ${Math.max(r,8)}; k++) {
      if (occAt(ip + ivec2(floor(u_toLight * float(k) + 0.5)), hi).y < 0.5) { run = float(k); break; }
    }
    if (run > u_soak.y + 0.5) return fl;
    lvl = run <= u_soak.x + 0.5 ? 1.0 : half_;
    start = run; spread = 0.0;
    if (lvl > 0.99) reach = min(reach, u_castTop);
  }
  vec2 p0 = vec2(ip) + 0.5, perp = vec2(-u_toLight.y, u_toLight.x);
  float ta = 1.0e4, tb = 1.0e4;                            // px to the first caster on each ray
  bool own = form;                                         // still inside the form caster this px belongs to
  for (int i = 0; i < 24; i++) {
    float t = start + float(i * ${r});
    vec2 c = p0 + u_toLight * t;
    if (own) {
      if (isForm(occAt(ivec2(floor(c)), hi).y)) continue;  // its own body: not its shadow
      own = false; base = t - 1.0;                         // left it here: the cast distance counts from this point
      // … at the exact px, not the sample: a form caster's reach is a hard length, and measured from a sample it
      // would end one stride sooner or later from column to column (a comb along the shadow's far end)
      for (int k = 1; k < ${r}; k++) {
        float tk = t - float(k);
        if (tk < start || isForm(occAt(ivec2(floor(p0 + u_toLight * tk)), hi).y)) break;
        base = tk - 1.0;
      }
    }
    if (t - base > reach) break;
    vec2 lat = perp * (spread * (t - base + float(${r/2})));
    // (a form caster shades no farther than u_form.x px: past that the ray goes on to the next caster)
    if (ta > 9.0e3) { ivec2 q = ivec2(floor(c + lat)); float o = casterAt(q, hi, t - base); if (o > 0.5 && !(isForm(o) && t - base + aheadTo(q, hi) > u_form.x)) ta = t; }
${t>1?`    if (tb > 9.0e3) { ivec2 q = ivec2(floor(c - lat)); float o = casterAt(q, hi, t - base); if (o > 0.5 && !(isForm(o) && t - base + aheadTo(q, hi) > u_form.x)) tb = t; }
    if (max(ta, tb) < 9.0e3) break;`:`    tb = ta;
    if (ta < 9.0e3) break;`}
  }
  float blk = (ta < 9.0e3 ? 1.0 : 0.0) + (tb < 9.0e3 ? 1.0 : 0.0);
  if (blk < 0.5) return lvl;
  // The umbra lightens with the distance to its caster, in flat steps: black-ish right under a
  // ledge, softer a storey below it — skylight wraps round what is far above. cast.floorFar = cast.floor: one floor.
  float th = (blk > 1.5 ? max(ta, tb) : min(ta, tb)) - (form ? base : start);
  float fd = th < u_castFar.y ? fl : th < u_castFar.z ? 0.5 * (fl + u_castFar.x) : u_castFar.x;
  return min(lvl, blk > 1.5 ? fd : 0.5 * (1.0 + fd));
}

void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(u_gAux, 0);
  float z = texelFetch(u_gAux, ip, 0).r;
  if (z < 0.002 || z > 0.985) { o_color = vec4(1.0); return; }    // empty or sky: fully lit

  float far = smoothstep(u_range.z, u_range.w, z);                  // 0 play plane … 1 background layers
  float strength = u_strength * (1.0 - far);
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${vt(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${vt(_t(n))}) < 0.5);
  }
  float sh = strength > 0.001 ? shadowTerm(ip, z, size, solid) * strength : 0.0;
  float lit = 1.0 - sh;
  if (castOn) lit = min(lit, castTerm(ip, size, solid, occAt(ip, size - 1).y));

  // cookie in the pixel's own layer space, displaced along the light by depth; off on the far layers
  float ckAmt = mix(1.0, u_cast.w, far);
  float ck = 1.0;
  if (u_cookie.y * ckAmt > 0.001) {
    if (u_cloud.x > 0.5) {
      // cloud shadow: at the px's own layer position (the layer's integer scroll), so it is rigid on every plane
      int c = scrollClass(floor(z * 255.0 + 0.5));
      ck = mix(1.0, cloudCookie(vec2(ip + u_clsScroll[c]), u_clsPar[c], z > Z_BEHIND, c), ckAmt);
    } else {
      vec2 lp = (gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z));
      vec2 cp = lp + u_toLight * (z - ${vt(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;function Tt(e,t,n){let r=st(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=n.depth||P,a=J(i),o=_t(i),l=gt(r),u=i.bgStart-.02,d=i.bgStart+.01,f=[i.Z.WALL+.015,i.bgStart],g=m(e,{width:n.width,height:n.height,attachments:[{filter:e.NEAREST}]}),_=m(e,{width:n.width,height:n.height,attachments:[{internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST}]}),v=c(e,s,Ct(a,l),`sun.dilate`),y=c(e,s,St(a,l),`sun.mapDilate`),b={},x=`high`,S={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST},C=Math.min(t&&t.maxTextureSize||4096,8192),w=null,T=null,E=0,D=0,O=0,k=0,A=!1,j=NaN,M=NaN,N=/* @__PURE__ */ new Int32Array(64),F=0,I=new Int32Array([0,0,-1,-1]),L=p(e,{width:1,height:1,data:new Uint8Array([0,0]),...S}),R={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:L,unit:2},u_mapRect:I,u_toLight:/* @__PURE__ */ new Float32Array(2)},ee={u_map:{tex:null,unit:0},u_toLight:R.u_toLight},z={u_gAux:{tex:null,unit:0},u_occ:{tex:_.tex[0],unit:1},u_map:{tex:L,unit:2},u_mapOcc:{tex:L,unit:3},u_mapRect:I,u_camera:/* @__PURE__ */ new Float32Array(2),u_toLight:R.u_toLight,u_shadow:/* @__PURE__ */ new Float32Array(4),u_range:/* @__PURE__ */ new Float32Array(4),u_strength:1,u_clampZ:i.Z.HERO,u_cookie:/* @__PURE__ */ new Float32Array(4),u_drift:/* @__PURE__ */ new Float32Array(4),u_cast:/* @__PURE__ */ new Float32Array(4),u_soak:/* @__PURE__ */ new Float32Array(2),u_castFar:/* @__PURE__ */ new Float32Array(3),u_castTop:192,u_form:/* @__PURE__ */ new Float32Array(2),u_actor:1e4,u_cloud:/* @__PURE__ */ new Float32Array(4),u_clsScroll:/* @__PURE__ */ new Int32Array(16),u_clsPar:(/* @__PURE__ */ new Float32Array(16)).fill(1),u_clsZ:(/* @__PURE__ */ new Float32Array(8)).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},B=(/* @__PURE__ */ new Float32Array(8)).fill(-10),V=(/* @__PURE__ */ new Float32Array(16)).fill(1),te=/* @__PURE__ */ new Int32Array(16),H=t=>{let n=t in ht?t:`high`;return b[n]||(b[n]=c(e,`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,wt(ht[n],n===`low`?1:2,i,l),`sun.`+n))};return H(x),{render(t){let n=t.env||{},a=n.sun||{},o=a.cookie||{},s=a.cast||Et;if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0),a.enabled===!1||!t.gAux)return g.bind(),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0];let c=a.dir||X,p=+c[0]||0,m=+c[1]||0,b=Math.hypot(p,m);b<1e-6?(p=0,m=1):(p/=b,m/=b),z.u_toLight[0]=-p,z.u_toLight[1]=-m;let S=t.camera;z.u_camera[0]=S?Math.floor(S.x):0,z.u_camera[1]=S?Math.floor(S.y):0;let C=kt(a.shadowLength,90*r),P=a.farFade||f;z.u_shadow[0]=C,z.u_shadow[1]=kt(a.bias,.012),z.u_shadow[2]=kt(a.slack,.75),z.u_shadow[3]=Math.max(0,kt(a.softness,.5)),z.u_range[0]=kt(a.maxDist,48*r),z.u_range[1]=kt(a.casterMin,.24),z.u_range[2]=Math.min(kt(P[0],f[0]),u),z.u_range[3]=Math.min(Math.max(kt(P[1],f[1]),z.u_range[2]+.001),d),z.u_clampZ=kt(a.casterClamp,i.Z.HERO),z.u_strength=C>0?Math.min(1,Math.max(0,kt(a.shadowStrength,1))):0;let ne=s.enabled!==!1&&!!t.gAlbedo,U=s.soak||Y;z.u_cast[0]=ne?Math.min(24*l,Math.max(0,kt(s.dist,160*r))):0,z.u_cast[1]=Math.min(1,Math.max(0,kt(s.floor,.2))),z.u_cast[2]=Math.max(0,kt(s.spread,.06)),z.u_cast[3]=Math.min(1,Math.max(0,kt(o.far,0))),z.u_soak[0]=Math.max(0,kt(U[0],2.5)),z.u_soak[1]=Math.max(z.u_soak[0],kt(U[1],6));let W=s.near||Dt;z.u_castFar[0]=Math.min(1,Math.max(z.u_cast[1],kt(s.floorFar,.55))),z.u_castFar[1]=Math.max(0,kt(W[0],40*r)),z.u_castFar[2]=Math.max(z.u_castFar[1],kt(W[1],88*r)),z.u_castTop=Math.max(0,Math.min(z.u_cast[0],kt(s.topDist,z.u_cast[0]))),z.u_form[0]=Math.max(0,Math.min(z.u_cast[0],kt(s.casterDist,48*r))),z.u_form[1]=+(s.self===!1),z.u_actor=Math.max(0,kt(s.actorDist,1e4));let G=Math.max(4,kt(o.scale,140*r)),re=Math.min(.98,Math.max(.02,kt(o.coverage,.55))),K=kt(o.fps,12),ie=+t.time||0,ae=K>0?Math.floor(ie*K)/K:ie,q=o.wind||Ot,oe=Math.hypot(q[0],q[1])||1,se=lt(n,kt(o.speed,0))*ae/G;z.u_cookie[0]=1/G,z.u_cookie[1]=Math.min(1,Math.max(0,kt(o.contrast,0))),z.u_cookie[2]=.5+(.5-re)*.55,z.u_cookie[3]=.004+.03*Math.max(0,kt(o.softness,.5)),z.u_drift[0]=-(q[0]/oe)*se,z.u_drift[1]=-(q[1]/oe)*se,z.u_drift[2]=q[1]/oe*se*.6+11.3,z.u_drift[3]=-(q[0]/oe)*se*.45+4.7;let ce=o.kind===`cloud`;if(z.u_cloud[0]=+!!ce,ce){let e=lt(n,kt(o.speed,0))*ie;z.u_cookie[2]=xt(re),z.u_cloud[1]=Math.min(8,Math.max(.25,kt(o.aspect,1.5))),z.u_cloud[2]=Math.min(8,Math.max(.25,kt(o.farAspect,3))),z.u_cloud[3]=.03*Math.max(0,kt(o.softness,.5)),z.u_drift[0]=q[0]/oe*e,z.u_drift[1]=q[1]/oe*e;let r=t.cls;r?(z.u_clsScroll=r.scroll,z.u_clsPar=r.par,z.u_clsZ=r.z,z.u_clsWorld=r.world,z.u_clsSky=r.sky,z.u_clsCount=r.count):(te[0]=z.u_camera[0]-1,te[1]=z.u_camera[1]-1,z.u_clsScroll=te,z.u_clsPar=V,z.u_clsZ=B,z.u_clsWorld=0,z.u_clsSky=-1,z.u_clsCount=1)}let le=!!w&&!!T;if(le&&T&&(A||j!==z.u_toLight[0]||M!==z.u_toLight[1]))A=!1,F=0,j=z.u_toLight[0],M=z.u_toLight[1],ee.u_map.tex=w,T.bind(),y.use(),y.set(ee),h(e);else if(le&&T&&F>0){ee.u_map.tex=w,T.bind(),y.use(),y.set(ee),e.enable(e.SCISSOR_TEST);for(let t=0;t<F;t++){let n=Math.max(0,N[t*4]-l),r=Math.max(0,N[t*4+1]-l),i=Math.min(E,N[t*4]+N[t*4+2]+l),a=Math.min(D,N[t*4+1]+N[t*4+3]+l);i<=n||a<=r||(e.scissor(n,r,i-n,a-r),h(e))}e.disable(e.SCISSOR_TEST),F=0}I[0]=z.u_camera[0]-1-O,I[1]=z.u_camera[1]-1-k,I[2]=le?E-1:-1,I[3]=le?D-1:-1;let ue=le&&T?T.tex[0]:L;z.u_cast[0]>.5&&(R.u_gAlbedo.tex=t.gAlbedo,R.u_gAux.tex=t.gAux,R.u_mapOcc.tex=ue,_.bind(),v.use(),v.set(R),h(e)),z.u_gAux.tex=t.gAux,z.u_map.tex=le?w:L,z.u_mapOcc.tex=ue,g.bind();let de=H(t.quality||x);return de.use(),de.set(z),h(e),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0]},setCasterMap(t,n=0,r=0,i=0,a=0){return!t||!(n>0&&r>0)||n>C||r>C||t.length<n*r*2?(w&&e.deleteTexture(w),T&&T.dispose(),w=null,T=null,E=D=0,!1):(e.pixelStorei(e.UNPACK_ALIGNMENT,1),!w||!T||n!==E||r!==D?(w&&e.deleteTexture(w),T&&T.dispose(),w=p(e,{width:n,height:r,data:t,...S}),T=m(e,{width:n,height:r,attachments:[S]}),E=n,D=r):(e.bindTexture(e.TEXTURE_2D,w),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,r,e.RG,e.UNSIGNED_BYTE,t)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),O=i|0,k=a|0,A=!0,!0)},updateCasterMap(t,n,r,i,a,o){if(!w||!T||n!==E||!t||t.length<E*D*2)return!1;let s=Math.max(0,r|0),c=Math.max(0,i|0),l=Math.min(E,(r|0)+(a|0)),u=Math.min(D,(i|0)+(o|0));return l<=s||u<=c||(e.bindTexture(e.TEXTURE_2D,w),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_ROW_LENGTH,E),e.pixelStorei(e.UNPACK_SKIP_PIXELS,s),e.pixelStorei(e.UNPACK_SKIP_ROWS,c),e.texSubImage2D(e.TEXTURE_2D,0,s,c,l-s,u-c,e.RG,e.UNSIGNED_BYTE,t),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),F>=16?A=!0:(N[F*4]=s,N[F*4+1]=c,N[F*4+2]=l-s,N[F*4+3]=u-c,F++)),!0},objZByte:o,get hasCasterMap(){return!!w},setQuality(e){x=e in ht?e:`high`,H(x)},get occluderTexture(){return _.tex[0]},dispose(){g.dispose(),_.dispose(),w&&e.deleteTexture(w),T&&T.dispose(),e.deleteTexture(L),e.deleteProgram(v.program),e.deleteProgram(y.program);for(let t in b)e.deleteProgram(b[t].program)}}}const Et=Object.freeze({}),Y=[2.5,6],Dt=[40,88],X=[.35,.94],Ot=[1,.25],kt=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,At=63.75;function jt(e){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
const float DMAX = ${At.toFixed(2)};
const float TAU = 6.283185307179586;
${e?`
vec3 enc(vec3 v) { return v; }
vec3 dec(vec3 v) { return v; }
vec3 encOut(vec3 v) { return v; }
vec3 decOut(vec3 v) { return v; }
float encTaps(float n) { return n; }
const float ALPHA_MIN = 0.003;
`:`
vec3 enc(vec3 v) { return sqrt(clamp(v * (1.0 / ${64 .toFixed(1)}), 0.0, 1.0)); }
vec3 dec(vec3 v) { return v * v * ${64 .toFixed(1)}; }
vec3 encOut(vec3 v) { return sqrt(clamp(v * (1.0 / ${16 .toFixed(1)}), 0.0, 1.0)); }
vec3 decOut(vec3 v) { return v * v * ${16 .toFixed(1)}; }
float encTaps(float n) { return n / 255.0; }
const float ALPHA_MIN = 0.006;
`}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`}const Mt=`
uniform sampler2D u_skyMap;
uniform vec4 u_skyCol;        // rgb = env.gi.sky x scale (linear radiance); a > 0.5: the map is in use
uniform ivec2 u_skyOff;       // buffer px -> map texel
// add the baked sky light to a pixel's fluence Fo and to its first moment M (luminance-weighted direction)
void addSky(inout vec3 Fo, inout vec2 M) {
  if (u_skyCol.a < 0.5) return;
  ivec2 q = clamp(ivec2(gl_FragCoord.xy) + u_skyOff, ivec2(0), textureSize(u_skyMap, 0) - 1);
  vec4 sm = texelFetch(u_skyMap, q, 0);
  vec3 S = u_skyCol.rgb * (sm.r * sm.r);
  Fo += S;
  M += (sm.gb * 255.0 - 128.0) * (luma(S) / 127.0);
}
`,Nt=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${Mt}
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 uv = (gl_FragCoord.xy + u_par) * 0.5 * u_c0Inv;
  vec4 c = textureLod(u_c0, uv, 0.0);
  vec2 d = vec2(0.0);
#ifdef DIR
  d = textureLod(u_c0dir, uv, 0.0).rg;
#endif
  if (u_skyCol.a > 0.5) {
    vec3 Fo = decOut(c.rgb);
    vec2 M = d * luma(Fo);
    addSky(Fo, M);
    c.rgb = encOut(Fo);
    d = M / (luma(Fo) + 1e-5);
    float l = length(d);
    if (l > 1.0) d /= l;
  }
  o_fluence = vec4(c.rgb, 1.0);
#ifdef DIR
  o_dir = vec4(d, 0.0, 1.0);
#endif
}
`,Pt=`
uniform sampler2D u_field;
uniform vec2 u_size;
uniform vec2 u_invSize;
bool probePos(ivec2 pi, float s, vec2 poff, float maxReloc, out vec2 X, out vec2 dd) {
  vec2 xn = (vec2(pi) + 0.5) * s + poff;
  ivec2 px = clamp(ivec2(floor(xn)), ivec2(0), ivec2(u_size) - 1);
  vec4 f = texelFetch(u_field, px, 0);
  X = vec2(px) + 0.5;
  dd = f.rg * DMAX;
  if (f.g > 0.0) return true;
  if (f.b + f.a == 0.0) return false;
  vec2 off = floor(f.ba * 255.0 + 0.5) - 128.0;
  if (dot(off, off) > maxReloc * maxReloc) return false;
  px += ivec2(off);
  X = vec2(px) + 0.5;
  dd = texelFetch(u_field, px, 0).rg * DMAX;
  return true;
}
`,Ft=`
${Pt}
uniform float u_s;         // this cascade: probe spacing, lattice offset, relocation reach
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_NUi;       // probes per axis, upper cascade
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_visTest;
out vec4 o_link;

bool visible(vec2 a, vec2 b) {
  vec2 dv = b - a;
  float len = length(dv);
  if (len < 0.75) return true;
  vec2 dir = dv / len;
  float t = 0.0;
  for (int i = 0; i < 20; i++) {
    float d = textureLod(u_field, (a + dir * t) * u_invSize, 0.0).g * DMAX;
    if (d < 0.75) return false;
    t += max(d - 0.5, 1.0);
    if (t >= len) return true;
  }
  return false;
}

void main() {
  ivec2 pi = ivec2(gl_FragCoord.xy);
  vec2 X, dd;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) { o_link = vec4(0.0); return; }
  vec2 u = (X - u_poffU) / u_sU - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  ivec2 i0 = ivec2(fl);
  float w[4];
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = i0 + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    w[k] = 0.0;
    if (bw <= 0.0 || ip.x < 0 || ip.y < 0 || ip.x >= u_NUi.x || ip.y >= u_NUi.y) continue;
    vec2 P, d2;
    if (!probePos(ip, u_sU, u_poffU, u_maxRelocU, P, d2)) continue;
    if (u_visTest > 0.5 && !visible(X, P)) continue;
    w[k] = bw;
  }
  float r0 = w[0] + w[1];
  float r1 = w[2] + w[3];
  float tot = r0 + r1;
  o_link = vec4(r0 > 0.0 ? w[1] / r0 : 0.0, r1 > 0.0 ? w[3] / r1 : 0.0,
                tot > 0.0 ? r1 / tot : 0.0, tot > 0.0 ? 1.0 : 0.5);
}
`,It=`
${Pt}
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_N;           // probes per axis
uniform ivec2 u_fcOff;       // texel offset of probe (0,0): cascade 0 sits in a padded texture
uniform int u_T;             // direction tiles per axis (2^c)
uniform float u_s;           // probe spacing (px)
uniform vec2 u_poff;         // lattice offset (world anchoring)
uniform float u_maxReloc;
uniform float u_t0;          // interval start
uniform float u_t1;          // interval end incl. overlap (1e9 on the top cascade)
uniform vec2 u_winA;         // (start, 1/width) of the fade-in ramp  (hand-over from cascade c-1)
uniform vec2 u_winB;         // (start, 1/width) of the fade-out ramp (hand-over to cascade c+1)
uniform float u_angStep;     // TAU / rays
uniform float u_minStep;
uniform float u_hit;         // 0.5 + minStep/4: a 1 px wall is then thicker than any step across it
uniform int u_maxSteps;
uniform vec3 u_sky;
uniform float u_skyBelow;
uniform float u_sigma;       // absorption per px (distance falloff)
uniform vec2 u_absorb;       // absorbing fraction of an emitter pixel: x = play plane, y = emit-only
#ifndef TOP
uniform sampler2D u_upper;
#ifdef UDIR
uniform sampler2D u_upperDir; // first angular moment per stored direction of the upper cascade
#endif
uniform sampler2D u_link;
uniform vec2 u_NU;           // probes per axis of the upper cascade
uniform int u_TU;            // its tiles per axis
uniform vec2 u_invTexU;
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_tB;          // nominal end of this interval = start of the upper one
uniform vec2 u_upShift;      // probe-index offset into the upper cascade's texture when that one was
                             // rendered on an earlier frame with another lattice base (cadence)
#endif
layout(location = 0) out vec4 o_rad;
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

const int MEDIUM_STEPS = 64;
float g_taps;
vec2 g_P[4];                 // lattice positions of the 4 parent probes
float g_pw[4];               // their normalised merge weights (all 0: nobody above)

float ramp(float t, vec2 w) {
  float x = clamp((t - w.x) * w.y, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

// Share of the emissive medium at p that the parent cascade will deliver to this probe: each
// parent fades in with ITS distance to p, so the hand-over sums to exactly one.
float fadeOut(vec2 p) {
#if defined(TOP) || defined(BFIX)
  return 0.0;
#else
  float u = 0.0;
  for (int i = 0; i < 4; i++) u += g_pw[i] * ramp(distance(p, g_P[i]), u_winB);
  return u;
#endif
}

vec3 sky(vec2 dir) { return u_sky * mix(u_skyBelow, 1.0, clamp(0.5 - dir.y, 0.0, 1.0)); }

// March O + dir·[tStart, tMax]. Solids terminate the ray (surface radiance, T = 0); the emissive
// medium emits/absorbs with the interval windows; leaving the buffer returns the sky (T = 0).
// tBase = distance of O from the probe (windows and absorption are measured from the probe).
vec4 march(vec2 O, vec2 dir, float tStart, float tMax, float tBase) {
  vec2 tb = (mix(vec2(0.0), u_size, step(vec2(0.0), dir)) - O) / dir;
  float tExit = min(tb.x, tb.y);
  float tEnd = min(tMax, tExit);
  float t = tStart;
  vec3 LA = vec3(0.0), LB = vec3(0.0);
  float TA = 1.0, TB = 1.0;          // transmittance for everything behind (absorption only)
  float EA = 1.0, EB = 1.0;          // self-occlusion INSIDE the emitter the ray is crossing (its emission
                                     // saturates at its radiance); reset when the ray leaves it
  bool done = t >= tEnd;
  if (!done) {
    // u_maxSteps bounds the steps through EMPTY space (a ray that needs more is skimming a wall).
    // Steps inside an emitter are 1 px by construction and do not count: a ray may cross a
    // 30 px sign and go on (up to MEDIUM_STEPS such steps), instead of dying inside it.
    int budget = u_maxSteps;
    for (int i = 0; i < u_maxSteps + MEDIUM_STEPS; i++) {
      vec2 p = O + dir * t;
      vec2 d = textureLod(u_field, p * u_invSize, 0.0).rg * DMAX;
      g_taps += 1.0;
      if (d.y < u_hit) {
        vec4 s = textureLod(u_surf, (p + dir * 0.75) * u_invSize, 0.0);
        g_taps += 1.0;
        return vec4(LA + dec(s.rgb / max(s.a, 0.25)) * (TA * exp(-u_sigma * (t + tBase))), 0.0);
      }
      float st = max(min(d.x - 1.0, d.y - 0.5), u_minStep);
      bool inside = false;
      if (d.x < 2.0) {
        st = min(st, 1.0);
        if (d.x < 1.25) {
          vec4 v = textureLod(u_vol, p * u_invSize, 0.0);
          g_taps += 1.0;
          float va = abs(v.a);
          if (va > 0.001) {
            inside = true;
            // An emitter pixel EMITS like a surface of opacity va (a ray through one emitter
            // saturates at its radiance) but ABSORBS light from behind — other emitters
            // included — only with the fraction u_absorb.x (play plane) / u_absorb.y (emit-only
            // background emitters, v.a < 0).
            float tt = t + tBase;
            vec3 S = dec(v.rgb) * (exp(-u_sigma * tt) / va);
            float a = min(va * min(st, tEnd - t), 1.0);    // the last step is clipped to the interval
            float f = v.a > 0.0 ? u_absorb.x : u_absorb.y;
            float wA = ramp(tt, u_winA);
            float aA = a * wA;
            float aB = aA * (1.0 - fadeOut(p));
            float kA = 1.0 - aA * f, kB = 1.0 - aB * f;
            LA += S * (TA * EA * aA); TA *= kA; EA *= (1.0 - aA) / max(kA, 1e-4);
            LB += S * (TB * EB * aB); TB *= kB; EB *= (1.0 - aB) / max(kB, 1e-4);
            if (TB < 0.01) return vec4(LB, 0.0);
          }
        }
      }
      t += st;
      if (t >= tEnd) { done = true; break; }
      if (!inside) {
        EA = 1.0; EB = 1.0;
        if (--budget <= 0) break;
      }
    }
    if (!done) return vec4(LA, 0.0);        // out of steps (skimming a wall): treat as blocked
  }
  if (tExit <= tMax) return vec4(LA + sky(dir) * TA, 0.0);
  return vec4(LB, TB);
}

void main() {
  ivec2 fc = ivec2(gl_FragCoord.xy) - u_fcOff;
  ivec2 tile = fc / u_N;
  ivec2 pi = fc - tile * u_N;
  int bin = tile.y * u_T + tile.x;
  vec2 X, dd;
  g_taps = 1.0;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) {
#ifdef C0
    o_rad = vec4(0.0);
#else
    o_rad = vec4(0.0, 0.0, 0.0, encTaps(g_taps));
#endif
#ifdef DIR
    o_dir = vec4(0.0, 0.0, g_taps, 0.0);
#endif
    return;
  }
  float safe = min(dd.x - 1.0, dd.y - 0.5);    // radius around the probe known to be empty

#ifndef TOP
  vec4 lk = texelFetch(u_link, pi, 0);
  g_taps += 1.0;
  bool hasUp = lk.a > 0.75;
  vec2 ui = floor((X - u_poffU) / u_sU - 0.5);
  float hu = hasUp ? 1.0 : 0.0;
  g_pw[0] = hu * (1.0 - lk.b) * (1.0 - lk.r); g_pw[1] = hu * (1.0 - lk.b) * lk.r;
  g_pw[2] = hu * lk.b * (1.0 - lk.g);         g_pw[3] = hu * lk.b * lk.g;
  for (int k = 0; k < 4; k++) g_P[k] = (ui + vec2(float(k & 1), float(k >> 1)) + 0.5) * u_sU + u_poffU;
#ifdef BFIX
  for (int k = 0; k < 4; k++) {
    if (g_pw[k] > 0.0) {
      vec2 d2;
      probePos(ivec2(ui) + ivec2(k & 1, k >> 1), u_sU, u_poffU, u_maxRelocU, g_P[k], d2);
      g_taps += 1.0;
    }
  }
#else
  vec2 tapA = clamp(ui + vec2(lk.r, 0.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
  vec2 tapB = clamp(ui + vec2(lk.g, 1.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
#endif
#endif

  vec3 sum = vec3(0.0);
  vec2 dsum = vec2(0.0);
  for (int k = 0; k < 4; k++) {
    int r = bin * 4 + k;
    float ang = (float(r) + 0.5) * u_angStep;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec3 rad;
    vec2 mom;                                   // luminance-weighted direction of this ray's light
#ifdef TOP
    rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
    mom = dir * luma(rad);
#else
    vec2 org = vec2(float(r % u_TU), float(r / u_TU)) * u_NU;
#ifdef BFIX
    if (hasUp) {
      rad = vec3(0.0);
      mom = vec2(0.0);
      vec2 a = X + dir * u_t0;
      for (int j = 0; j < 4; j++) {
        if (g_pw[j] <= 0.0) continue;
        vec2 seg = g_P[j] + dir * u_tB - a;
        float len = max(length(seg), 1e-3);
        vec4 m = march(a, seg / len, max(0.0, safe - u_t0), len, u_t0);
        vec2 mm = dir * luma(m.rgb);
        if (m.a > 0.0) {
          vec2 tuv = (org + clamp(ui + vec2(float(j & 1), float(j >> 1)) + u_upShift, vec2(0.0), u_NU - 1.0) + 0.5) * u_invTexU;
          vec3 up = m.a * dec(textureLod(u_upper, tuv, 0.0).rgb);
          g_taps += 1.0;
#ifdef UDIR
          mm += m.a * textureLod(u_upperDir, tuv, 0.0).rg;
          g_taps += 1.0;
#else
          mm += dir * luma(up);
#endif
          m.rgb += up;
        }
        rad += m.rgb * g_pw[j];
        mom += mm * g_pw[j];
      }
    } else {
      rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
      mom = dir * luma(rad);
    }
#else
    vec4 m = march(X, dir, max(u_t0, safe), u_t1, 0.0);
    mom = dir * luma(m.rgb);
    if (m.a > 0.0 && hasUp) {
      vec3 up = m.a * dec(mix(textureLod(u_upper, (org + tapA) * u_invTexU, 0.0).rgb,
                              textureLod(u_upper, (org + tapB) * u_invTexU, 0.0).rgb, lk.b));
      g_taps += 2.0;
#ifdef UDIR
      mom += m.a * mix(textureLod(u_upperDir, (org + tapA) * u_invTexU, 0.0).rg,
                       textureLod(u_upperDir, (org + tapB) * u_invTexU, 0.0).rg, lk.b);
      g_taps += 2.0;
#else
      mom += dir * luma(up);
#endif
      m.rgb += up;
    }
    rad = m.rgb;
#endif
#endif
    sum += rad;
    dsum += mom;
  }
#ifdef C0
  o_rad = vec4(enc(sum * 0.25), 1.0);          // a = valid probe (mip chain → fill of solid pixels)
#else
  o_rad = vec4(enc(sum * 0.25), encTaps(g_taps));
#endif
#ifdef DIR
  o_dir = vec4(dsum * 0.25, g_taps, 1.0);
#endif
}
`,Lt=`
${Pt}
uniform sampler2D u_c0;      // LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;   // LINEAR_MIPMAP_LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform float u_solidDepth;
uniform float u_s;
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_N;
uniform ivec2 u_c0Off;       // texel of probe (0,0) in the padded cascade-0 texture (keeps its
uniform vec2 u_c0Inv;        // mip chain aligned to the world: no crawl in the fill when panning)
uniform vec2 u_guard;        // output (buffer) px -> scene px
${Mt}
layout(location = 0) out vec4 o_fluence;

void fetchProbe(vec2 pos, out vec3 F, out vec2 V) {
#ifdef HALF
  vec2 u = (pos - u_poff) / u_s - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  vec3 accF = vec3(0.0); vec2 accV = vec2(0.0); float wsum = 0.0;
  vec3 anyF = vec3(0.0); vec2 anyV = vec2(0.0); float anyW = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = ivec2(fl) + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (ip.x < 0 || ip.y < 0 || ip.x >= u_N.x || ip.y >= u_N.y) continue;
    vec2 P, dd;
    if (!probePos(ip, u_s, u_poff, u_maxReloc, P, dd)) continue;
    vec3 c = dec(texelFetch(u_c0, ip + u_c0Off, 0).rgb);
    vec2 v = vec2(0.0);
#ifdef DIR
    v = texelFetch(u_c0dir, ip + u_c0Off, 0).rg;
#endif
    float aw = bw + 1e-4;
    anyF += c * aw; anyV += v * aw; anyW += aw;
    if (textureLod(u_field, mix(pos, P, 0.333) * u_invSize, 0.0).g * DMAX < 0.75) continue;   // wall between
    if (textureLod(u_field, mix(pos, P, 0.667) * u_invSize, 0.0).g * DMAX < 0.75) continue;
    accF += c * bw; accV += v * bw; wsum += bw;
  }
  if (wsum > 1e-4) { F = accF / wsum; V = accV / wsum; }
  else if (anyW > 0.0) { F = anyF / anyW; V = anyV / anyW; }
  else { F = vec3(0.0); V = vec2(0.0); }
#else
  ivec2 ip = ivec2(pos - u_guard) + u_c0Off;
  F = dec(texelFetch(u_c0, ip, 0).rgb);
  V = vec2(0.0);
#ifdef DIR
  V = texelFetch(u_c0dir, ip, 0).rg;
#endif
#endif
}

void main() {
  vec2 fc = gl_FragCoord.xy + u_guard;                               // scene px
  ivec2 px = ivec2(fc);
  vec4 f = texelFetch(u_field, px, 0);
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  float att = 1.0;
  if (f.g > 0.0) {
    fetchProbe(fc, F, V);
  } else if (f.b + f.a > 0.0) {
    float depth = length(floor(f.ba * 255.0 + 0.5) - 128.0);        // px to the nearest free pixel
    att = exp(-max(depth - 1.0, 0.0) / u_solidDepth);
    if (att > 0.003) {
      vec2 uv = ((fc - u_poff) / u_s + vec2(u_c0Off)) * u_c0Inv;   // this pixel in cascade-0 texture space
      // lod = log2(3·depth): the coarser of the two blended levels then always reaches a free
      // pixel. Capped at 32 px blocks: that is how far the mip chain is aligned to the world.
      float cap = 5.0 - log2(u_s);
      float lod = log2(3.0 * depth / u_s);
      vec4 c = textureLod(u_c0, uv, min(lod, cap));
      if (c.a > 1e-4) {
        F = dec(c.rgb / c.a);
#ifdef DIR
        V = textureLod(u_c0dir, uv, min(lod, cap)).rg / c.a;
#endif
        if (lod > cap) att *= min(c.a * 8.0, 1.0);  // deeper than the cap: fade out with coverage
      }
    }
  }
  // what the cascades found (attenuated inside solids) plus the scene's baked sky light; the direction is the
  // luminance-weighted mean of both (without the map this is V / luma(F))
  vec3 Fo = F * att;
  vec2 M = V * att;
  addSky(Fo, M);
  o_fluence = vec4(encOut(Fo), 1.0);
#ifdef DIR
  M /= luma(Fo) + 1e-5 * max(att, 1e-3);
  float l = length(M);
  o_dir = vec4(l > 1.0 ? M / l : M, 0.0, 1.0);
#endif
}
`,Rt={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},zt={high:{s0:1,L0:1,n:5,wide:!1,fix:`bilinear`,overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:`bilinear`,overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},Bt=[1,32,16,8,4,2,1],Vt=[1,16,8,4,2,1],Ht=[1,8,4,2,1],Ut=Object.freeze({}),Wt=/* @__PURE__ */ new Float32Array(4),Gt=(e,t)=>(e%t+t)%t;function Kt(e,t,n,r={}){let i=Math.max(16,n.width|0),a=Math.max(16,n.height|0),o=!!t.floatTargets,l={...g(e,t),filter:e.LINEAR},u={internalFormat:e.RGBA8UI,format:e.RGBA_INTEGER,type:e.UNSIGNED_BYTE},d=jt(o),f=o?`#define DIR
`:``,_=r.cellPx===2?2:1,v=_===2?`#define COV
`:``,y=0,b=i,x=a,S=1,C={};function w(t,n,r=``,i=`scene`){let a=C[t];if(a)return a;a=c(e,s,d+r+n,`gi.`+t),a.use();for(let t in Rt)a.loc[t]!=null&&e.uniform1i(a.loc[t],Rt[t]);return a.sizeInt=/uniform ivec2 u_size/.test(n),a.space=i,a.sizeEpoch=0,C[t]=a,a}function T(t){if(t.use(),t.sizeEpoch===S)return;t.sizeEpoch=S;let n=t.space===`buf`?i:b,r=t.space===`buf`?a:x;t.loc.u_size!=null&&(t.sizeInt?e.uniform2i(t.loc.u_size,n,r):e.uniform2f(t.loc.u_size,n,r)),t.loc.u_invSize!=null&&e.uniform2f(t.loc.u_invSize,1/n,1/r)}function E(t,n){e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n)}let D={internalFormat:e.RG16F,format:e.RG,type:e.HALF_FLOAT,filter:e.LINEAR},O=m(e,{width:i,height:a,attachments:o?[l,D]:[l]}),k=p(e,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),A=Math.ceil(i/2)+1,j=Math.ceil(a/2)+1,M=null,N=null,P=null,F=w(`prep`,`
uniform sampler2D u_scene;     // rgb = linear emitted radiance, a = occluder opacity (< 0: emit-only background emitter)
uniform sampler2D u_albedo;    // gAlbedo (sRGB) for the bounce, or a 1x1 grey
uniform sampler2D u_prev;      // last frame's output fluence (buffer size)
uniform ivec2 u_size;          // scene size (buffer + 2 · guard)
uniform ivec2 u_prevShift;     // integer camera delta since last frame - guard
uniform ivec2 u_prevSize;      // size of u_prev
uniform ivec2 u_albOff;        // scene px -> u_albedo texel
uniform float u_bounce;        // env.gi.bounce (1 = physically plausible), 0 = off
uniform float u_sceneScale;
uniform float u_emitMin;       // emission below this (max channel) is ignored
uniform float u_opq;           // 1 / radiance at which an emitter pixel becomes opaque
uniform float u_edgeFade;      // 1 / width (px) of the band along the scene edge in which emission fades in (0 = off)
layout(location = 0) out vec4 o_surf;
layout(location = 1) out vec4 o_vol;

// premultiplied emission + emission opacity of one non-solid pixel; z = 1 when it is an
// emit-only (background) emitter
// Emission fades in over the outermost px of the scene (the far side of the guard band): an emitter that scrolls
// into the scene then raises the far light over several frames of camera travel instead of in one.
float edgeGain(ivec2 q) {
  if (u_edgeFade <= 0.0) return 1.0;
  vec2 d = min(vec2(q) + 0.5, vec2(u_size - q) - 0.5);
  return clamp(min(d.x, d.y) * u_edgeFade, 0.0, 1.0);
}

vec4 medium(vec4 s, ivec2 q, out float bg) {
  vec3 e = max(s.rgb, 0.0) * (u_sceneScale * edgeGain(q));
  float l = max(e.r, max(e.g, e.b));
  float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
#ifdef COV
  // half-resolution scene (HALF_DOWN): rgb = the radiance of the emitting part of the 2x2 block, |a| = 0.05 +
  // 0.4 x the share of the block it covers, sign = emit-only. Opacity x coverage is the block's mean medium.
  a *= clamp((abs(s.a) - 0.05) * 2.5, 0.0, 1.0);
  a = 1.0 - (1.0 - a) * (1.0 - a);          // a ray crosses 2 px of it per cell
  bg = s.a < -0.01 ? a : 0.0;
#else
  bg = s.a < -0.25 ? a : 0.0;
#endif
  return vec4(e * a, a);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(u_scene, p, 0);
  if (c.a >= 0.5) {
    vec3 e = max(c.rgb, 0.0) * (u_sceneScale * edgeGain(p));
    if (u_bounce > 0.0) {
      ivec2 q = p + u_prevShift;
      if (q.x >= 0 && q.y >= 0 && q.x < u_prevSize.x && q.y < u_prevSize.y) {
        vec3 alb = texelFetch(u_albedo, clamp(p + u_albOff, ivec2(0), textureSize(u_albedo, 0) - 1), 0).rgb;
        alb = alb * alb * (0.305 + 0.695 * alb);          // cheap sRGB → linear
        // Flatland Lambert: radiance = albedo · irradiance / 2, irradiance = 2 · (fluence that
        // arrives from the open side). The fluence next to a wall already contains the wall's
        // own radiance in half of its directions; solving that out gives the factor below and
        // keeps the feedback loop stable for any albedo ≤ 1.
        vec3 k = alb * u_bounce;
        e += 2.0 * k / (1.0 + k) * max(decOut(texelFetch(u_prev, q, 0).rgb) - 0.5 * e, 0.0);
      }
    }
    o_surf = vec4(enc(e), 1.0);
    o_vol = vec4(0.0);
    return;
  }
  // free pixel: normalised 3x3 binomial of the medium (solid neighbours neither give nor take)
  float bg;
  vec4 acc = medium(c, p, bg) * 4.0;
  float nb = bg * 4.0;           // emit-only share of the opacity
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      vec4 s = texelFetch(u_scene, q, 0);
      if (s.a < 0.5) { acc += w * medium(s, q, bg); nb += w * bg; n += w; }
    }
  }
  acc /= n;
  o_surf = vec4(0.0);
  // a pixel whose medium is purely emit-only is stored with a negative opacity
  o_vol = vec4(enc(acc.rgb), nb >= acc.a * n * 0.999 ? -acc.a : acc.a);
}
`,v),I=w(`seed`,`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`),L=w(`jfa`,`
uniform usampler2D u_seeds;
uniform ivec2 u_fsize;     // size of the seed texture
uniform int u_step;
out uvec4 o_seed;
const int NONE = 1 << 20;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uint flag = texelFetch(u_seeds, p, 0).r & 0x80u;
  ivec2 bestA = ivec2(NONE);          // offsets from p
  ivec2 bestB = ivec2(NONE);
  int dA = 0x3FFFFFFF;
  int dB = 0x3FFFFFFF;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 o = ivec2(i, j) * u_step;
      ivec2 q = p + o;
      if (q.x < 0 || q.y < 0 || q.x >= u_fsize.x || q.y >= u_fsize.y) continue;
      uvec4 v = texelFetch(u_seeds, q, 0);
      ivec2 ca = ivec2(NONE);
      if ((v.r & 0x80u) != flag) ca = o;              // q itself is of the opposite solidity
      else if ((v.r & 0x7Fu) != 0u) ca = o + ivec2(int(v.r & 0x7Fu), int(v.g)) - 64;
      if (abs(ca.x) <= 63 && abs(ca.y) <= 63) {
        int d = ca.x * ca.x + ca.y * ca.y;
        if (d < dA) { dA = d; bestA = ca; }
      }
      if (v.b != 0u) {
        ivec2 cb = o + ivec2(int(v.b), int(v.a)) - 64;
        if (abs(cb.x) <= 63 && abs(cb.y) <= 63) {
          int d = cb.x * cb.x + cb.y * cb.y;
          if (d < dB) { dB = d; bestB = cb; }
        }
      }
    }
  }
  bool hasA = dA < 0x3FFFFFFF, hasB = dB < 0x3FFFFFFF;
  o_seed = uvec4(flag | (hasA ? uint(bestA.x + 64) : 0u), hasA ? uint(bestA.y + 64) : 0u,
                 hasB ? uint(bestB.x + 64) : 0u, hasB ? uint(bestB.y + 64) : 0u);
}
`),R=w(`dist`,`
uniform usampler2D u_seeds;
uniform float u_reach;     // distance the flood is guaranteed to have covered (unreached = this far)
out vec4 o_field;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uvec4 v = texelFetch(u_seeds, p, 0);
  bool hasA = (v.r & 0x7Fu) != 0u;
  vec2 a = vec2(float(v.r & 0x7Fu), float(v.g)) - 64.0;        // offset to the nearest pixel of the other solidity
  float dE = v.b == 0u ? u_reach : min(length(vec2(float(v.b), float(v.a)) - 64.0), u_reach);
  if ((v.r & 0x80u) != 0u) {
    vec2 off = hasA ? a : vec2(-128.0);
    o_field = vec4(dE / DMAX, 0.0, (off + 128.0) / 255.0);
  } else {
    float dS = hasA ? min(length(a), u_reach) : u_reach;
    o_field = vec4(dE / DMAX, dS / DMAX, 128.0 / 255.0, 128.0 / 255.0);
  }
}
`);function ee(){return M||(M={prep:m(e,{width:b,height:x,attachments:[l,l]}),vol2:null,jfa:[m(e,{width:b,height:x,attachments:[u]}),m(e,{width:b,height:x,attachments:[u]})],field:m(e,{width:b,height:x,attachments:[{filter:e.LINEAR}]})},Ee++,Ce=``,ze.live.includes(`shared`)||ze.live.push(`shared`),M)}function z(){M&&(M.prep.dispose(),M.vol2&&M.vol2.dispose(),M.jfa[0].dispose(),M.jfa[1].dispose(),M.field.dispose(),M=null,Ce=``)}let B={},V={},te={};function H(e){return te[e]||(te[e]=V[e]||{...zt[e],...r.tiers&&r.tiers[e]})}function ne(e){return B[e]||U(e)}function U(t){let n=H(t),r=e=>n.sp&&n.sp[e]>0?n.sp[e]|0:n.s0*(1<<e),s=n.altFrom==null?99:Math.max(1,n.altFrom|0),c=String(n.fix),u=c===`bilinear`?0:/^bilinear:\d+$/.test(c)?+c.slice(9):99,d=/^bilinear<\d+$/.test(c)?+c.slice(9):0,p=e=>e>=u||e<d,h=e=>n.L0*(4**(e+1)-1)/3,g=e=>n.overlap*r(e+1),_=[];for(let t=0;t<n.n;t++){let c=r(t),u=1<<t,d=t===n.n-1,f=c===1?i:Math.ceil(i/c)+1,v=c===1?a:Math.ceil(a/c)+1,y=t<=1&&o,b=t===0&&o&&n.n>1,x=p(t)&&!d,S=t>0&&p(t-1),C=`casc`+(d?`T`:``)+(y?`D`:``)+(b?`U`:``)+(x?`B`:``);_.push({c:t,s:c,T:u,nx:f,ny:v,top:d,tw:f*u,th:v*u,shift:c===1?0:-.5,maxReloc:c===1?0:.75*c,t0:t===0?0:h(t-1),tB:h(t),t1:d?1e9:h(t)+g(t),bfix:x,winA:t===0||S?[-1e6,1]:[h(t-1),1/g(t-1)],winB:d||x?[1e9,1]:[h(t),1/g(t)],angStep:Math.PI*2/4**(t+1),rays:4**(t+1),minStep:n.minStep[Math.min(t,n.minStep.length-1)],maxSteps:n.maxSteps[Math.min(t,n.maxSteps.length-1)],prog:w(C+(t===0?`0`:``),It,(d?`#define TOP
`:``)+(t===0?`#define C0
`:``)+(y?`#define DIR
`:``)+(b?`#define UDIR
`:``)+(x?`#define BFIX
`:``)),pad:t===0?32/c:0,target:m(e,{width:f*u+(t===0?32/c:0),height:v*u+(t===0?32/c:0),attachments:y?[l,t===0?l:D]:[l]}),link:d?null:m(e,{width:f,height:v,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(n.per&&n.per[t])|0||(t>=s?2:1)),ph:n.ph&&n.ph[t]!=null?n.ph[t]|0:t&1,perM:n.perMove?Math.max(1,n.perMove[t]|0):0,phM:n.phMove&&n.phMove[t]!=null?n.phMove[t]|0:t&1,U:null})}for(let e=0;e<n.n;e++){let t=_[e],r=e+1<n.n?_[e+1]:null;t.U=new Float32Array([t.t0,t.t1,t.winA[0],t.winA[1],t.winB[0],t.winB[1],t.angStep,t.minStep,.5+.25*t.minStep,t.tB,r?1/r.tw:0,r?1/r.th:0,t.maxReloc,t.s])}for(let t of _[0].target.tex)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(32/_[0].s))),e.generateMipmap(e.TEXTURE_2D);let v=_[0].s!==1,y={name:t,def:n,casc:_,altFrom:s,moveAt:n.perMove?Math.max(0,+n.moveAt||0):0,jfa:n.reach===31?Vt:Bt,reach:n.reach===31?31.75:At,visTest:n.visTest==null||!!n.visTest,pLink:w(`link`,Ft),pWide:n.wide?w(`volwide`,`
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_size;
out vec4 o_vol;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(u_surf, p, 0).a >= 0.5) { o_vol = vec4(0.0); return; }
  vec4 c = texelFetch(u_vol, p, 0);
  vec4 acc = vec4(dec(c.rgb), abs(c.a)) * 4.0;
  float ab = max(c.a, 0.0) * 4.0;      // absorbing share (a < 0 = emit-only)
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j) * 2;
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      if (texelFetch(u_surf, p + ivec2(i, j), 0).a >= 0.5) continue;
      if (texelFetch(u_surf, q, 0).a >= 0.5) continue;
      vec4 s = texelFetch(u_vol, q, 0);
      acc += w * vec4(dec(s.rgb), abs(s.a));
      ab += w * max(s.a, 0.0);
      n += w;
    }
  }
  acc /= n;
  o_vol = vec4(enc(acc.rgb), ab > 0.0 ? acc.a : -acc.a);
}
`):null,pFinal:w(`final`+(v?`H`:``),Lt,f+(v?`#define HALF
`:``)),lastUsed:ye};return B[t]=y,ze.live.includes(t)||ze.live.push(t),y}function W(e){let t=B[e];if(t){for(let e of t.casc)e.target.dispose(),e.link&&e.link.dispose();delete B[e],Ce===e&&(Ce=``)}}let G=null,re=0;function K(){if(G)return G;let n=m(e,{width:A,height:j,attachments:[{...g(e,t),filter:e.NEAREST},{}]}),r=Kt(e,t,{width:A,height:j},{cellPx:2,quality:`high`,tiers:{high:H(`med`).sub||{}}});return w(`halfDown`,`
uniform sampler2D u_scene;
uniform sampler2D u_albedo;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (the 2 px cells are world-fixed)
uniform float u_sceneScale;
uniform float u_emitMin;
uniform float u_opq;
layout(location = 0) out vec4 o_scene;
layout(location = 1) out vec4 o_alb;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  ivec2 amax = textureSize(u_albedo, 0) - 1;
  vec3 es = vec3(0.0), as = vec3(0.0), af = vec3(0.0), ea = vec3(0.0);
  float ns = 0.0, nf = 0.0, sa = 0.0, sbg = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec4 s = texelFetch(u_scene, q, 0);
      vec3 al = texelFetch(u_albedo, min(q, amax), 0).rgb;
      vec3 e = max(s.rgb, 0.0);
      if (s.a >= 0.5) { es += e; as += al; ns += 1.0; continue; }
      af += al; nf += 1.0;
      float l = max(e.r, max(e.g, e.b)) * u_sceneScale;
      float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
      ea += e * a; sa += a;
      if (s.a < -0.25) sbg += a;
    }
  }
  if (ns > 0.0) {
    o_scene = vec4(es / ns, 1.0);
    o_alb = vec4(as / ns, 1.0);
  } else if (sa > 0.0) {
    vec3 e = ea / sa;                                            // radiance of the emitting part
    float a1 = clamp(max(e.r, max(e.g, e.b)) * u_sceneScale * u_opq, 1e-3, 1.0);
    float cov = clamp(sa * 0.25 / a1, 0.0, 1.0);
    o_scene = vec4(e, (sbg >= sa * 0.999 ? -1.0 : 1.0) * (0.05 + 0.4 * cov));
    o_alb = vec4(af / max(nf, 1.0), 0.0);
  } else {
    o_scene = vec4(0.0);
    o_alb = vec4(nf > 0.0 ? af / nf : vec3(0.5), 0.0);
  }
}
`,``,`buf`),w(`halfUp`,Nt,f,`buf`),G={down:n,pass:r,ctx:{gl:e,caps:t,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:`high`,timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ze.live.includes(`half`)||ze.live.push(`half`),G}function ie(){G&&=(G.down.dispose(),G.pass.dispose(),null)}let ae=e=>e===`med`&&H(`med`).half===!0;function q(t,n,r,i,a,s){let c=K();re=ye;let l=Gt(i,2),u=Gt(a,2),d=C.halfDown;c.down.bind(),T(d),E(Rt.u_scene,n),E(Rt.u_albedo,t.gAlbedo||k),e.uniform2i(d.loc.u_par,l,u),e.uniform1f(d.loc.u_sceneScale,r.sceneScale==null?1:+r.sceneScale),e.uniform1f(d.loc.u_emitMin,r.emitMin==null?.02:+r.emitMin),e.uniform1f(d.loc.u_opq,1/Math.max(.001,r.opaqueAt==null?.5:+r.opaqueAt)),h(e);let f=c.ctx;f.scene=c.down.tex[0],f.gAlbedo=c.down.tex[1],f.env=t.env,f.time=t.time,f.camera.x=Math.floor(i/2)+1,f.camera.y=Math.floor(a/2)+1,f.fieldStatic=t.fieldStatic===!0,f.sceneStatic=t.sceneStatic===!0,f.giFull=t.giFull===!0,f.skyScale=typeof t.skyScale==`number`?t.skyScale:1;let p=!s&&oe(t);f.skyOff=!!p;let m,g;if(s){let e=c.pass.bakeSky(f);m=e?e.tex:null,g=e?e.dir:null}else m=c.pass.render(f),g=c.pass.directionTex;let _=C.halfUp;if(e.disable(e.BLEND),(s?P:O).bind(),T(_),E(Rt.u_c0,m),o&&E(Rt.u_c0dir,g),e.uniform2f(_.loc.u_par,l,u),e.uniform2f(_.loc.u_c0Inv,1/A,1/j),ce(_,p,t,r,i,a),h(e),s)return;let v=c.pass.debug.stats;ze.traced=v.traced,ze.fieldSkipped=v.fieldSkipped,ze.jumped=v.jumped,Ce=``}function oe(e){let t=e.skyMap;return o&&t&&t.tex&&t.w>0&&t.h>0?t:null}let se=/* @__PURE__ */ new Float32Array(4);function ce(t,n,r,i,a,o){if(t.loc.u_skyCol==null)return;let s=i.sky,c=typeof r.skyScale==`number`?r.skyScale:1;se[0]=n&&s?(+s[0]||0)*c:0,se[1]=n&&s?(+s[1]||0)*c:0,se[2]=n&&s?(+s[2]||0)*c:0,se[3]=+!!n,e.uniform4fv(t.loc.u_skyCol,se),E(Rt.u_skyMap,n?n.tex:k),e.uniform2i(t.loc.u_skyOff,n?a-(n.x|0):0,n?o-(n.y|0):0)}function le(){if(N)return N;N={jfa:[m(e,{width:A,height:j,attachments:[u]}),m(e,{width:A,height:j,attachments:[u]})],field:m(e,{width:A,height:j,attachments:[{filter:e.LINEAR}]}),light:m(e,{width:A+16,height:j+16,attachments:o?[l,l]:[l]}),emit:m(e,{width:A+16,height:j+16,attachments:[l]})};for(let t of[...N.light.tex,N.emit.tex[0]])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(16))),e.generateMipmap(e.TEXTURE_2D);return w(`lowSeed`,`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (keeps the coarse grid world-fixed)
uniform ivec2 u_guard;     // buffer px -> scene texel
out uvec4 o_seed;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  float a = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      a = max(a, texelFetch(u_scene, q + u_guard, 0).a);
    }
  }
  o_seed = uvec4(a >= 0.5 ? 0x80u : 0u, 0u, 0u, 0u);
}
`,``,`buf`),w(`lowEmit`,`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;
uniform ivec2 u_guard;
uniform vec2 u_fcOff;      // texel offset of cell (0,0) in the padded texture
uniform float u_sceneScale;
uniform float u_emitMin;
out vec4 o_emit;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy - u_fcOff) * 2 - u_par;
  vec3 e = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec3 c = max(texelFetch(u_scene, q + u_guard, 0).rgb, 0.0) * u_sceneScale;
      if (max(c.r, max(c.g, c.b)) >= u_emitMin) e += c;
    }
  }
  o_emit = vec4(enc(e * 0.25), 1.0);
}
`,``,`buf`),w(`lowLight`,`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[32];     // x, y (buffer px), radius, intensity · lightGain
uniform vec3 u_lcol[32];
uniform vec3 u_sky;
uniform float u_sigma;
uniform float u_shadows;
uniform sampler2D u_emit;     // half-res emission (LOW_EMIT), LINEAR_MIPMAP_LINEAR, same padded layout as this target
uniform vec2 u_emitInv;
uniform float u_pool;         // gain of the emissive glow pool (0 = off)
layout(location = 0) out vec4 o_rad;        // rgb = enc(fluence), a = 1 valid cell
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

uniform vec2 u_fcOff;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_size;

float solidDist(vec2 pos) { return textureLod(u_fieldL, (pos + u_par) * 0.5 * u_invLow, 0.0).g * (DMAX * 2.0); }

void main() {
  vec2 fc = gl_FragCoord.xy - u_fcOff;
  vec2 pos = fc * 2.0 - u_par;                    // cell centre in buffer px
  float ds = texelFetch(u_fieldL, ivec2(fc), 0).g * (DMAX * 2.0);
  if (ds == 0.0 || pos.x < 0.0 || pos.y < 0.0 || pos.x > u_size.x || pos.y > u_size.y) {
    o_rad = vec4(0.0);
#ifdef DIR
    o_dir = vec4(0.0);
#endif
    return;
  }
  vec3 F = u_sky * (0.6 * (0.35 + 0.65 * smoothstep(0.0, 28.0, ds)));   // crude openness
  vec2 V = vec2(0.0);
  if (u_pool > 0.0) {
    // Emissive pixels (glowing caps, light fittings, signs): no cascades here, so their light is the emission blurred over
    // 4 / 8 / 16 / 32 px blocks. A small emitter of radiance R and width w gives a block of size b the mean
    // R·w²/b²; weights proportional to b make the sum fall off as 1/d like the 2D light of the cascade tiers
    // (R·w / (2π·d) for w of 2-3 px). Unshadowed: a pool, not a light.
    vec2 uv = gl_FragCoord.xy * u_emitInv;
    vec3 pool = dec(textureLod(u_emit, uv, 1.0).rgb) * 0.127 + dec(textureLod(u_emit, uv, 2.0).rgb) * 0.25
              + dec(textureLod(u_emit, uv, 3.0).rgb) * 0.51 + dec(textureLod(u_emit, uv, 4.0).rgb) * 1.0;
    F += pool * u_pool;
  }
  for (int i = 0; i < u_n; i++) {
    vec4 L = u_lpos[i];
    vec2 dv = L.xy - pos;
    float d = length(dv);
    float reach = L.z * 4.0;
    if (d >= reach) continue;
    float a = clamp(L.z * 0.04, 1.5, 4.0);                      // the disc extract.js splats
    float fall = L.w * L.z / (3.14159265 * max(d, a)) * exp(-u_sigma * d);
    fall *= smoothstep(reach, reach * 0.5, d);
    float sh = 1.0;
    vec2 dir = dv / max(d, 1e-3);
    if (u_shadows > 0.5 && d > 6.0) {
      // sphere-traced soft shadow (closest-approach estimate, light radius 3 px); the last
      // 3 px before the light are not tested so that lights resting on the ground still shine
      float t = 1.0, ph = 1e9, k = d / 3.0;
      bool reached = false;
      for (int j = 0; j < 24; j++) {
        float h = solidDist(pos + dir * t) - 1.5;
        if (h <= 0.0) { sh = 0.0; reached = true; break; }
        float y = h * h / (2.0 * ph);
        // closest approach between this sample and the previous one; when the nearest surface
        // is the one the ray is leaving (y ~ h) fall back to the plain h / t estimate
        if (y < 0.9 * h && y < t - 0.5) sh = min(sh, k * sqrt(h * h - y * y) / (t - y));
        else sh = min(sh, k * h / t);
        ph = h;
        t += max(h, 2.0);
        if (t >= d - 3.0) { reached = true; break; }
      }
      if (!reached) sh = 0.0;
      sh = clamp(sh, 0.0, 1.0);
      sh = sh * sh * (3.0 - 2.0 * sh);
    }
    vec3 c = u_lcol[i] * (fall * sh);
    F += c;
    V += dir * luma(c);
  }
  o_rad = vec4(enc(F), 1.0);
#ifdef DIR
  o_dir = vec4(V, 0.0, 1.0);
#endif
}
`,f,`buf`),w(`lowFinal`,`
uniform sampler2D u_scene;
uniform sampler2D u_fieldL;
uniform sampler2D u_c0;       // half-res light (rgb·valid, valid), LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Off;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_c0Inv;
uniform float u_solidDepth;
uniform ivec2 u_guard;        // buffer px -> scene texel
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 cu = (gl_FragCoord.xy + u_par) * 0.5;      // this pixel in half-res cell coordinates
  vec2 uv = (cu + u_c0Off) * u_c0Inv;
  float lod = 0.0, att = 1.0;
  if (texelFetch(u_scene, ivec2(gl_FragCoord.xy) + u_guard, 0).a >= 0.5) {
    vec4 f = texelFetch(u_fieldL, ivec2(cu), 0);
    float depth = f.b + f.a == 0.0 ? 1e3 : max(length(floor(f.ba * 255.0 + 0.5) - 128.0) * 2.0 - 1.0, 1.0);
    att = exp(-(depth - 1.0) / u_solidDepth);
    lod = log2(1.5 * depth);
  }
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  if (att > 0.003) {
    vec4 c = textureLod(u_c0, uv, min(lod, 4.0));
    if (c.a < 0.05 && lod < 1.0) { lod = 1.5; c = textureLod(u_c0, uv, lod); }   // free pixel in a blocked cell
    if (c.a > 1e-4) {
      F = dec(c.rgb / c.a);
#ifdef DIR
      V = textureLod(u_c0dir, uv, min(lod, 4.0)).rg / c.a;
#endif
      if (lod > 4.0) att *= min(c.a * 8.0, 1.0);
    }
  } else {
    att = 0.0;
  }
  o_fluence = vec4(encOut(F * att), 1.0);
#ifdef DIR
  V /= luma(F) + 1e-5;
  float l = length(V);
  o_dir = vec4(l > 1.0 ? V / l : V, 0.0, 1.0);
#endif
}
`,f,`buf`),ze.live.includes(`low`)||ze.live.push(`low`),N}function ue(){N&&=(N.jfa[0].dispose(),N.jfa[1].dispose(),N.field.dispose(),N.light.dispose(),N.emit.dispose(),null)}let de=r.quality===`med`||r.quality===`low`?r.quality:`high`,fe=0,pe=0,me=0,he=!1,ge=/* @__PURE__ */ new Float64Array(3);ge[0]=NaN,ge[1]=NaN;let _e=0,ve=!1,ye=0,be=!1,xe=0,Se=0,Ce=``,we=0,Te=0,Ee=0,De=0,Oe=``,ke=0,Ae=0,je=!1,Me=/* @__PURE__ */ new Float32Array(2),Ne=/* @__PURE__ */ new Float32Array(4),Pe=/* @__PURE__ */ new Float32Array(8),Fe=/* @__PURE__ */ new Float32Array(128),Ie=/* @__PURE__ */ new Float32Array(96),Le=/* @__PURE__ */ new Float32Array(3),Re=/* @__PURE__ */ new Uint8Array(16),ze={fieldSkipped:!1,lights:0,jumped:!1,skipped:`none`,traced:0,live:[],moving:!1,skyMap:!1},Be={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Ve(e){let t=e.sky;ge[2]=(e.bounce==null?1:+e.bounce)*1.37+(e.sceneScale==null?1:+e.sceneScale)*2.11+(e.emitMin==null?.02:+e.emitMin)*31.7+(e.opaqueAt==null?.5:+e.opaqueAt)*5.3+(e.skyBelow==null?1:+e.skyBelow)*7.9+(e.absorption==null?.008:+e.absorption)*113.1+(e.solidDepth==null?4:+e.solidDepth)*.61+(e.emitterOpacity==null?.1:+e.emitterOpacity)*17.3+(e.bgOpacity==null?0:+e.bgOpacity)*23.9+(e.lightGain==null?.35:+e.lightGain)*3.3+(e.edgeFade==null?0:e.edgeFade*.0731)+(e.lowPool==null?0:e.lowPool*.0519)+(e.lowShadows===!1?.77:0)+(e.cadence==null?2:+e.cadence)*.013+(e.cadenceFrom==null?0:+e.cadenceFrom)*.0171+(t?(+t[0]||0)*41.3+(+t[1]||0)*57.1+(+t[2]||0)*71.9:0)}function He(){ze.live.length=0;for(let e in B)ze.live.push(e);G&&ze.live.push(`half`),N&&ze.live.push(`low`),M&&ze.live.push(`shared`)}function Ue(){for(let e in B)(e!==de||ae(de))&&ye-B[e].lastUsed>300&&W(e);N&&de!==`low`&&ye-ke>300&&ue(),G&&!ae(de)&&ye-re>300&&ie(),M&&(de===`low`||ae(de))&&ye-Ae>300&&z(),He()}function We(e){e!==y&&(y=e,b=i+2*e,x=a+2*e,S++,z(),Ge())}function Ge(){be=!1,De=0,ge[1]=NaN,Ce=``,pe=0,me=0,ge[0]=NaN,_e=0;for(let e in B)for(let t of B[e].casc)t.valid=!1;G&&G.pass.resetHistory()}function Ke(t,n,r,i){L.use(),e.uniform2i(L.loc.u_fsize,n,r);let a=0;for(let n=0;n<i.length;n++)t[1-a].bind(),E(Rt.u_seeds,t[a].tex[0]),e.uniform1i(L.loc.u_step,i[n]),h(e),a=1-a;return t[a].tex[0]}function qe(t,n,r,i){e.uniform2i(t.loc.u_N,n.nx,n.ny),e.uniform1fv(t.loc.u_s,n.U,13,1),Me[0]=n.shift-Gt(r,n.s)+y,Me[1]=n.shift-Gt(i,n.s)+y,e.uniform2fv(t.loc.u_poff,Me),e.uniform1fv(t.loc.u_maxReloc,n.U,12,1)}function Je(t,n,r,i){e.uniform1fv(t.loc.u_sU,n.U,13,1),Me[0]=n.shift-Gt(r,n.s)+y,Me[1]=n.shift-Gt(i,n.s)+y,e.uniform2fv(t.loc.u_poffU,Me),e.uniform1fv(t.loc.u_maxRelocU,n.U,12,1)}function Ye(t,n,r,s,c,u,d,f,p,g){let v=s.casc,S=v.length,C=ee();s.pWide&&!C.vol2&&(C.vol2=m(e,{width:b,height:x,attachments:[l]}));let w=be&&!g?Math.max(0,r.bounce==null?1:+r.bounce):0,D=g?null:oe(t),A=!g&&(!!D||t.skyOff===!0);if(ze.skyMap=!!D,s.lastUsed=ye,Ae=ye,c&&c.begin(`gi.prep`),!Be.prep){C.prep.bind(),T(F),E(Rt.u_scene,n);let o=y>0&&t.gAlbedoWide?t.gAlbedoWide:null;E(Rt.u_albedo,o||t.gAlbedo||k),E(Rt.u_prev,O.tex[0]),e.uniform2i(F.loc.u_prevShift,u-xe-y,d-Se-y),e.uniform2i(F.loc.u_prevSize,i,a),e.uniform2i(F.loc.u_albOff,o?0:-y,o?0:-y);let c=s.def.legacy?0:Math.min(y,r.edgeFade==null?0:Math.max(0,+r.edgeFade));Pe[0]=w,Pe[1]=r.sceneScale==null?1:+r.sceneScale,Pe[2]=r.emitMin==null?.02:+r.emitMin,Pe[3]=1/Math.max(.001,r.opaqueAt==null?.5:+r.opaqueAt),Pe[4]=c>0?1/c:0,e.uniform1fv(F.loc.u_bounce,Pe,0,1),e.uniform1fv(F.loc.u_sceneScale,Pe,1,1),e.uniform1fv(F.loc.u_emitMin,Pe,2,1),e.uniform1fv(F.loc.u_opq,Pe,3,1),e.uniform1fv(F.loc.u_edgeFade,Pe,4,1),h(e)}let j=C.prep.tex[1];E(Rt.u_surf,C.prep.tex[0]),E(Rt.u_vol,j),s.pWide&&(Be.prep||(C.vol2.bind(),T(s.pWide),h(e)),j=C.vol2.tex[0],E(Rt.u_vol,j)),c&&c.end();let M=!g&&(p||t.fieldStatic===!0)&&Ce===s.name&&we===u&&Te===d;if(ze.fieldSkipped=M,!M&&!Be.field){c&&c.begin(`gi.field`),C.jfa[0].bind(),I.use(),h(e);let t=Ke(C.jfa,b,x,s.jfa);C.field.bind(),R.use(),E(Rt.u_seeds,t),Pe[5]=s.reach,e.uniform1fv(R.loc.u_reach,Pe,5,1),h(e),c&&c.end(),Ce=s.name,we=u,Te=d,Ee++}E(Rt.u_field,C.field.tex[0]);let N=r.cadence==null?2:r.cadence|0,L=r.cadenceFrom==null?-1:Math.max(1,r.cadenceFrom|0),z=s.def.legacy?fe:pe+me,B=!g&&(ve||_e>0)&&s.moveAt>0;ze.moving=B;let V=0;for(let e=0;e<S;e++){let t=v[e],n=L>=0?e>=L?2:1:B&&t.perM>0?t.perM:t.per,r=B&&t.perM>0?t.phM:t.ph;Re[e]=g||f||N<2||!t.valid||n<2||(z+r)%n===0?1:0,Re[e]&&!(Be.casc||Be.mask&1<<e)&&(V|=1<<e)}if(g||(ze.traced=V),!Be.link){c&&c.begin(`gi.link`);let t=s.pLink,n=!1;for(let r=0;r<S-1;r++){let i=v[r],a=v[r+1];Re[r]&&i.linkEpoch!==Ee&&(n||=(T(t),!0),i.link.bind(),e.uniform1f(t.loc.u_visTest,s.visTest||!i.bfix?1:0),qe(t,i,u,d),e.uniform2i(t.loc.u_NUi,a.nx,a.ny),Je(t,a,u,d),h(e),i.linkEpoch=Ee)}c&&c.end()}c&&c.begin(`gi.casc`);let te=r.sky,H=typeof t.skyScale==`number`?t.skyScale:1;Le[0]=te?(+te[0]||0)*H:0,Le[1]=te?(+te[1]||0)*H:0,Le[2]=te?(+te[2]||0)*H:0,g?(Le[0]=1,Le[1]=1,Le[2]=1):A&&(Le[0]=0,Le[1]=0,Le[2]=0);let ne=r.skyBelow==null?1:+r.skyBelow,U=(r.absorption==null?.008:Math.max(0,+r.absorption||0))*_,W=r.emitterOpacity==null?.1:Math.min(1,Math.max(0,+r.emitterOpacity||0)),G=r.bgOpacity==null?0:Math.min(1,Math.max(0,+r.bgOpacity||0));Ne[0]=ne,Ne[1]=U,Ne[2]=W,Ne[3]=G;for(let t=S-1;t>=0;t--){if(!(V&1<<t))continue;let n=v[t],r=n.prog;if(n.target.bind(),T(r),qe(r,n,u,d),t===0){let t=Gt(Math.floor(u/n.s),n.pad),i=Gt(Math.floor(d/n.s),n.pad);e.clearBufferfv(e.COLOR,0,Wt),o&&e.clearBufferfv(e.COLOR,1,Wt),e.viewport(t,i,n.nx,n.ny),e.uniform2i(r.loc.u_fcOff,t,i)}else e.uniform2i(r.loc.u_fcOff,0,0);if(e.uniform1i(r.loc.u_T,n.T),e.uniform1fv(r.loc.u_t0,n.U,0,1),e.uniform1fv(r.loc.u_t1,n.U,1,1),e.uniform2fv(r.loc.u_winA,n.U,2,2),e.uniform2fv(r.loc.u_winB,n.U,4,2),e.uniform1fv(r.loc.u_angStep,n.U,6,1),e.uniform1fv(r.loc.u_minStep,n.U,7,1),e.uniform1fv(r.loc.u_hit,n.U,8,1),e.uniform1i(r.loc.u_maxSteps,n.maxSteps),e.uniform3fv(r.loc.u_sky,Le),e.uniform1fv(r.loc.u_skyBelow,Ne,0,1),e.uniform1fv(r.loc.u_sigma,Ne,1,1),e.uniform2fv(r.loc.u_absorb,Ne,2,2),!n.top){let i=v[t+1];E(Rt.u_upper,i.target.tex[0]),t===0&&o&&E(Rt.u_upperDir,i.target.tex[1]),E(Rt.u_link,n.link.tex[0]),e.uniform2f(r.loc.u_NU,i.nx,i.ny),e.uniform1i(r.loc.u_TU,i.T),e.uniform2fv(r.loc.u_invTexU,n.U,10,2),Je(r,i,u,d),e.uniform1fv(r.loc.u_tB,n.U,9,1),e.uniform2f(r.loc.u_upShift,i.valid?Math.floor(u/i.s)-i.lx:0,i.valid?Math.floor(d/i.s)-i.ly:0)}h(e),n.lx=Math.floor(u/n.s),n.ly=Math.floor(d/n.s),n.valid=!0}c&&c.end(),c&&c.begin(`gi.final`);let re=v[0],K=s.pFinal;if((g?P:O).bind(),T(K),E(Rt.u_c0,re.target.tex[0]),Be.final||e.generateMipmap(e.TEXTURE_2D),o&&(E(Rt.u_c0dir,re.target.tex[1]),Be.final||e.generateMipmap(e.TEXTURE_2D)),qe(K,re,u,d),e.uniform2i(K.loc.u_c0Off,Gt(Math.floor(u/re.s),re.pad),Gt(Math.floor(d/re.s),re.pad)),Me[0]=1/(re.nx+re.pad),Me[1]=1/(re.ny+re.pad),e.uniform2fv(K.loc.u_c0Inv,Me),e.uniform2f(K.loc.u_guard,y,y),Pe[6]=Math.max(.05,(r.solidDepth==null?4:+r.solidDepth)/_),e.uniform1fv(K.loc.u_solidDepth,Pe,6,1),ce(K,D,t,r,u,d),Be.final||h(e),c&&c.end(),g){for(let e=0;e<S;e++)v[e].valid=!1;Ce=``}}function Xe(t,n,r,i,a,s){let c=le();ke=ye;let l=Gt(a,2),u=Gt(s,2);i&&i.begin(`gi.field`);let d=C.lowSeed;c.jfa[0].bind(),T(d),E(Rt.u_scene,n),e.uniform2i(d.loc.u_par,l,u),e.uniform2i(d.loc.u_guard,y,y),h(e);let f=Ke(c.jfa,A,j,Ht);c.field.bind(),R.use(),E(Rt.u_seeds,f),e.uniform1f(R.loc.u_reach,15),h(e),i&&i.end(),i&&i.begin(`gi.final`);let p=t.lights,m=p?Math.min(typeof t.lightCount==`number`?t.lightCount:p.length,p.length):0,g=r.lightGain==null?.35:+r.lightGain,_=0;for(let e=0;e<m&&_<32;e++){let t=p[e];if(!t||!(t.intensity>0)||!(t.radius>0))continue;let n=t.gi??1;if(!(n>0))continue;let r=t.color;Fe[_*4]=t.x,Fe[_*4+1]=t.y,Fe[_*4+2]=t.radius,Fe[_*4+3]=t.intensity*g*n,Ie[_*3]=r?r[0]:1,Ie[_*3+1]=r?r[1]:1,Ie[_*3+2]=r?r[2]:1,_++}ze.lights=_;let v=C.lowLight,b=Gt(Math.floor(a/2),16),x=Gt(Math.floor(s/2),16),S=r.lowPool==null?1:Math.max(0,+r.lowPool||0);if(S>0){let t=C.lowEmit;c.emit.bind(),e.clearBufferfv(e.COLOR,0,Wt),e.viewport(b,x,A,j),T(t),E(Rt.u_scene,n),e.uniform2i(t.loc.u_par,l,u),e.uniform2i(t.loc.u_guard,y,y),e.uniform2f(t.loc.u_fcOff,b,x),e.uniform1f(t.loc.u_sceneScale,r.sceneScale==null?1:+r.sceneScale),e.uniform1f(t.loc.u_emitMin,r.emitMin==null?.02:+r.emitMin),h(e),E(Rt.u_emit,c.emit.tex[0]),e.generateMipmap(e.TEXTURE_2D)}else E(Rt.u_emit,c.emit.tex[0]);c.light.bind(),e.clearBufferfv(e.COLOR,0,Wt),o&&e.clearBufferfv(e.COLOR,1,Wt),e.viewport(b,x,A,j),T(v),e.uniform2f(v.loc.u_fcOff,b,x),E(Rt.u_fieldL,c.field.tex[0]),e.uniform2f(v.loc.u_par,l,u),e.uniform2f(v.loc.u_invLow,1/A,1/j),e.uniform1i(v.loc.u_n,_),e.uniform4fv(v.loc.u_lpos,Fe),e.uniform3fv(v.loc.u_lcol,Ie);let w=r.sky,D=typeof t.skyScale==`number`?t.skyScale:1;Le[0]=w?(+w[0]||0)*D:0,Le[1]=w?(+w[1]||0)*D:0,Le[2]=w?(+w[2]||0)*D:0,e.uniform3fv(v.loc.u_sky,Le),e.uniform1f(v.loc.u_sigma,r.absorption==null?.008:Math.max(0,+r.absorption||0)),e.uniform1f(v.loc.u_shadows,r.lowShadows===!1?0:1),e.uniform2f(v.loc.u_emitInv,1/(A+16),1/(j+16)),e.uniform1f(v.loc.u_pool,S),h(e);let k=C.lowFinal;O.bind(),T(k),E(Rt.u_scene,n),E(Rt.u_c0,c.light.tex[0]),e.generateMipmap(e.TEXTURE_2D),o&&(E(Rt.u_c0dir,c.light.tex[1]),e.generateMipmap(e.TEXTURE_2D)),e.uniform2f(k.loc.u_par,l,u),e.uniform2f(k.loc.u_c0Off,b,x),e.uniform2f(k.loc.u_c0Inv,1/(A+16),1/(j+16)),e.uniform2i(k.loc.u_guard,y,y),e.uniform1f(k.loc.u_solidDepth,Math.max(.05,r.solidDepth==null?4:+r.solidDepth)),h(e),i&&i.end(),Ce=``,ze.traced=0,ze.fieldSkipped=!1}let Ze={directionTex:o?O.tex[1]:null,encoding:o?{type:`linear`,range:1}:{type:`sqrt`,range:16},profile:!1,render(t){if(!t||!t.scene)return O.tex[0];let n=t.quality;n!==de&&(n===`high`||n===`med`||n===`low`)&&(de=n);let r=t.env&&t.env.gi||Ut,i=t.camera,a=(i?Math.floor(+i.x||0):0)-1,s=(i?Math.floor(+i.y||0):0)-1,c=Ze.profile&&t.timer?t.timer:null,l=t.sceneWide&&t.guard>0&&Ze.wantsGuard(de)?t.guard|0:0;l!==y&&We(l),ye++,de===`low`?ke=ye:ae(de)?re=ye:(Ae=ye,B[de]&&(B[de].lastUsed=ye)),ye&63||Ue();let u=l>0?t.sceneWide:t.scene,d=typeof t.skyScale==`number`?t.skyScale:1,f=de===`low`?null:oe(t);Ve(r);let p=ge[2]+d*.917+(f?.0613+(f.rev|0)%4096*37e-5:0)+(t.skyOff===!0?.0291:0),m=r.sky;if(t.sceneEmpty===!0&&!(d>0&&m&&(m[0]>0||m[1]>0||m[2]>0))){je||=(O.bind(),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,Wt),o&&e.clearBufferfv(e.COLOR,1,Wt),!0);for(let e in B)for(let t of B[e].casc)t.valid=!1;return be=!0,xe=a,Se=s,De=0,Ce=``,ze.skipped=`empty`,ze.traced=0,ze.fieldSkipped=!0,O.tex[0]}je=!1;let h=typeof t.time==`number`?t.time:NaN,g=h-ge[0];if(he=be&&(g<0||g>.25),ge[0]=h,he){be=!1,pe=0,me=0;for(let e in B)for(let t of B[e].casc)t.valid=!1}let _=t.sceneStatic===!0&&be&&a===xe&&s===Se&&p===ge[1]&&de===Oe;if(_&&t.giFull!==!0){if(De>=12)return ze.skipped=`static`,O.tex[0];De++}else De=0;ge[1]=p,Oe=de,ze.skipped=`none`,he||(g===0?me++:(pe++,me=0));let v=de===`low`||ae(de)?0:ne(de).moveAt;if(v>0&&be&&!he&&Math.max(Math.abs(a-xe),Math.abs(s-Se))>=v?_e=6:_e>0&&_e--,e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),fe++,de===`low`)Xe(t,u,r,c,a,s);else if(ae(de))q(t,u,r,a,s,!1);else{let e=ne(de);if(Ye(t,u,r,e,c,a,s,_||t.giFull===!0||he,!1,!1),he&&!e.def.legacy)for(let n=1;n<3;n++)be=!0,xe=a,Se=s,Ye(t,u,r,e,c,a,s,!0,!0,!1)}return ze.jumped=he,be=!0,xe=a,Se=s,e.activeTexture(e.TEXTURE0),O.tex[0]},bakeSky(t){if(!t)return P&&=(P.dispose(),null),G&&G.pass.bakeSky(null),null;let n=t.quality===`med`||t.quality===`low`||t.quality===`high`?t.quality:de;if(!o||!t.scene||n===`low`)return null;let r=t.env&&t.env.gi||Ut,s=t.camera,c=(s?Math.floor(+s.x||0):0)-1,u=(s?Math.floor(+s.y||0):0)-1,d=t.sceneWide&&t.guard>0&&Ze.wantsGuard(n)?t.guard|0:0;return d!==y&&We(d),P||=m(e,{width:i,height:a,attachments:[l,D]}),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),ae(n)?q(t,d>0?t.sceneWide:t.scene,r,c,u,!0):Ye(t,d>0?t.sceneWide:t.scene,r,ne(n),null,c,u,!0,!1,!0),e.activeTexture(e.TEXTURE0),{tex:P.tex[0],dir:P.tex[1]}},lowPool(){return!0},wantsGuard(e){return(e===`high`||e===`med`)&&H(e).guard!==!1},setQuality(e){(e===`high`||e===`med`||e===`low`)&&(de=e,e===`low`?(le(),ke=ye):ae(e)?(K(),re=ye):(ne(e).lastUsed=ye,ee(),Ae=ye),He())},resetHistory:Ge,dispose(){for(let t in C)e.deleteProgram(C[t].program);for(let e in B)W(e);ue(),ie(),z(),O.dispose(),P&&=(P.dispose(),null),e.deleteTexture(k)},debug:{width:i,height:a,isFloat:o,stats:ze,skip:Be,get quality(){return de},get guard(){return y},get frame(){return fe},get tier(){return de===`low`?null:ae(de)?K().pass.debug.tier:ne(de)},get half(){return G?G.pass:null},get low(){return N},out:O,get targets(){let e=ee();return{prep:e.prep,vol2:e.vol2,jfa:e.jfa,field:e.field,out:O}},freeIdle:Ue,expire(){for(let e in B)B[e].lastUsed=-1e9;ke=-1e9,Ae=-1e9,re=-1e9,Ue()},jfaSteps:Bt,useLegacy(e){ve!==!!e&&(ve=!!e,Ge())},get legacy(){return ve},get moveHold(){return _e},defineTier(e,t){t?V[e]={...zt[e],...t}:delete V[e],delete te[e],W(e),e===`med`&&ie(),Ge()},taps(){if(ae(de))return G?G.pass.debug.taps():[];let t=de===`low`?null:B[de];if(!t||!o)return[];let n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let n of t.casc){let t=n.target.width,i=n.target.height,a=new Float32Array(t*i*4);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.target.tex[+(n.c===0)],0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,0,t,i,e.RGBA,e.FLOAT,a);let o=0;for(let e=n.c===0?2:3;e<a.length;e+=4)o+=a[e];r.push(Math.round(o))}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n),r}}};return Ze}const qt=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Jt=`${qt}
uniform sampler2D u_tex;      // bakeSky fluence (r = openness), buffer size
uniform sampler2D u_dir;      // bakeSky direction (rg)
uniform ivec2 u_org;          // map texel of view px (0, 0)
uniform vec2 u_view;          // view size in px
uniform vec2 u_ramp;          // 1 / ramp width per axis (px)
uniform int u_pad;            // buffer px of view px 0
out vec4 o;
void main() {
  ivec2 v = ivec2(gl_FragCoord.xy) - u_org;
  vec2 c = vec2(v) + 0.5;
  vec2 e = min(c, u_view - c) * u_ramp;                       // 0 at the edge of the view, 1 inside the ramp
  float w = clamp(e.x, 0.0, 1.0) * clamp(e.y, 0.0, 1.0);
  float op = max(texelFetch(u_tex, v + u_pad, 0).r, 0.0);
  vec2 d = texelFetch(u_dir, v + u_pad, 0).rg;
  o = vec4(op, op * d.x, op * d.y, 1.0) * w;
}
`,Yt=`${qt}
uniform sampler2D u_acc;
out vec4 o;
void main() {
  vec4 a = texelFetch(u_acc, ivec2(gl_FragCoord.xy), 0);
  if (a.a <= 1.0e-6) { o = vec4(0.0, 128.0 / 255.0, 128.0 / 255.0, 0.0); return; }
  float op = a.r / a.a;
  vec2 d = a.r > 1.0e-7 ? a.gb / a.r : vec2(0.0);
  float l = length(d);
  if (l > 1.0) d /= l;
  o = vec4(sqrt(clamp(op, 0.0, 1.0)), (d * 127.0 + 128.0) / 255.0, 1.0);
}
`;function Xt(e,t,n,r={}){let i=r.pad??1,a=n.width-2*i,o=n.height-2*i,l=!!t.floatTargets,u=Math.min(t.maxTextureSize,8192),d=null,f=null,p=null,g=null,_=/* @__PURE__ */ new Int32Array(4),v=/* @__PURE__ */ new Float32Array(2),y=/* @__PURE__ */ new Float32Array(4),b={tex:null,x:0,y:0,w:0,h:0,rev:0},x=!1;function S(){d||(d=c(e,s,Jt,`sky.add`),d.use(),e.uniform1i(d.loc.u_tex,0),e.uniform1i(d.loc.u_dir,1),f=c(e,s,Yt,`sky.resolve`),f.use(),e.uniform1i(f.loc.u_acc,0))}return{ok:l,get map(){return b.tex?b:null},get building(){return x},get bytes(){return(p?p.width*p.height*4:0)+(g?g.width*g.height*8:0)},begin(t,n,r,i,a,o){if(!l||!(r>0&&i>0)||r>u||i>u)return!1;S();let s=!!p&&p.width===r&&p.height===i&&b.x===t&&b.y===n;if(!(a&&s&&b.tex))p&&(p.width!==r||p.height!==i)&&(p.dispose(),p=null),p||=m(e,{width:r,height:i,attachments:[{}]}),o&&s||(b.tex=null),b.x=t,b.y=n,b.w=r,b.h=i,_[0]=0,_[1]=0,_[2]=r,_[3]=i;else{let e=a,t=Math.max(0,Math.floor(e[0])),n=Math.max(0,Math.floor(e[1]));_[0]=t,_[1]=n,_[2]=Math.max(0,Math.min(r,Math.ceil(e[0]+e[2]))-t),_[3]=Math.max(0,Math.min(i,Math.ceil(e[1]+e[3]))-n)}return g&&(g.width!==r||g.height!==i)&&(g.dispose(),g=null),g||=m(e,{width:r,height:i,attachments:[{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}]}),g.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(_[0],_[1],_[2],_[3]),e.clearBufferfv(e.COLOR,0,y),e.disable(e.SCISSOR_TEST),x=!0,!0},add(t,n,r,s,c,l){if(!x||!g||!d)return;let u=r-b.x,f=s-b.y,p=Math.max(_[0],u),m=Math.max(_[1],f),y=Math.min(_[0]+_[2],u+a),S=Math.min(_[1]+_[3],f+o);y<=p||S<=m||(g.bind(),e.enable(e.SCISSOR_TEST),e.scissor(p,m,y-p,S-m),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),d.use(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.uniform2i(d.loc.u_org,u,f),v[0]=a,v[1]=o,e.uniform2fv(d.loc.u_view,v),v[0]=1/Math.max(1,c),v[1]=1/Math.max(1,l),e.uniform2fv(d.loc.u_ramp,v),e.uniform1i(d.loc.u_pad,i),h(e),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST))},finish(){!x||!g||!p||!f?x=!1:(p.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(_[0],_[1],_[2],_[3]),f.use(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g.tex[0]),h(e),e.disable(e.SCISSOR_TEST),g.dispose(),g=null,x=!1,b.tex=p.tex[0],b.rev=b.rev+1|0)},cancel(){g&&=(g.dispose(),null),x=!1},release(){g&&=(g.dispose(),null),p&&=(p.dispose(),null),b.tex=null,b.w=0,b.h=0,x=!1},dispose(){g&&g.dispose(),p&&p.dispose(),g=null,p=null,b.tex=null,x=!1,d&&e.deleteProgram(d.program),f&&e.deleteProgram(f.program),d=null,f=null}}}const Zt={high:512,med:216,low:125},Qt=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAPS ${e}
uniform sampler2D u_src;      // mask (stage 0) or (L, T) of the previous stage
uniform vec2  u_srcTexel;     // 1 / size of the anchored half-res textures
uniform vec2  u_anchor;       // world-anchoring offset of those textures (buffer px)
uniform vec2  u_fragOff;      // buffer px = gl_FragCoord.xy * 2 + u_fragOff
uniform vec3  u_light;        // radial: xy = origin (buffer px), z = 1 · parallel: xy = unit vector toward the light, z = 0
uniform vec4  u_march;        // x step (px), y decay per tap, z emission per tap (stage 0), w KMAX
uniform float u_soft;         // penumbra: cone width per px of distance (stages 1, 2 read mips)
${t===2?`
uniform vec3  u_color;        // colour × intensity
uniform vec4  u_streak;       // x 1/scale, y contrast, z dust amount, w motes amount
uniform vec4  u_phase;        // xyz = beam octave phases, w = dust phase
uniform vec4  u_ref;          // x reference radius (px), yz = lateral origin of the beam pattern (px), w time (s)
uniform vec2  u_breathe;      // x amplitude, y phase (2π t / period)
uniform vec2  u_camera;

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(h21(ivec2(int(i), 77)), h21(ivec2(int(i) + 1, 77)), u);
}
float vnoise2(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}`:``}
out vec4 o_color;
void main() {
  vec2 bufPx = gl_FragCoord.xy * 2.0 + u_fragOff;
  vec2 toL; float maxT;
  if (u_light.z > 0.5) { vec2 d = u_light.xy - bufPx; maxT = length(d); toL = d / max(maxT, 1.0e-3); }
  else { toL = u_light.xy; maxT = 1.0e9; }
  float L = 0.0, T = 1.0, w = 1.0;
  for (int j = 0; j < TAPS; j++) {
    float t = (float(j)${t===0?` + 0.5`:``}) * u_march.x;
    if (t > maxT) break;
${t===0?`
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, 0.0);`:`
    // cone: segments farther from the pixel are read from a wider footprint (mip) → penumbrae widen with distance
    float lod = j == 0 ? 0.0 : log2(max(u_soft * (t + 0.5 * u_march.x), 1.0));
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, lod);`}
${t===0?`
    L += T * w * s.r * u_march.z;
    T *= exp(-s.g * s.g * u_march.w * u_march.x);`:`
    L += T * w * s.r;
    T *= s.g;`}
    w *= u_march.y;
  }
${t===2?`
  // ---- beam structure: 1D noise of the lateral coordinate (constant along each ray)
  float a, r;
  if (u_light.z > 0.5) { vec2 rel = bufPx - u_light.xy; r = length(rel); a = atan(rel.x, rel.y) * u_ref.x; }
  else { vec2 rel = bufPx - u_ref.yz; a = dot(rel, vec2(-toL.y, toL.x)); r = 400.0 - dot(rel, toL); }
  a *= u_streak.x;
  float b = 0.46 * vnoise1(a + u_phase.x) + 0.24 * vnoise1(a * 2.37 + u_phase.y) + 0.30 * vnoise1(a * 0.41 + u_phase.z);
  float beam = smoothstep(0.30, 0.70, b);
  float f = 1.0 + u_streak.y * (beam * 2.0 - 1.0);
  // per-beam breathing: same slow period everywhere, phase varies smoothly across the beams
  if (u_breathe.x > 0.0) f *= 1.0 + u_breathe.x * sin(u_breathe.y + 12.566 * vnoise1(a * 0.37 + 5.3));
  // ---- dust density: very low frequency, sliding slowly down the beams
  f *= 1.0 + u_streak.z * (vnoise2(vec2(a * 0.7 + 9.0, r * 0.009 - u_phase.w)) - 0.5) * 1.6;
  // ---- motes: sparse soft specks that twinkle inside the light
  float m = 0.0;
  if (u_streak.w > 0.0) {
    vec2 mp = (bufPx + u_camera * 0.6 + vec2(sin(u_ref.w * 0.23) * 3.0, -u_ref.w * 1.6)) / 11.0;
    ivec2 ci = ivec2(floor(mp)); float hs = h21(ci);
    if (hs < 0.28) {
      vec2 c = 0.2 + 0.6 * vec2(h21(ci + ivec2(13, 57)), h21(ci + ivec2(91, 7)));
      float tw = 0.5 + 0.5 * sin(u_ref.w * (0.7 + hs * 7.0) + hs * 140.0);
      m = smoothstep(1.7, 0.4, length(fract(mp) - c) * 11.0) * tw * tw * tw * u_streak.w * 3.0;
    }
  }
  o_color = vec4(u_color * max(L * (f + m), 0.0), L);`:`
  o_color = vec4(L, T, 0.0, 1.0);`}
}`;function $t(e,t,n){let r=n.width,i=n.height,a=st(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.ceil(r/2),l=Math.ceil(i/2),u=o+1,d=l+1,f=g(e,t),p={filter:e.LINEAR},_=m(e,{width:u,height:d,attachments:[p]}),v=m(e,{width:u,height:d,attachments:[{...f,...p}]}),y=m(e,{width:u,height:d,attachments:[{...f,...p}]});for(let t of[v,y])e.bindTexture(e.TEXTURE_2D,t.tex[0]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D);e.bindTexture(e.TEXTURE_2D,null);let b=m(e,{width:o,height:l,attachments:[{...f,...p}]}),x=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAux;
uniform sampler2D u_gAlbedo;
uniform ivec2 u_anchor;      // world-anchoring offset (0/1 per axis)
uniform vec4  u_z;           // x zNear, y zFar, z zFrame, w farGain
uniform vec4  u_glow;        // xy centre (buffer px), z 1/radius x (px), w glow weight
uniform vec4  u_glowB;       // x 1/radius y (px), y weight of source 2 (0 = none), zw centre of source 2 (buffer px)
uniform vec2  u_glowC;       // source 2: 1/radius x, 1/radius y
uniform vec4  u_glowD;       // source 3 (a third sky gap): x weight (0 = none), yz centre (buffer px)
uniform vec2  u_glowE;       // source 3: 1/radius x, 1/radius y
uniform float u_glowPow;     // exponent on d²: 1 = gaussian, 2 = flat-topped with steeper sides
uniform vec4  u_k;           // x kOcc, y kSky, z skyLum, w 1/KMAX
uniform float u_midOcc;      // extinction scale of layers inside the volume
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  float S = 0.0, K = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = clamp(base + ivec2(i, j), ivec2(0), size - 1);
    float z = texelFetch(u_gAux, p, 0).r;
    if (z < 0.002) z = 1.0;                                   // empty = sky
    vec2 d = (vec2(p) + 0.5 - u_glow.xy) * vec2(u_glow.z, u_glowB.x);
    float gs = exp(-pow(dot(d, d), u_glowPow));
    if (u_glowB.y > 0.0) { vec2 d2 = (vec2(p) + 0.5 - u_glowB.zw) * u_glowC; gs = min(gs + u_glowB.y * exp(-dot(d2, d2)), 1.0); }
    if (u_glowD.x > 0.0) { vec2 d3 = (vec2(p) + 0.5 - u_glowD.yz) * u_glowE; gs = min(gs + u_glowD.x * exp(-dot(d3, d3)), 1.0); }
    float g = mix(1.0, gs, u_glow.w);
    if (u_k.z > 0.0) {
      vec3 a = texelFetch(u_gAlbedo, p, 0).rgb;
      g *= mix(1.0, dot(a * a, vec3(0.2126, 0.7152, 0.0722)), u_k.z);
    }
    if (z >= u_z.y) { S += g; K += u_k.y; }
    else if (z > u_z.x) {
      float r = (z - u_z.x) / (u_z.y - u_z.x);
      S += g * u_z.w * r * r; K += u_k.x * u_midOcc * (1.0 - r) * (1.0 - r);
    } else if (z >= u_z.z) { K += u_k.x; }
  }
  o_color = vec4(S * 0.25, sqrt(K * 0.25 * u_k.w), 0.0, 1.0);
}`,`shafts.mask`),S={},C=t=>S[t]||(S[t]=[0,1,2].map(n=>c(e,`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Qt(t,n),`shafts.march${n}.${t}`))),w=`high`,T=e=>Math.max(3,Math.min(12,Math.round(Math.cbrt(e))));C(T(Zt.high));let E={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:/* @__PURE__ */ new Int32Array(2),u_z:/* @__PURE__ */ new Float32Array(4),u_glow:/* @__PURE__ */ new Float32Array(4),u_k:/* @__PURE__ */ new Float32Array(4),u_midOcc:.15,u_glowB:/* @__PURE__ */ new Float32Array(4),u_glowC:/* @__PURE__ */ new Float32Array(2),u_glowD:/* @__PURE__ */ new Float32Array(4),u_glowE:/* @__PURE__ */ new Float32Array(2),u_glowPow:1},D={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/u,1/d]),u_anchor:/* @__PURE__ */ new Float32Array(2),u_fragOff:/* @__PURE__ */ new Float32Array(2),u_light:/* @__PURE__ */ new Float32Array(3),u_march:/* @__PURE__ */ new Float32Array(4),u_soft:0,u_color:/* @__PURE__ */ new Float32Array(3),u_streak:/* @__PURE__ */ new Float32Array(4),u_phase:/* @__PURE__ */ new Float32Array(4),u_ref:/* @__PURE__ */ new Float32Array(4),u_camera:/* @__PURE__ */ new Float32Array(2),u_breathe:/* @__PURE__ */ new Float32Array(2)},O=/* @__PURE__ */ new Float32Array(13),k=null,A=null,j=null,M=null,N=null,P=null,F=[];return{render(t){let n=t.env||{},o=n.shafts||{},s=o.streak||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let c=Q(o.intensity,.75);if(o.enabled===!1||o.enabled===void 0&&!n.shafts||c<=0||!t.gAux)return O[0]=0,t.shaftBeam=O,b.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),b.tex[0];let l=t.camera,u=l?Math.floor(l.x):0,d=l?Math.floor(l.y):0,f=o.anchor===`screen`,p=f?0:u+1&1,m=f?0:d+1&1,g=+t.time||0,S=Q(o.fps,12),k=S>0?Math.floor(g*S)/S:g,A=Q(o.zNear,.5),j=Math.max(Q(o.zFar,.95),A+.01),M=Math.min(1,Math.max(0,Q(o.occlusion,.4))),N=M*M*1,P=Math.min(1,1/Math.max(1,Q(o.sourceDepth,20*a))),F=o.source||n.sky&&n.sky.glow||null,I=n.well&&typeof n.well.x==`number`?n.well:null,L=I?Q(I.parallax,.25):0,R=t.cameraF?+t.cameraF.x||0:u,ee=I?Math.floor(R*L):0,z=t.cameraF?+t.cameraF.y||0:d,B=I&&typeof I.y==`number`?I.y-Math.floor(z*L)+1:0;E.u_gAux.tex=t.gAux,E.u_gAlbedo.tex=t.gAlbedo||t.gAux,E.u_anchor[0]=p,E.u_anchor[1]=m,E.u_z[0]=A,E.u_z[1]=j,E.u_z[2]=Q(o.zFrame,.2),E.u_z[3]=Math.max(0,Q(o.farGain,.9));let V=F?Q(F.radius,.6):.6;E.u_glow[0]=I?I.x-ee+1:(F?Q(F.x,.5):.5)*r,E.u_glow[1]=B+(F?Q(F.y,0):0)*i,E.u_glow[2]=1/Math.max(1,V*i),E.u_glow[3]=F||I?Math.min(1,Math.max(0,Q(o.glowWeight,1))):0,E.u_glowB[0]=1/Math.max(1,(F?Q(F.radiusY,V):V)*i),E.u_glowPow=Math.min(4,Math.max(.5,F?Q(F.power,1):1));let te=o.sources&&o.sources.length?o.sources[0]:null;if(te&&E.u_glow[3]>0){let e=Q(te.radius,.3);E.u_glowB[1]=Math.max(0,Q(te.weight,.5)),E.u_glowB[2]=typeof te.worldX==`number`?te.worldX-Math.floor(R*(L||.25))+1:Q(te.x,.5)*r,E.u_glowB[3]=typeof te.worldY==`number`?te.worldY-Math.floor(z*(L||.25))+1:Q(te.y,0)*i,E.u_glowC[0]=1/Math.max(1,e*i),E.u_glowC[1]=1/Math.max(1,Q(te.radiusY,e)*i)}else E.u_glowB[1]=0;let H=o.sources&&o.sources.length>1?o.sources[1]:null;if(H&&E.u_glow[3]>0){let e=Q(H.radius,.3);E.u_glowD[0]=Math.max(0,Q(H.weight,.5)),E.u_glowD[1]=typeof H.worldX==`number`?H.worldX-Math.floor(R*(L||.25))+1:Q(H.x,.5)*r,E.u_glowD[2]=typeof H.worldY==`number`?H.worldY-Math.floor(z*(L||.25))+1:Q(H.y,0)*i,E.u_glowE[0]=1/Math.max(1,e*i),E.u_glowE[1]=1/Math.max(1,Q(H.radiusY,e)*i)}else E.u_glowD[0]=0;E.u_k[0]=N,E.u_k[1]=P,E.u_k[2]=t.gAlbedo?Math.max(0,Q(o.skyLum,0)):0,E.u_k[3]=1,E.u_midOcc=Math.max(0,Q(o.midOcclusion,.15)),_.bind(),x.use(),x.set(E),h(e);let ne=T(Q(o.samples,Zt[t.quality]||Zt[w]||Zt.high)),U=C(ne),W=Math.max(8,Q(o.density,1.5)*i)/(ne*ne*ne),G=Math.log(Math.min(1,Math.max(.5,Q(o.decay,.985))))*32/i,re=o.mode?o.mode===`radial`:!!o.origin;if(re){let e=o.origin||rn;D.u_light[0]=Q(e[0],.5)*r,D.u_light[1]=Q(e[1],-.35)*i,D.u_light[2]=1}else{let e=o.dir||n.sun&&n.sun.dir||an,t=+e[0]||0,r=+e[1]||0,i=Math.hypot(t,r);i<1e-6?(t=0,r=1):(t/=i,r/=i),D.u_light[0]=-t,D.u_light[1]=-r,D.u_light[2]=0}D.u_anchor[0]=p,D.u_anchor[1]=m;let K=o.color||on,ie=c*.4;D.u_color[0]=Q(K[0],1)*ie,D.u_color[1]=Q(K[1],1)*ie,D.u_color[2]=Q(K[2],1)*ie;let ae=Math.max(3,s.count>0?r/s.count:Q(s.scale,36*a));D.u_streak[0]=1/ae,D.u_streak[1]=Math.min(1,Math.max(0,Q(s.contrast,.26))),D.u_streak[2]=Math.max(0,Q(o.noise,0)),D.u_streak[3]=Math.max(0,Q(o.motes,0));let q=lt(n,Q(s.speed,0))*k/ae+(I?0:u*Q(s.parallax,.1)/ae),oe=Q(s.sway,0)>0?Q(s.sway,0)*Math.sin(6.2831853*g/Math.max(1,ct(n,Q(s.swayPeriod,24))))/ae:0;D.u_phase[0]=q+oe+3.7,D.u_phase[1]=-q*1.7+oe*2.37+31.7,D.u_phase[2]=q*.45+oe*.41+7.3,D.u_phase[3]=lt(n,k*.06),D.u_ref[0]=re?Math.max(60,Math.hypot(D.u_light[0]-r/2,D.u_light[1]-i/2)):1,D.u_ref[1]=I?E.u_glow[0]:r/2,D.u_ref[2]=i/2,D.u_ref[3]=g,D.u_breathe[0]=Math.max(0,Q(s.breathe,0)),D.u_breathe[1]=6.2831853*g/Math.max(.5,ct(n,Q(s.breathePeriod,6.5))),O[0]=1,O[1]=D.u_streak[0],O[2]=D.u_phase[0],O[3]=D.u_phase[1],O[4]=D.u_phase[2],O[5]=D.u_light[0],O[6]=D.u_light[1],O[7]=D.u_ref[1],O[8]=D.u_ref[2],O[9]=D.u_light[2],O[10]=D.u_ref[0],O[11]=D.u_breathe[0],O[12]=D.u_breathe[1],t.shaftBeam=O,D.u_camera[0]=u,D.u_camera[1]=d;let se=Math.max(0,Q(o.softness,.4));D.u_soft=se;let ce=W;for(let t=0;t<3;t++){let n=t===0?v:t===1?y:b;D.u_src.tex=t===0?_.tex[0]:t===1?v.tex[0]:y.tex[0],D.u_fragOff[0]=t===2?0:-p,D.u_fragOff[1]=t===2?0:-m,D.u_march[0]=ce,D.u_march[1]=Math.exp(G*ce),D.u_march[2]=1-Math.exp(-P*W),D.u_march[3]=1,n.bind(),U[t].use(),U[t].set(D),h(e),t<2&&se>0&&(e.bindTexture(e.TEXTURE_2D,n.tex[0]),e.generateMipmap(e.TEXTURE_2D)),ce*=ne}return e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),b.tex[0]},outWidth:o,outHeight:l,canFreeze:!!t.floatTargets,freezeBegin(t){let n=1,r=0,i=[];for(let e of t)i.push(r),n=Math.max(n,e.w),r+=e.h+nn;return r=Math.max(1,r),k&&k.width===n&&k.height===r||(k&&k.dispose(),k=m(e,{width:n,height:r,attachments:[{...f,...p}]})),A&&A.width===n&&A.height===r||(A&&A.dispose(),A=m(e,{width:n,height:r,attachments:[{...f},{...f}]})),j&&j.width===n&&j.height===r||(j&&j.dispose(),j=m(e,{width:n,height:r,attachments:[{...f}]})),N||(N=c(e,s,Z,`shafts.freezeAdd`),M=c(e,s,en,`shafts.freezeMax`),P=c(e,s,tn,`shafts.freezeEnd`)),F=t.map((e,t)=>({y:i[t],w:e.w,h:e.h})),e.disable(e.SCISSOR_TEST),e.disable(e.BLEND),e.clearColor(0,0,0,0),A.bind(),e.clear(e.COLOR_BUFFER_BIT),j.bind(),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),i},freezeAdd(t,n,r){let i=F[t];A&&N&&i&&(A.bind(),e.enable(e.SCISSOR_TEST),e.scissor(0,i.y,i.w,i.h),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(N.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b.tex[0]),e.uniform1i(N.loc.u_src,0),e.uniform2i(N.loc.u_off,n,i.y+r),h(e),j&&M&&(j.bind(),e.scissor(0,i.y,i.w,i.h),e.blendEquation(e.MAX),e.useProgram(M.program),e.uniform1i(M.loc.u_src,0),e.uniform2i(M.loc.u_off,n,i.y+r),h(e),e.blendEquation(e.FUNC_ADD)),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null))},freezeEnd(t,n=.15,r=.6){if(A&&k&&P&&j){k.bind(),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(P.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,A.tex[0]),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,A.tex[1]),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,j.tex[0]),e.uniform1i(P.loc.u_sum,0),e.uniform1i(P.loc.u_cnt,1),e.uniform1i(P.loc.u_max,2),e.uniform2f(P.loc.u_range,n,Math.max(r,n+.001)),e.enable(e.SCISSOR_TEST);for(let n=0;n<F.length;n++){let r=F[n];e.scissor(0,r.y,r.w,r.h),e.uniform1f(P.loc.u_peak,t?Math.min(1,Math.max(0,+t[n]||0)):0),h(e)}e.disable(e.SCISSOR_TEST),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}},freezeRelease(){A&&=(A.dispose(),null),j&&=(j.dispose(),null),F=[]},get frozenTexture(){return k?k.tex[0]:null},get frozenWidth(){return k?k.width:0},get frozenHeight(){return k?k.height:0},setQuality(e){w=e in Zt?e:`high`,C(T(Zt[w]))},get maskTexture(){return _.tex[0]},dispose(){_.dispose(),v.dispose(),y.dispose(),b.dispose(),k&&=(k.dispose(),null),A&&=(A.dispose(),null),j&&=(j.dispose(),null),M&&e.deleteProgram(M.program),N&&e.deleteProgram(N.program),P&&e.deleteProgram(P.program),e.deleteProgram(x.program);for(let t in S)for(let n of S[t])e.deleteProgram(n.program)}}}const Z=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;         // atlas texel of the render's texel (0, 0)
layout(location = 0) out vec4 o_sum;
layout(location = 1) out vec4 o_cnt;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_sum = texelFetch(u_src, t, 0);
  o_cnt = vec4(1.0);
}`,en=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,tn=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_sum;
uniform sampler2D u_cnt;
uniform sampler2D u_max;
uniform float u_peak;
uniform vec2 u_range;        // share of its cameras a layer pixel must be lit in: below x it keeps the mean, above y the peak
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float n = texelFetch(u_cnt, t, 0).r;
  vec4 mean = n > 0.5 ? texelFetch(u_sum, t, 0) / n : vec4(0.0);
  vec4 mx = max(texelFetch(u_max, t, 0), mean);
  // mean / max = how steadily this layer pixel is lit over the cameras that show it: a pixel lit at most of them
  // takes its brightest moment, one the light only brushes past keeps the low average (the union stays narrow)
  float r = mx.a > 1.0e-5 ? mean.a / mx.a : 0.0;
  o_color = mix(mean, mx, u_peak * smoothstep(u_range.x, u_range.y, r));
}`,nn=2,rn=[.5,-.35],an=[.35,.94],on=[1,1,1],Q=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,sn=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,cn=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows — the smooth glow is added here
${sn}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,ln=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

${ee}
${V}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 → 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${sn}
layout(location = 0) out vec4 o_color;
layout(location = 1) out vec4 o_level;
// states 0..3 = levels 0, ½ (only with u_q.z), 1, 2 quanta; a state holds x in [LO, HI)
const float LVL[4] = float[4](0.0, 0.5, 1.0, 2.0);
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), size = textureSize(u_src, 0);
  vec3 b = texelFetch(u_src, ip, 0).rgb;
  float bl = max(max(b.r, b.g), b.b), x = bl / u_q.x;
  // the pixel's own layer: its Bayer threshold moves the level edges (a dithered seam on the layer, not a ring)
  float zb = floor(texelFetch(u_gAux, ip, 0).r * 255.0 + 0.5);
  bool far = zb > u_dw.w;
  float thr = bayer4(ip + u_clsAnchor[scrollClass(zb)]);
  x += (thr - 0.5) * (far ? u_dw.x : u_dw.y);
  bool hf = u_q.z > 0.5;
  float t0 = hf ? 0.25 : 0.5, t1 = hf ? 0.75 : 0.5;         // without the half level state 1 is empty
  int st = x < t0 ? 0 : x < t1 ? 1 : x < 1.5 ? 2 : 3;
  ivec2 pp = ip + u_shift;
  if (u_shift.x < 9000 && pp.x >= 0 && pp.y >= 0 && pp.x < size.x && pp.y < size.y) {
    int prev = int(floor(texelFetch(u_prev, pp, 0).r * 3.0 + 0.5));
    if (prev != 1 || hf) {
      // the remembered state holds while x stays within its range widened by the hysteresis
      float lo = prev == 0 ? -1.0 : prev == 1 ? t0 : prev == 2 ? t1 : 1.5;
      float hi = prev == 0 ? t0 : prev == 1 ? t1 : prev == 2 ? 1.5 : 1.0e9;
      float mlo = u_q.y * (prev == 3 ? 1.0 : hf ? 0.5 : 1.0), mhi = u_q.y * (prev == 2 ? 1.0 : hf ? 0.5 : 1.0);
      if (x >= lo - mlo && x < hi + mhi) st = prev;
    }
  }
  float lvl = LVL[st];
  vec3 gw = glowAt();
  if (far && u_dw.z > 0.0) {                                 // the lights' glow over a far layer: ordered steps, layer-anchored
    float gm = max(max(gw.r, gw.g), gw.b);
    gw *= gm > 1.0e-5 ? floor(gm / u_dw.z + 0.5 + (thr - 0.5) * u_gsd) * u_dw.z / gm : 0.0;
  }
  o_color = vec4((bl > 1.0e-5 ? b * (lvl * u_q.x / bl) : vec3(0.0)) + gw, 1.0);
  o_level = vec4(float(st) / 3.0, 0.0, 0.0, 1.0);
}`;function un(e,t,n){let r=n.depth||P,i=n.width,a=n.height,o=st(n.viewWidth||n.width-2,n.viewHeight||n.height-2),l=Math.min(1,o),u=Math.ceil((i+8)/8)*8,d=Math.ceil((a+8)/8)*8,f=[{...g(e,t),filter:e.LINEAR}];if(t.floatTargets)try{let t=[{internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.UNSIGNED_INT_10F_11F_11F_REV,filter:e.LINEAR}];m(e,{width:4,height:4,attachments:t}).dispose(),f=t}catch{}let p=(t,n)=>m(e,{width:t,height:n,attachments:f}),_=p(u/2,d/2),v=p(u/4,d/4),y=p(u/8,d/8),b=p(u/2,d/2),x=p(i,a),S=p(u/4,d/4),C=new Float32Array([2/u,2/d]),w=new Float32Array([4/u,4/d]),T=new Float32Array([8/u,8/d]),E=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_hdr;
uniform sampler2D u_gAux;
uniform ivec2 u_anchor;      // world-anchoring offset 0..7
uniform vec4  u_p;           // x threshold, y 1/knee, z emissive weight, w sky weight
uniform float u_max;
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = base + ivec2(i, j);
    if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) continue;
    vec3 c = textureLod(u_hdr, (vec2(p) + 0.5) / vec2(size), 0.0).rgb;
    vec2 ze = texelFetch(u_gAux, p, 0).rg;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float k = clamp((lum - u_p.x) * u_p.y, 0.0, 1.0);
    float w = max(k * k * (3.0 - 2.0 * k), clamp(ze.g * u_p.z, 0.0, 1.0));
    if (ze.r > 0.985 || ze.r < 0.002) w *= u_p.w;
    acc += min(max(c, vec3(0.0)), vec3(u_max)) * w;
  }
  o_color = vec4(acc * 0.25, 1.0);
}`,`bloom.extract`),D=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;
uniform vec2 u_srcTexel;
out vec4 o_color;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel;
  vec3 c = textureLod(u_src, uv, 0.0).rgb * 4.0;
  c += textureLod(u_src, uv + vec2(-1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2(-1.0,  1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0,  1.0) * u_srcTexel, 0.0).rgb;
  o_color = vec4(c * 0.125, 1.0);
}`,`bloom.down`),O=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;      // kernel scale (1 = σ ≈ 2.8 source texels ≈ 11 px)
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);   // exp(-k² · 0.255)
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel, d = u_srcTexel * 2.0 * u_spread;
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    c += textureLod(u_src, uv + vec2(float(i), float(j)) * d, 0.0).rgb * w; ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,`bloom.downblur`),k=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_l1;
uniform sampler2D u_l2;
uniform sampler2D u_l3;
uniform vec2 u_t1;           // texel sizes of the three levels
uniform vec2 u_t2;
uniform vec2 u_t3;
uniform vec3 u_w;            // weights: tight L1, tight L2, halo L3 (intensity folded in)
out vec4 o_color;
vec3 tap4(sampler2D s, vec2 uv, vec2 h) {   // 4 bilinear taps at ±half a texel = 3×3 tent
  return 0.25 * (textureLod(s, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, -h.y), 0.0).rgb
               + textureLod(s, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, h.y), 0.0).rgb);
}
void main() {
  vec2 uv = gl_FragCoord.xy * u_t1;
  vec3 c = tap4(u_l1, uv, u_t1 * 0.5) * u_w.x + tap4(u_l2, uv, u_t2 * 0.5) * u_w.y + tap4(u_l3, uv, u_t3 * 0.5) * u_w.z;
  o_color = vec4(c, 1.0);
}`,`bloom.combine`),A=c(e,s,cn,`bloom.resolve`),j=c(e,s,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define GLOW_LIGHTS 6

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;
uniform vec2 u_thr;          // soft threshold on the luminance of L2: x = start, y = 1 / width
uniform vec4 u_vsize;        // xy = virtual full-res size (px), zw = anchoring offset (buffer px = uv · size − anchor)
uniform int u_winN;          // > 0: only the source inside a window round one of these lights; 0 = everywhere
uniform vec4 u_win[GLOW_LIGHTS];   // xy = buffer px of a point light, z = window radius px, w = weight
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);
void main() {
  vec2 uv = gl_FragCoord.xy * u_srcTexel, d = u_srcTexel * u_spread;   // same resolution as L2: a blur, not a downsample
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    vec2 tuv = uv + vec2(float(i), float(j)) * d;
    vec3 t = textureLod(u_src, tuv, 0.0).rgb;
    float k = clamp((dot(t, vec3(0.2126, 0.7152, 0.0722)) - u_thr.x) * u_thr.y, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    if (u_winN > 0) {
      vec2 p = tuv * u_vsize.xy - u_vsize.zw;
      float m = 0.0;
      for (int q = 0; q < GLOW_LIGHTS; q++) {
        if (q >= u_winN) break;
        m = max(m, u_win[q].w * (1.0 - smoothstep(0.6 * u_win[q].z, u_win[q].z, distance(p, u_win[q].xy))));
      }
      k *= m;
    }
    c += t * (k * w); ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,`bloom.glow`),M=new Float32Array([1/u,1/d,0,0]),N=/* @__PURE__ */ new Float32Array(2),F={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:/* @__PURE__ */ new Float32Array(2),u_vsize:new Float32Array([u,d,0,0]),u_winN:0,u_win:/* @__PURE__ */ new Float32Array(24)},I=c(e,s,ln,`bloom.quant`),L={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.NEAREST},R=null;try{R=[m(e,{width:i,height:a,attachments:[f[0],L]}),m(e,{width:i,height:a,attachments:[f[0],L]})]}catch{R=null}let ee=0,z=NaN,B=NaN,V={u_src:{tex:x.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:/* @__PURE__ */ new Int32Array(2),u_q:/* @__PURE__ */ new Float32Array(3),u_glow:{tex:S.tex[0],unit:2},u_glowP:M,u_glowAnchor:N,u_gAux:{tex:null,unit:3},u_dw:/* @__PURE__ */ new Float32Array(4),u_gsd:0,u_clsAnchor:/* @__PURE__ */ new Int32Array(16),u_clsZ:(/* @__PURE__ */ new Float32Array(8)).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},te=Math.round(r.behind*255)+.5,H={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:/* @__PURE__ */ new Int32Array(2),u_p:/* @__PURE__ */ new Float32Array(4),u_max:6},ne={u_src:{tex:null,unit:0},u_srcTexel:C,u_spread:1,u_anchor:/* @__PURE__ */ new Float32Array(2)},U={u_src:ne.u_src,u_srcTexel:C,u_anchor:ne.u_anchor,u_addGlow:0,u_glow:{tex:S.tex[0],unit:2},u_glowP:M,u_glowAnchor:N},W={u_l1:{tex:_.tex[0],unit:0},u_l2:{tex:v.tex[0],unit:1},u_l3:{tex:y.tex[0],unit:2},u_t1:C,u_t2:w,u_t3:T,u_w:/* @__PURE__ */ new Float32Array(3)},G=()=>(x.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),x.tex[0]);return{render(t,n){let r=(t.env||{}).bloom||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let s=fn(r.intensity,1.6);if(r.enabled===!1||s<=0||!n||!t.gAux)return G();let c=t.camera,u=c?Math.floor(c.x):0,d=c?Math.floor(c.y):0,f=((u-1)%8+8)%8,p=((d-1)%8+8)%8;H.u_hdr.tex=n,H.u_gAux.tex=t.gAux,H.u_anchor[0]=f,H.u_anchor[1]=p,H.u_p[0]=fn(r.threshold,.95),H.u_p[1]=1/Math.max(.001,fn(r.knee,.5)),H.u_p[2]=Math.max(0,fn(r.emissive,.8)),H.u_p[3]=Math.max(0,fn(r.sky,.1)),H.u_max=Math.max(.1,fn(r.max,6)),_.bind(),E.use(),E.set(H),h(e),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let m=Math.max(0,fn(r.halo,.1));ne.u_src.tex=_.tex[0],ne.u_srcTexel=C,v.bind(),D.use(),D.set(ne),h(e),ne.u_src.tex=v.tex[0],ne.u_srcTexel=w,ne.u_spread=Math.min(40,Math.max(8*l,fn(r.radius,10*o)))/22,y.bind(),O.use(),O.set(ne),h(e);let g=r.glow||dn,T=Math.max(0,fn(g.gain,1.8))*s;if(M[2]=T,N[0]=f,N[1]=p,T>0){F.u_src.tex=v.tex[0],F.u_srcTexel=w,F.u_spread=Math.min(40,Math.max(6*l,fn(g.radius,8*o)))/11.2,F.u_thr[0]=Math.max(0,fn(g.threshold,.02)),F.u_thr[1]=1/Math.max(.001,fn(g.knee,.04)),F.u_vsize[2]=f,F.u_vsize[3]=p;let n=0,r=g.points===!1?null:t.lights,s=Math.max(4,fn(g.window,10*o)),c=t.pointRampFrame===t.frame;if(r)for(let e=0;e<r.length&&n<6;e++){let t=r[e];if(t.kind!==1||t.soft||!(t.intensity>0)||t.x<-48||t.y<-48||t.x>i+48||t.y>a+48)continue;let o=n*4,l=Math.min(2.5,Math.max(.5,t.radius/96));F.u_win[o]=t.x,F.u_win[o+1]=t.y,F.u_win[o+2]=s*l,F.u_win[o+3]=Math.min(1,t.intensity)*(c&&typeof t.ramp==`number`?t.ramp:1),n++}F.u_winN=n,r&&n===0?M[2]=0:(S.bind(),j.use(),j.set(F),h(e))}let P=Math.max(0,fn(r.tight,1.4));W.u_w[0]=s*P*.6,W.u_w[1]=s*P*.9,W.u_w[2]=s*m*3.5,b.bind(),k.use(),k.set(W),h(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let L=Math.max(0,fn(r.quant,.05));if(ne.u_src.tex=b.tex[0],ne.u_srcTexel=C,ne.u_anchor[0]=f,ne.u_anchor[1]=p,U.u_addGlow=L>0&&R?0:1,x.bind(),A.use(),A.set(U),h(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),t.bloomQuantized=!1,L>0&&R){let n=R[ee],i=R[1-ee],a=u-z,o=d-B,s=!(Math.abs(a)<=64&&Math.abs(o)<=64);V.u_prev.tex=i.tex[1],V.u_shift[0]=s?1e4:a,V.u_shift[1]=s?0:o,V.u_q[0]=L,V.u_q[1]=Math.min(.45,Math.max(0,fn(r.hyst,.2))),V.u_q[2]=+(fn(r.half,0)>0);let c=t.cls;return V.u_gAux.tex=t.gAux,V.u_dw[0]=c?Math.min(1,Math.max(0,fn(r.ditherFar,0))):0,V.u_dw[1]=c?Math.min(1,Math.max(0,fn(r.dither,0))):0,V.u_dw[2]=c&&M[2]>0?Math.max(0,fn(g.step,0)):0,V.u_dw[3]=te,V.u_gsd=Math.min(1,Math.max(0,fn(g.stepDither,0))),c&&(V.u_clsAnchor=c.anchor,V.u_clsZ=c.z,V.u_clsWorld=c.world,V.u_clsSky=c.sky,V.u_clsCount=c.count),n.bind(),I.use(),I.set(V),h(e),z=u,B=d,ee=1-ee,t.bloomQuantized=!0,e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),n.tex[0]}return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),x.tex[0]},resetHistory(){z=NaN,B=NaN},dispose(){for(let e of[_,v,y,S,b,x])e.dispose();if(R)for(let e of R)e.dispose();for(let t of[E,D,O,k,A,I,j])e.deleteProgram(t.program)}}}const dn=Object.freeze({}),fn=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,pn=Object.freeze([`final`,`prelut`,`albedo`,`depth`,`normal`,`emissive`,`occluder`,`scene`,`sun`,`gi`,`shafts`,`fog`,`light`,`lightstops`,`hdr`,`bloom`,`haze`,`material`,`occlusion`,`shadow`]);Object.freeze([`sun`,`gi`,`shafts`,`bloom`]);const mn={sun:Tt,gi:Kt,shafts:$t,bloom:un},hn={sun:!0,gi:!1,shafts:!1,bloom:!1},$=(e,t)=>typeof e==`number`&&e===e?e:t,gn=(e,t,n,r,i)=>{t&&t.length>=3?(e[0]=t[0],e[1]=t[1],e[2]=t[2]):(e[0]=n,e[1]=r,e[2]=i)},_n=Object.freeze({}),vn=Object.freeze([.2,.2,.2]),yn=Object.freeze([1,1,1]),bn=Object.freeze({width:2,minThick:10,solid:.3}),xn=e=>.2126*e[0]+.7152*e[1]+.0722*e[2];let Sn=!1;function Cn(){let e=e=>new Float32Array(e);return{camF:/* @__PURE__ */ new Float64Array(2),camI:/* @__PURE__ */ new Int32Array(2),time:e(1),skyTop:e(3),skyBottom:e(3),skyGlowColor:e(3),skyGlow:e(3),ambNear:e(3),ambFar:e(3),sunColor:e(3),sun:e(4),gi:e(4),light:e(4),fogNear:e(3),fogFar:e(3),fog:e(4),fog2:e(4),shaft:e(3),gain:e(2),lightGain:.35,grade:e(8),tint:e(3),opts:e(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:e(3),farAmbFar:e(3),farSun:e(3),frame:e(4),shaftCol:e(4),shaftQ:e(4),far:e(4),far2:e(4),misc:e(4),matK:e(4),warm:e(4),pt:e(4),ptT:e(3),ptV:e(3),ptOpt:e(4),ptN:e(2),ptTint:e(3),ptColor:e(4),ptNear:e(3),ptQ:e(4),spark:e(4),pool:e(4),ptDith:e(4),ptBreath:e(2),glowL:e(2),ptW:e(4),poolQ:e(4),ptArrive:-1,actor:e(4),toe:e(4),area:e(32),areaCount:0,areaCol:e(32),areaK:e(32),areaLv:e(3),rim:e(4),rimCol:e(4),rimK:e(4),rimP:e(4),fogL:e(12),fogLK:e(12),post:e(4),land:e(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:e(4),frz:e(4),frzBand:e(32),frzOverlay:!1,frzBeam:e(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:e(4),giSkyL:e(3),ambNear0:e(3),ambFar0:e(3),sunColor0:e(3),skyLv:e(4),skyRamp:e(12),toe2:e(4),ambL:e(12)}}const wn=[.635,.32,.15],Tn=[1.1,.42,.15];function En(e,t,n,r,i){let a=st(r,i),o=e.sky||_n,s=o.glow||_n;gn(t.skyTop,o.top,.03,.03,.03),gn(t.skyBottom,o.bottom,.05,.05,.05),gn(t.skyGlowColor,s.color,0,0,0),t.skyGlow[0]=$(s.x,.5),t.skyGlow[1]=$(s.y,.1),t.skyGlow[2]=$(s.radius,.6);let c=e.ambient||_n;gn(t.ambNear,c.near,.3,.3,.3),gn(t.ambFar,c.far,.4,.4,.4);let l=e.sun||_n,u=l.enabled===!1?0:$(l.intensity,e.sun?1:.6);gn(t.sunColor,l.color,1,1,1),t.sunColor[0]*=u,t.sunColor[1]*=u,t.sunColor[2]*=u;let d=.35,f=.94;l.dir&&l.dir.length>=2&&(d=+l.dir[0]||0,f=+l.dir[1]||0);let p=Math.sqrt(d*d+f*f);p<1e-6?(d=0,f=1):(d/=p,f/=p),t.sun[0]=-d,t.sun[1]=-f,t.sun[2]=$(l.wrap,.6),t.sun[3]=Math.min(1,Math.max(0,$(l.face,1)));let m=e.gi||_n;t.gi[0]=$(m.intensity,1),t.gi[1]=$(m.depthFalloff,2),t.gi[2]=$(m.normal,.7),t.gi[3]=$(m.dirSign,1),t.gain[0]=$(m.emissiveGain,1),t.gain[1]=$(m.bgGain,.3)*t.gain[0],t.lightGain=$(m.lightGain,.35);let h=e.grade||_n;t.light[0]=$(e.fgLight,.1),t.light[1]=$(e.emissiveGain,.5),t.light[2]=$(h.bands,0),t.light[3]=$(o.gain,1);let g=e.fog||_n;gn(t.fogNear,g.near,.21,.21,.21),gn(t.fogFar,g.far,.52,.52,.52),t.fog[0]=e.fog?$(g.density,.825):0,t.fog[1]=$(g.start,.46),t.fog[2]=$(g.heightFalloff,0),t.fog[3]=$(g.mist,0),t.fog2[0]=$(g.baseY,NaN),t.fog2[1]=1/Math.max(1,$(g.heightRange,i)),t.fog2[2]=1/Math.max(4,$(g.mistScale,90*a)),t.fog2[3]=lt(e,$(g.mistSpeed,6*a));let _=e.shafts||_n;t.shaft[0]=$(_.zNear,.5),t.shaft[1]=Math.max($(_.zFar,.95),t.shaft[0]+.01),t.shaft[2]=_.enabled===!1||_.enabled===void 0&&!e.shafts?0:$(_.gain,1),t.frzOverlay=_.overlay===`far`;let v=e.bloom||_n;t.grade[0]=$(h.exposure,1),t.grade[1]=$(h.contrast,1),t.grade[2]=$(h.saturation,1),t.grade[3]=Math.min(1,Math.max(0,$(h.dither,.03)));let y=e.dof;if(y&&typeof y==`object`&&y.enabled!==!1){let e=Math.max(.005,$(y.range,(P.playMax-P.playMin)*.5+.02));t.grade[4]=$(y.focus,(P.playMin+P.playMax)*.5),t.grade[5]=e,t.grade[6]=Math.min(1,Math.max(0,$(y.strength,.6))),t.grade[7]=1/e}else t.grade[4]=0,t.grade[5]=0,t.grade[6]=0,t.grade[7]=0;gn(t.tint,h.tint,1,1,1),t.palette=e.palette??null,t.paletteB=e.paletteB??null,t.opts[0]=Math.min(1,Math.max(0,$(h.shoulder,.6))),t.opts[1]=t.paletteB===null?0:Math.min(1,Math.max(0,$(e.paletteMix,0))),t.opts[2]=0,t.opts[3]=v.enabled===!1?0:$(v.gain,1),n&&(t.ctx=n,n.cls=t.cls);let b=e.well;if(t.skyGlowPar=0,t.skyGlowParY=0,b&&typeof b.x==`number`){let e=$(b.parallax,.25);t.cls&&t.cls.far>=0?(t.skyGlow[0]=b.x/r,t.skyGlowPar=e,typeof b.y==`number`&&(t.skyGlow[1]+=b.y/i,t.skyGlowParY=e)):(t.skyGlow[0]=(b.x-Math.floor(t.camF[0]*e))/r,typeof b.y==`number`&&(t.skyGlow[1]=(b.y-Math.floor(t.camF[1]*e))/i))}let x=t.darkMap,S=!!(x&&x.on&&x.data),C=Math.min(1,Math.max(0,$(e.dark,0)*Math.max(0,$(e.darkGain,1)))),w=S?C*x.mean:C,T=1-w;t.dark=C;let E=C;if(typeof e.darkFar==`number`){let n=Math.min(1,Math.max(0,e.darkFar*Math.max(0,$(e.darkFarGain,1)))),r=t.time[0],i=r-t.darkT;t.darkEnv!==e||!(i>=0)||i>1?t.darkNow=n:i>0&&(t.darkNow+=(n-t.darkNow)*(1-Math.exp(-i*Math.max(0,$(e.darkFarRate,3.5)))),Math.abs(n-t.darkNow)<.002&&(t.darkNow=n)),t.darkT=r,t.darkEnv=e,E=Math.round(t.darkNow*500)/500}t.darkFar=E;let D=1-E,O=Math.min(1,Math.max(0,$(e.darkAmbient,.6))),k=1-O*w;n&&(n.skyScale=T),t.darkU[0]=C,t.darkU[1]=O,t.darkU[2]=T,t.darkU[3]=+!!S,gn(t.giSkyL,m.sky,0,0,0),t.giSkyL[0]*=T,t.giSkyL[1]*=T,t.giSkyL[2]*=T;for(let e=0;e<3;e++)t.ambNear0[e]=t.ambNear[e],t.ambFar0[e]=t.ambFar[e],t.sunColor0[e]=t.sunColor[e],t.farAmbNear[e]=t.ambNear[e]*D,t.farAmbFar[e]=t.ambFar[e]*D,t.farSun[e]=t.sunColor[e]*D,t.ambNear[e]*=k,t.ambFar[e]*=k,t.sunColor[e]*=T,t.fogNear[e]*=D,t.fogFar[e]*=D;t.shaft[2]*=D,t.light[3]*=D;let A=Math.max(0,$(m.far,.55))*D*t.gi[0];gn(t.giFar,m.sky,0,0,0),t.giFar[0]*=A,t.giFar[1]*=A,t.giFar[2]*=A,t.giFar[3]=t.cls&&t.cls.far>=0?1:0;let j=e.frame&&(e.frame.length>=3?e.frame:e.frame.color);j&&j.length>=3?(gn(t.frame,j,0,0,0),t.frame[3]=Math.min(.5,Math.max(.01,$(e.frame.length>=3?void 0:e.frame.z,t.frameZ0??P.frameZ)))):t.frame[3]=0;let M=_.streak||_n,N=$(_.intensity,.75)*.4;gn(t.shaftCol,_.color,1,1,1),t.shaftCol[0]*=N,t.shaftCol[1]*=N,t.shaftCol[2]*=N,t.shaftCol[3]=Math.min(1,Math.max(0,$(M.contrast,.26)));let F=l.farWellRange||_n;t.shaftQ[0]=Math.max(0,Math.round($(_.levels,3))),t.shaftQ[1]=Math.max(.001,$(_.levelTop,.9)),t.shaftQ[2]=$(F[0],.05),t.shaftQ[3]=Math.max($(F[1],.35),t.shaftQ[2]+.001);let I=!!(e.shafts&&typeof e.shafts==`object`&&e.shafts.enabled!==!1);t.far[0]=I?Math.min(1,Math.max(0,$(l.farWell,0))):0,!I&&$(l.farWell,0)>0&&!Sn&&(Sn=!0,console.warn(`[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.`)),t.far[1]=Math.max(.05,$(e.litClamp,.7)),t.far[2]=Math.max(0,$(g.mistFps,10)),t.far[3]=Math.min(1,Math.max(0,$(g.form,0)));let L=l.farShadow;t.far2[0]=L==null||L===!1?0:1,t.far2[1]=Math.min(1,Math.max(0,typeof L==`number`?L:.15)),t.far2[2]=Math.min(1,Math.max(0,$((e.ambient||_n).form,0))),t.far2[3]=Math.min(1,Math.max(0,$(g.hue,0))),t.misc[0]=Math.max(0,$(_.sky,1)),t.misc[1]=Math.min(.5,Math.max(0,$((e.lights||_n).penumbra,0))),t.misc[2]=Math.min(1,Math.max(0,$(l.farShadowAir,1))),t.misc[3]=Math.min(1,Math.max(0,$(g.keepShade,0)));let R=e.occlusion||_n,ee=e.bloom||_n;t.matK[1]=Math.min(1,Math.max(0,$(R.fill,.6))),t.matK[2]=Math.min(1,Math.max(0,$(R.key,.3))),t.matK[3]=ee.enabled===!1?0:Math.max(.05,$(ee.threshold,.95))*.98;let z=e.warmCap;if(z&&typeof z==`object`){let e=z.ratio||_n;t.warm[0]=Math.max(.05,$(z.clamp,.45)),t.warm[1]=Math.min(1,Math.max(.1,$(z.knee,.6))),t.warm[2]=$(e[0],1.15),t.warm[3]=$(e[1],1.6)}else t.warm[0]=1,t.warm[1]=1,t.warm[2]=0,t.warm[3]=0;let B=e.lights||_n,V=B.steps||_n;t.pt[0]=B.enabled===!1?0:Math.max(0,$(B.k,3)),t.pt[1]=Math.max(.01,$(B.falloff,.55)),t.pt[2]=Math.max(.1,$(B.cutoff,2)),t.pt[3]=Math.min(16,Math.max(0,Math.round($(B.budget,0))));for(let e=0;e<3;e++){let n=V[e];t.ptT[e]=n?$(n[0],wn[e]):wn[e],t.ptV[e]=n?$(n[1],Tn[e]):Tn[e]}t.ptOpt[0]=Math.min(1,Math.max(0,$(B.shadowMin,0))),t.ptOpt[1]=Math.max(.5,$(B.soak,28*a)),t.ptOpt[2]=Math.max(.25,$(B.shadow,6*a)),t.ptOpt[3]=Math.max(0,$(B.free,3*a)),t.ptN[0]=$(B.normal,.3),t.ptN[1]=Math.max(1,$(B.stride,2)),gn(t.ptTint,B.tint,1,1,1),B.color&&B.color.length>=3?(gn(t.ptColor,B.color,1,1,1),t.ptColor[3]=1):t.ptColor[3]=0,gn(t.ptNear,B.tintNear,1,1,1);let te=B.spark||_n;if(t.ptQ[0]=Math.round($(B.levels,0)),t.ptQ[1]=Math.min(.95,Math.max(.05,$(B.fade,.4))),t.ptQ[2]=Math.min(1,Math.max(0,$(te.self,.2))),t.ptQ[3]=0,t.spark[0]=t.pt[0]>0&&te.enabled!==!1?Math.max(0,$(te.k,.5)):0,t.spark[1]=Math.max(.2,$(te.reach,1.5)),t.spark[2]=Math.min(1,Math.max(0,$(te.lit,.12))),t.spark[3]=0,e.actorLight&&e.actorLight.length>=3?(gn(t.actor,e.actorLight,0,0,0),t.actor[3]=1):t.actor[3]=0,e.toe&&e.toe.length>=3){let n=$(e.toe[3],0);gn(t.toe,e.toe,0,0,0),t.toe[3]=n>0?1+Math.max(1.5,n):1}else t.toe[3]=0;let H=B.pool||_n,ne=Math.min(1,Math.max(0,(C-.05)/.25));t.pool[0]=t.pt[0]>0&&H.enabled!==!1?Math.max(0,$(H.k,2.2))*(S?+(ne>0):ne*ne*(3-2*ne)):0,t.pool[1]=Math.max(.2,$(H.reach,1.8)),t.pool[2]=Math.max(0,$(H.min,.2)),t.pool[3]=H.own===!1?0:1,t.ptDith[0]=Math.min(1,Math.max(0,$(B.dither,.02))),t.ptDith[1]=Math.max(0,Math.round($(te.levels,3))),t.ptDith[2]=Math.min(1,Math.max(0,$(te.dither,.1))),t.ptDith[3]=0;let U=B.glow||_n;t.glowL[0]=t.pt[0]>0?Math.max(0,$(U.k,1)):0,t.glowL[1]=Math.max(.1,$(U.reach,.6)),t.ptW[0]=Math.min(1,Math.max(0,$(B.wobble,.4))),t.ptW[1]=Math.min(1,Math.max(0,$(te.wobble,.35))),t.ptW[2]=Math.min(2,$(H.normal,.55)),t.ptW[3]=1/Math.max(2,$(B.wobbleScale,9*a)),t.poolQ[0]=Math.max(0,Math.round($(H.levels,0))),t.poolQ[1]=Math.min(1,Math.max(0,$(H.dither,0))),t.poolQ[2]=Math.min(1,Math.max(0,$(H.wobble,t.ptW[0]))),t.poolQ[3]=0,t.ptArrive=$(B.arrive,-1),t.ptBreath[0]=Math.min(.1,Math.max(0,$(B.breath,.02))),t.ptBreath[1]=t.ptBreath[0]>0?6.2831853*Math.floor(t.time[0]*10)/(10*Math.max(.5,ct(e,$(B.breathPeriod,4.2)))):0;let W=s.ramp;if(t.skyLv[0]=t.cls&&t.cls.far>=0?Math.min(4,Math.max(0,Math.round($(s.levels,o.glow?3:0)))):0,t.skyLv[1]=Math.min(1,Math.max(0,$(s.dither,.2))),t.skyLv[2]=Math.max(0,$(s.radiusY,0)),t.skyLv[3]=W&&W.length>=t.skyLv[0]&&t.skyLv[0]>0?1:0,t.skyLv[3]>0)for(let e=0;e<4&&e<W.length;e++){let n=W[e]||_n;t.skyRamp[e*3]=$(n[0],0),t.skyRamp[e*3+1]=$(n[1],0),t.skyRamp[e*3+2]=$(n[2],0)}let G=e.toeAlbedo;t.toe2[0]=G&&G.length>=2?Math.min(.9,Math.max(0,$(G[0],0))):0,t.toe2[1]=G&&G.length>=2?1/Math.max(1e-4,$(G[1],.05)):0,t.toe2[2]=Math.max(0,$(g.emissiveCut,0)),t.toe2[3]=G?Math.min(0,Math.max(-1,$(G[2],-1))):-1;for(let e=0;e<3;e++){let n=e===0?c.bg1:e===1?c.bg2:c.bg3,r=e*4;n&&n.length>=3?(t.ambL[r]=$(n[0],0)*D,t.ambL[r+1]=$(n[1],0)*D,t.ambL[r+2]=$(n[2],0)*D,t.ambL[r+3]=1):t.ambL[r+3]=0}let re=e.areaGlow||_n,K=re.enabled===!1?null:e.areas,ie=Math.max(0,$(re.gain,1)),ae=0;if(K&&K.length&&ie>0){let e=re.color&&re.color.length>=3?re.color:vn,n=$(re.spread,1),r=Math.min(1,Math.max(0,$(re.wobble,.25)));for(let i=0;i<K.length&&ae<8;i++){let o=K[i];if(!o||typeof o.x!=`number`||typeof o.y!=`number`)continue;let s=typeof o.level==`number`?Math.round(Math.min(1,Math.max(0,o.level))*8)/8:1;if(!(s>0))continue;let c=ae*4,l=(o.shape??re.shape)===`pool`;t.area[c]=o.x,t.area[c+1]=o.y,l?(t.area[c+2]=Math.max(4,$(o.w,80*a)*.5*n),t.area[c+3]=Math.max(4,$(o.h,$(o.w,80*a))*.5)):(t.area[c+2]=Math.max(4,$(o.w,40*a)*.5*n),t.area[c+3]=Math.max(8,$(o.h,$(re.height,110*a))));let u=o.color&&o.color.length>=3?o.color:e,d=ie*D*Math.max(0,$(o.gain,1))*s;t.areaCol[c]=u[0],t.areaCol[c+1]=u[1],t.areaCol[c+2]=u[2],t.areaCol[c]*=d,t.areaCol[c+1]*=d,t.areaCol[c+2]*=d,t.areaCol[c+3]=Math.min(1,Math.max(0,$(o.onMaterial,$(re.onMaterial,0)))),t.areaK[c]=+!!l,t.areaK[c+1]=Math.min(1,Math.max(0,$(o.falloff,$(re.falloff,1)))),t.areaK[c+2]=l?r:0,t.areaK[c+3]=a===1?0:1/(9*a),ae++}let i=re.levels||_n;t.areaLv[0]=$(i[0],1),t.areaLv[1]=$(i[1],.55),t.areaLv[2]=$(i[2],.25)}t.areaCount=ae;let q=e.rim,oe=q&&typeof q==`object`&&q.enabled!==!1?Math.max(0,$(q.gain,1)):0;if(oe>0||q&&($(q.emissive,0)>0||$(q.glow,0)>0)&&q.enabled!==!1){let e=d,n=f;q.dir&&q.dir.length>=2&&(+q.dir[0]||+q.dir[1])&&(e=+q.dir[0]||0,n=+q.dir[1]||0);let r=Math.max(Math.abs(e),Math.abs(n),1e-6);t.rim[0]=0-Math.round(e/r),t.rim[1]=0-Math.round(n/r),t.rim[2]=Math.min(4,Math.max(1,Math.round($(q.width,1)))),t.rim[3]=q.fg===!1?0:q.fg===`all`?2:1;let i=q.plane===!0;if(i){let r=Math.hypot(e,n)||1,i=Math.min(4,Math.max(1,$(q.width,bn.width))),o=Math.round(i*Math.abs(e)/r),s=Math.round(i*Math.abs(n)/r);t.rimP[0]=e>0?0-o:o,t.rimP[1]=n>0?0-s:s,t.rimP[2]=Math.min(24,Math.max(1,Math.round($(q.minThick,bn.minThick*a)))),t.rimP[3]=0,t.rim[3]=q.fg===!0?1:q.fg===`all`?2:0}else t.rimP[0]=0,t.rimP[1]=0,t.rimP[2]=0,t.rimP[3]=0;let o=q.color&&q.color.length>=3?q.color:l.color&&l.color.length>=3?l.color:yn;t.rimCol[0]=o[0]*oe*D,t.rimCol[1]=o[1]*oe*D,t.rimCol[2]=o[2]*oe*D,t.rimCol[3]=1,t.rimK[0]=Math.max(0,$(q.emissive,0)),t.rimK[1]=Math.max(0,$(q.glow,0));let s=i||q.line===!0||q.line!==!1&&(q.solid!==void 0||q.bloom!==void 0);t.rimK[2]=s?1+Math.min(1,Math.max(0,$(q.solid,i?bn.solid:.5))):0,t.rimK[3]=s&&q.bloom!==!0&&v.enabled!==!1?Math.max(.05,$(v.threshold,.95))*.98:0}else t.rimCol[0]=0,t.rimCol[1]=0,t.rimCol[2]=0,t.rimCol[3]=0,t.rimK[0]=0,t.rimK[1]=0,t.rimK[2]=0,t.rimK[3]=0,t.rimP[2]=0;let se=g.layers||_n;for(let e=0;e<3;e++){let n=e===0?se.bg1:e===1?se.bg2:se.bg3,r=e*4,i=n&&n.color;i&&i.length>=3?(t.fogL[r]=$(i[0],0)*D,t.fogL[r+1]=$(i[1],0)*D,t.fogL[r+2]=$(i[2],0)*D,t.fogL[r+3]=1):t.fogL[r+3]=0,n&&typeof n.amount==`number`?(t.fogLK[r]=2,t.fogLK[r+1]=Math.min(1,Math.max(0,n.amount))):n&&typeof n.density==`number`?(t.fogLK[r]=1,t.fogLK[r+1]=Math.max(0,n.density)):(t.fogLK[r]=0,t.fogLK[r+1]=0)}t.post[0]=Math.max(0,$(v.quant,.05)),t.post[1]=Math.min(1,Math.max(0,$(h.ditherFar,0))),t.land[0]=Math.min(1,Math.max(0,$(v.land,.85))),t.land[1]=Math.max(0,$(v.landGain,4)),t.land[2]=Math.max(0,$(v.landMax,1.5))}function Dn(t,n={}){let r=Math.max(16,Math.round(n.width??640)),i=Math.max(16,Math.round(n.height??360)),a=r+2,s=i+2,c=n.depth,l=c?typeof c.glsl==`string`&&c.Z?c:N(c):P,d=Object.freeze({width:a,height:s,depth:l,viewWidth:r,viewHeight:i,pad:1}),f=e=>Number.isInteger(e)?e.toFixed(1):String(e),h=`${l.glsl}#define VIEW_W ${f(r)}\n#define VIEW_H ${f(i)}\n#define VIEW_HALF vec2(${f(r/2)}, ${f(i/2)})\n`,g=n.letterbox??[.027,.031,.039],v=new Float32Array([g[0],g[1],g[2],1]),y=n.autoResize!==!1,b=n.subpixel!==!1,x=!!n.debugGL,S=n.nopasses,C=S===!0||S===`1`||S===`true`||S===`all`,T=new Set(Array.isArray(S)?S.map(String):typeof S==`string`&&!C?S.split(`,`).map(e=>e.trim()):[]),D=e=>!(C||T.has(e)),O,k,A=new le;A.defaultZ=l.Z.ACTOR;let j=new Qe,M=new ft(r,i),F,I,L,R,ee,z,B,V,te=null,H=n.passes||{},ne=e=>({name:e,factory:H[e]===!1||H[e]===null?null:H[e]||mn[e],pass:null,failed:!1,white:hn[e]}),U={sun:ne(`sun`),gi:ne(`gi`),shafts:ne(`shafts`),bloom:ne(`bloom`)},W=Cn();W.frameZ0=l.frameZ;let G=_n,re=[],K=n.quality??`high`,ie=/* @__PURE__ */ new Float64Array(4),ae=!1,q=!1,oe=!1,se=n.profile!==!1,ce=performance.now(),ue=n.scale??0,de=0,fe=0,pe=/* @__PURE__ */ new Float32Array(2),me=Math.max(0,Math.min(128,(n.guard??48)|0)),he=null,ge=/* @__PURE__ */ new Set,_e,ve=[],ye=[],be=Math.round((l.playMax+.02)*255),Se=/* @__PURE__ */ new Set,Ce={layer:null,zb:0};function we(e,t){let n=256,r=-1;for(let i=0;i<ye.length;i++){let a=ye[i],o=Math.floor(e-a.x),s=Math.floor(t-a.y);if(o<0||s<0||o>=a.width||s>=a.height)continue;let c=(s*a.width+o)*4,l=a.aux[c];l===0||l>be||l>=n||(n=l,r=a.albedo[c+3],Ce.layer=a,Ce.zb=l)}return r}let Te=0;function Ee(){let e=0,t=0,n=-1;if(ye.length===0)X.lightsInSolid=0;else{for(let r=0;r<xt;r++){let i=vt[r];i.intensity>0&&i.radius>0&&(we(i.x,i.y)<128||(e++,n<0&&(n=r),t=Math.imul(t^r+1,16777619),t=Math.imul(t^Math.round(i.x),16777619),t=Math.imul(t^Math.round(i.y),16777619)))}X.lightsInSolid=e,e>0&&t!==Te&&Se.size<64&&De(n),Te=t}}function De(e){let t=[],n=0;for(let r=e;r<xt;r++){let e=vt[r];if(!(e.intensity>0)||!(e.radius>0))continue;let i=we(e.x,e.y);if(i<128)continue;let a=e.name||`${e.kind}@${Math.round(e.x)},${Math.round(e.y)}`;Se.has(a)||(Se.add(a),n++,t.length<4&&t.push(`${e.name?`"${e.name}"`:`#${r}`} (${[`plain`,`point`,`spark`,`glow`][e.kind]||`plain`} at ${Math.round(e.x)},${Math.round(e.y)}: layer "${Ce.layer.name}", occ ${i}, z ${(Ce.zb/255).toFixed(2)})`))}n!==0&&console.warn(`[renderer] ${n} light(s) sit INSIDE a play-plane occluder: ${t.join(`, `)}${n>t.length?`, +${n-t.length} more`:``}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 — brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) — or move the light out of the solid (stats.lightsInSolid counts them).`)}let Oe=!1;function ke(){let e=G.ambient?G.ambient.ceiling:void 0,t=typeof e==`number`&&e>0?e:.5,n=0;for(let e=0;e<xt;e++){let t=vt[e];if(!(t.intensity>0)||!(t.radius>0))continue;let r=xn(t.color)*t.intensity;r>n&&(n=r)}let r=xn(W.ambNear),i=xn(W.sunColor)+n;!(i>1e-4)||!(r>t*i*1.02)?X.ambientCeiling=0:(X.ambientCeiling=Math.round(r/i*100)/100,!Oe&&e&&(Oe=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${r.toFixed(3)}) is ${Math.round(100*r/i)} % of the key (sun + the strongest light, luma ${i.toFixed(3)}); past ${Math.round(t*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05–0.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`)))}let Me=1,Ne=1,Pe=/* @__PURE__ */ new Float64Array(4),Fe=new Uint32Array(Pe.buffer),Ie=-1,Le=-1,Re=!1,Be=!1,Ve=/* @__PURE__ */ new Uint8Array(4),Ue=n.shaftMarch===!0,Ge=!0,Ke=null,qe=-1,Je=!1,Xe=!1,Ze=null,$e=n.skyMap!==!1,et=-1,tt=``,rt=NaN,it=0,at=0,ot=!1,ct=!1,ut=/* @__PURE__ */ new Int32Array(10),dt=/* @__PURE__ */ new Int32Array(5),pt=0,ht=/* @__PURE__ */ new Int32Array(4),gt=Ae,_t=je({tier:()=>K,apply:(e,t)=>Lt(e,t)}),vt=[],yt=[],bt=[],xt=0,J={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},St=null,Ct=-1;function wt(e){if(St===e&&Ct===w()||(St=e,Ct=w(),!E()))return;let t=e&&e.grade||_n,n=[];$(t.saturation,1)!==1&&n.push(`grade.saturation ${t.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),$(t.shoulder,.6)<.999&&$(t.exposure,1)>1.5&&n.push(`grade.exposure ${t.exposure} pushes it into the shoulder`),k.floatTargets||n.push(`no float render targets: bloom may still land on it`),e&&e.palette&&$(t.dither,.03)>.2&&n.push(`a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one`),n.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${n.join(`; `)}.`)}let Tt,Et,Y={gl:null,caps:null,width:a,height:s,viewWidth:r,viewHeight:i,pad:1,gAlbedo:null,gAux:null,scene:null,env:_n,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:K,timer:null,lights:bt,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Dt={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},X={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Dt,passMs:Dt,gpuMs:null,giSkipped:`none`,calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:``,bytes:0},autoTier:``,gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function Ot(){let e=X.key,t=G.sun||_n,n=t.cookie||_n,r=t.cast||_n,i=G.shafts,a=t.enabled!==!1&&xn(W.sunColor)>1e-4;e.sun=a?Math.round(xn(W.sunColor)*1e3)/1e3:0,e.shadows=a&&$(t.shadowLength,90)>0?Math.min(1,Math.max(0,$(t.shadowStrength,1))):0,e.cast=a&&r.enabled!==!1&&$(r.dist,160)>0?1:0,e.cookie=a?Math.min(1,Math.max(0,$(n.contrast,0))):0,e.drift=e.cookie>0?Math.abs(lt(G,$(n.speed,0))):0,e.cloud=+(e.cookie>0&&n.kind===`cloud`),e.cookieFar=e.cookie>0?Math.min(1,Math.max(0,$(n.far,0))):0,e.shafts=i&&typeof i==`object`&&i.enabled!==!1?Math.max(0,$(i.intensity,.75)):0,e.rim=W.rimCol[3]>.5?W.rimP[2]>.5?3:W.rimK[2]>.5?2:1:0,e.farShadow=W.far2[0]}let kt=/* @__PURE__ */ new Set,At=/* @__PURE__ */ new Set;function jt(e,t=!1){if(e.pass=null,e.failed=!1,(t||D(e.name))&&e.factory){try{if(e.pass=e.factory(O,k,d),!e.pass||typeof e.pass.render!=`function`)throw Error(`factory did not return a pass`);typeof e.pass.setQuality==`function`&&e.pass.setQuality(K)}catch(t){e.pass=null,e.failed=!0,console.warn(`[renderer] ${e.name} pass could not be created — using a neutral texture.`,t)}Jt()}}function Mt(){X.passesOff.length=0;for(let e of[`sun`,`gi`,`shafts`,`bloom`])(!U[e].pass||U[e].failed||ge.has(e))&&X.passesOff.push(e)}function Nt(){let e=U.gi.pass;e&&!U.gi.failed&&typeof e.resetHistory==`function`&&e.resetHistory();let t=U.bloom.pass;t&&!U.bloom.failed&&typeof t.resetHistory==`function`&&t.resetHistory(),Ie=-1,Le=-1}function Pt(){O.bindFramebuffer(O.FRAMEBUFFER,null),O.readPixels(0,0,1,1,O.RGBA,O.UNSIGNED_BYTE,Ve)}function Ft(e){ar._frame(),ar._frame(),Pt();let t=performance.now();for(let t=0;t<e;t++)ar._frame();Pt();let n=performance.now();return Pt(),(n-t-(performance.now()-n))/e}function It(e){K=e,Y.quality=e;for(let t of[`sun`,`gi`,`shafts`,`bloom`]){let n=U[t];if(n.pass&&!n.failed&&typeof n.pass.setQuality==`function`)try{n.pass.setQuality(e)}catch(e){console.warn(`[renderer] ${t}.setQuality failed`,e)}}let t=U.gi.pass;(e===`low`||!t||U.gi.failed||typeof t.wantsGuard==`function`&&!t.wantsGuard(e))&&!q&&F&&(F.freeWide(),he&&=(he.dispose(),null)),Ie=-1,Le=-1,Xe=!1}function Lt(e,t){if(It(e),X.autoTier=e,typeof ar.onAutoQuality==`function`)try{ar.onAutoQuality(e,t)}catch(e){console.warn(`[renderer] onAutoQuality threw`,e)}}function Rt(){_t.on&&!Re&&_t.frame(performance.now())}function zt(e){_t.on&&_t.hold(e,performance.now())}function Bt(){_t.on&&_t.newScene(performance.now())}function Vt(){if(Je)return!0;if(Yt!==-1&&G===Ke&&Ne===qe&&X.frame&15)return!1;Ke=G,qe=Ne;let e=en();return e!==Yt&&(Yt=e,!0)}function Ht(){let e=se?performance.now():0,t=un(8)===!0;if(Je=t,!t){let e=U.shafts.pass;if(e&&!U.shafts.failed&&typeof e.freezeRelease==`function`)try{e.freezeRelease()}catch{}}se&&(X.lightFreezeMs=performance.now()-e),zt(8),Xe=!1}function Ut(){let e=null;for(let t=0;t<re.length;t++){let n=re[t],r=n&&n.parallax;!n||r&&(r[0]!==1||r[1]!==1)||e&&n.name!==`play`||(e=n)}return e&&(e.width|0)>0&&(e.height|0)>0?e:null}function Wt(){let e=G.gi||_n;return Math.round(($(e.skyBelow,1)*7.9+$(e.solidDepth,4)*.61+$(e.sceneScale,1)*2.11+me*.0131)*1e3)|0}function Gt(e,t,n,r){let i=ut[2],a=ut[3],o=0,s=0,c=i,l=a;n>0&&r>0&&(o=Math.max(0,Math.floor(e)),s=Math.max(0,Math.floor(t)),c=Math.min(i,Math.ceil(e+n)),l=Math.min(a,Math.ceil(t+r))),dt[4]&&(o=Math.min(o,dt[0]),s=Math.min(s,dt[1]),c=Math.max(c,dt[2]),l=Math.max(l,dt[3])),dt[0]=o,dt[1]=s,dt[2]=c,dt[3]=l,dt[4]=1,pt=X.frame}function Kt(e,t=!1){let n=U.gi.pass,o=Ze,c=$e&&!!o&&o.ok&&!!n&&!U.gi.failed&&!ge.has(`gi`)&&typeof n.bakeSky==`function`;if(!c||K===`low`||F.pending>0){if(!c&&o&&(o.map||o.building))o.cancel(),o.release(),et=-1,at=0,it=0,ot=!1;else if(o&&o.building&&K===`low`&&(o.cancel(),et=-1,it=at,ot=!1,ct=!1,n&&typeof n.bakeSky==`function`))try{n.bakeSky(null)}catch{}Y.skyMap=null,X.skyMap.ready=!1;return}let l=o,u=(G.gi||_n).sky;if(!l.building&&!(u&&(u[0]>0||u[1]>0||u[2]>0)))Y.skyMap=null,X.skyMap.ready=!1;else{if(et!==Ne||at>0&&it>=at&&(rt!==Wt()||gt.indexOf(K)>gt.indexOf(tt))){let e=et!==Ne;et=Ne,dt[4]=0;let t=Ut();if(l.cancel(),at=0,it=0,ot=!1,ct=!1,!t||!l.begin(t.x|0,t.y|0,t.width|0,t.height|0,null,!e))l.release();else{let n=t.width|0,a=t.height|0,o=Math.max(0,n-r),s=Math.max(0,a-i),c=o>0?Math.ceil(o/(r-96))+1:1,l=s>0?Math.ceil(s/(i-96))+1:1;ut[0]=t.x|0,ut[1]=t.y|0,ut[2]=n,ut[3]=a,ut[4]=c,ut[5]=l,ut[6]=c>1?Math.max(1,Math.round(r-o/(c-1))):1,ut[7]=l>1?Math.max(1,Math.round(i-s/(l-1))):1,at=c*l,ot=e,tt=K,rt=Wt(),X.skyMap.bakes++,X.skyMap.views=at,X.skyMap.tier=K}}else dt[4]&&at>0&&it>=at&&(e||X.frame-pt>=24)&&(dt[4]=0,l.begin(ut[0],ut[1],ut[2],ut[3],null,!0)&&(it=0,ct=!1,tt=K,X.skyMap.partial++));if(it<at&&l.building&&(e||!t)){let t=ut[4],o=ut[5],c=Math.max(0,ut[2]-r),u=Math.max(0,ut[3]-i),d=typeof n.wantsGuard!=`function`||n.wantsGuard(K)?me:0,f=W.camF[0],p=W.camF[1],m=W.camI[0],h=W.camI[1],g=W.gain[0],_=W.gain[1];W.gain[0]=0,W.gain[1]=0;let v=e?at:1,y=!0;try{for(;it<at&&v>0;){let e=it%t,f=it/t|0,p=ut[0]+(t>1?Math.round(e*c/(t-1)):0),m=ut[1]+(o>1?Math.round(f*u/(o-1)):0);if(it++,ct){let e=p-ut[0],t=m-ut[1];if(e>=ht[0]+ht[2]||e+r<=ht[0]||t>=ht[1]+ht[3]||t+i<=ht[1])continue}if(v--,W.camF[0]=p,W.camF[1]=m,W.camI[0]=p,W.camI[1]=m,F.render(W,null),d>0){F.renderWide(W,null,d);let e=F.wideTarget;he&&he.target.width===a+2*d||(he&&he.dispose(),he=He(O,k,{width:a+2*d,height:s+2*d})),he.render(e.tex[0],e.tex[1],W,yt,0,d),I.copyFrom(he.target,d),Y.sceneWide=he.texture,Y.gAlbedoWide=e.tex[0],Y.guard=d}else I.render(F.albedo,F.aux,W,yt,0),Y.sceneWide=null,Y.gAlbedoWide=null,Y.guard=0;Y.gAlbedo=F.albedo,Y.gAux=F.aux,Y.scene=I.texture,Y.env=G,Y.camera.x=p,Y.camera.y=m,Y.cameraF.x=p,Y.cameraF.y=m,Y.quality=K;let h=n.bakeSky(Y);if(!h){y=!1;break}l.add(h.tex,h.dir,p,m,ut[6],ut[7]),X.skyMap.done=it}}catch(e){y=!1,console.warn(`[renderer] sky map bake failed — the GI pass traces the sky per frame.`,e)}if(W.gain[0]=g,W.gain[1]=_,W.camF[0]=f,W.camF[1]=p,W.camI[0]=m,W.camI[1]=h,Y.camera.x=m,Y.camera.y=h,Y.cameraF.x=f,Y.cameraF.y=p,Jt(),!y)l.cancel(),ot&&l.release(),it=at,ot=!1,ct=!1,$e=!1;else if(it>=at){l.finish(),ot=!1,ct=!1;try{n.bakeSky(null)}catch{}}Ie=-1,Le=-1,zt(4),Xe=!1}Y.skyMap=l.map,X.skyMap.ready=!!Y.skyMap,X.skyMap.bytes=l.bytes}}function qt(){let a=e(t);O=a.gl,k=a.caps,Y.gl=O,Y.caps=k,u(O,h),B=p(O,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),V=p(O,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),F=ze(O,k,d),I=He(O,k,d),he=null,Ze=null;try{Ze=Xt(O,k,d,{pad:1})}catch(e){console.warn(`[renderer] sky map unavailable — the GI pass traces the sky per frame.`,e)}et=-1,at=0,it=0,ot=!1,ct=!1,dt[4]=0,Y.skyMap=null,L=Ye(O,k,d),R=nt(O,k,d),ee=mt(O,{width:r,height:i},d),z=null,A.init(O),j.init(O,d),M.init(O),jt(U.sun),jt(U.gi),jt(U.shafts),jt(U.bloom),Mt(),te=n.gpuTiming&&k.timerExt?_(O,k):null,X.gpuMs=te?te.results:null;let o=typeof ar.onContextRestored==`function`;F.setLayers(re,o?{..._e||_n,restore:!0}:_e),W.cls=F.classes,Yt=-1,Ne++,W.frz[2]=0,W.frzTex=null,Me++,Ie=-1,Le=-1,J.gAlbedo=F.albedo,J.gAux=F.aux,J.gMat=F.mat,J.sun=B,J.gi=V,J.giDir=null,J.shafts=V,Tt=V,Et=L.texture,oe=!1,Jt()}function Jt(){O.disable(O.BLEND),O.disable(O.DEPTH_TEST),O.disable(O.SCISSOR_TEST),O.disable(O.CULL_FACE),O.disable(O.STENCIL_TEST),O.depthMask(!1),O.colorMask(!0,!0,!0,!0),O.bindVertexArray(null),O.activeTexture(O.TEXTURE0)}let Yt=-1,Zt=[.45,.95],Qt=/* @__PURE__ */ new Float64Array(1),$t=new Uint32Array(Qt.buffer),Z=(e,t)=>(Qt[0]=typeof t==`number`?t:t===!1?-1:t==null?-2:1,Math.imul(Math.imul(e^$t[0],16777619)^$t[1],16777619));function en(){let e=G.shafts||_n,t=e.source||G.sky&&G.sky.glow||_n,n=e.streak||_n,r=G.well||_n,i=e.sources&&e.sources[0]||_n,a=e.dir||G.sun&&G.sun.dir||_n,o=e.origin||_n,s=e.color||_n,c=0x811c9dc5^Ne;c=Z(c,e.enabled),c=Z(c,e.intensity),c=Z(c,e.decay),c=Z(c,e.density),c=Z(c,e.zNear),c=Z(c,e.zFar),c=Z(c,e.zFrame),c=Z(c,e.occlusion),c=Z(c,e.midOcclusion),c=Z(c,e.softness),c=Z(c,e.sourceDepth),c=Z(c,e.farGain),c=Z(c,e.glowWeight),c=Z(c,e.skyLum),c=Z(c,e.noise),c=Z(c,+(e.mode===`radial`)),c=Z(c,t.x),c=Z(c,t.y),c=Z(c,t.radius),c=Z(c,t.radiusY),c=Z(c,t.power),c=Z(c,i.worldX),c=Z(c,i.x),c=Z(c,i.y),c=Z(c,i.radius),c=Z(c,i.radiusY),c=Z(c,i.weight),c=Z(c,r.x),c=Z(c,r.y),c=Z(c,r.parallax),c=Z(c,i.worldY),c=Z(c,a[0]),c=Z(c,a[1]),c=Z(c,o[0]),c=Z(c,o[1]),c=Z(c,s[0]),c=Z(c,s[1]),c=Z(c,s[2]),c=Z(c,n.scale),c=Z(c,n.count),c=Z(c,n.contrast),c=Z(c,e.peak),c=Z(c,e.peakNear),c=Z(c,(e.peakRange||_n)[0]),c=Z(c,(e.peakRange||_n)[1]);let l=e.sources&&e.sources[1]||_n;return c=Z(c,l.worldX),c=Z(c,l.worldY),c=Z(c,l.x),c=Z(c,l.y),c=Z(c,l.radius),c=Z(c,l.radiusY),c=Z(c,l.weight),c>>>0}let tn=null,nn=!1,rn=-1,an=-1,on=-1,Q=0,sn=-1,cn=(e,t)=>{let n=[];for(let r=0;r<e;r+=t)n.push(r);return n.push(e),n},ln=(e,t)=>Math.round(e*t)>>1;function un(e){let t=F.classes,n=U.shafts,r=n.pass,i=Q>0&&sn===Ne;if(Q>0&&Q--,nn||(on=Ne),tn&&(tn.epoch!==Ne||tn.pass!==r)&&(tn=null,Yt=en(),Ke=G,qe=Ne),!r||n.failed||ge.has(`shafts`)||t.far<0||!r.canFreeze||!(t.farPar[0]>0)||!(t.farPar[1]>0)){tn=null,rn=Ne,W.frz[2]=0,W.frzTex=null,W.frzBand.fill(0);return}let a=tn;if(!a){let e=t.farPar[0],n=t.farPar[1],i=r.outWidth,o=r.outHeight,s=Math.max(1,Math.round(2/e)),c=Math.max(1,Math.round(2/n)),u=Math.floor(t.camRange[0]/s),d=Math.floor(t.camRange[1]/c),f=u>0&&d>0,p=Math.max(1,Math.ceil((u+1)/(f?16:96))),m=Math.max(1,Math.ceil((d+1)/(f?10:96))),h=[];for(let e=0;e<t.count;e++)(e===t.world||t.kind[e]===1&&t.z[e]>l.bgStart-.02)&&h.push(e);a={epoch:Ne,pass:r,ow:i,oh:o,bx:s,by:c,lx:cn(u,p),ly:cn(d,m),ids:h,camX1:u*s,camY1:d*c,ys:[],at:0,slices:0,tier:K},an!==Ne&&(W.frz[2]=0,W.frzTex=null,W.frzBand.fill(0))}let{ow:o,oh:s,bx:c,by:u,lx:d,ly:f,ids:p,camX1:m,camY1:h}=a,g=d.length*f.length,_=!(e>0)||nn||Be||Re||!i?g:Math.min(g,a.at+(e|0)),v=W.camF[0],y=W.camF[1],b=W.camI[0],x=W.camI[1],S=!0,C=!1;try{for(tn||=(a.ys=r.freezeBegin(p.map(e=>({w:o+ln(m,t.px[e]),h:s+ln(h,t.py[e])}))),a);a.at<_&&S;a.at++){let e=a.at%d.length,n=a.at/d.length|0,i=d[e]*c,o=f[n]*u;if(W.camF[0]=i,W.camF[1]=o,W.camI[0]=i,W.camI[1]=o,F.render(W,null),Y.gAlbedo=F.albedo,Y.gAux=F.aux,Y.env=G,Y.time=0,Y.dt=0,Y.camera.x=i,Y.camera.y=o,Y.cameraF.x=i,Y.cameraF.y=o,Y.quality=a.tier,!(r.render(Y)instanceof WebGLTexture)){S=!1;break}for(let e=0;e<p.length;e++)r.freezeAdd(e,ln(i,t.px[p[e]]),ln(o,t.py[p[e]]));a.at===0&&Y.shaftBeam&&W.frzBeam.set(Y.shaftBeam)}if(a.slices++,S&&a.at>=g){let e=G.shafts||_n,n=[];for(let r=0;r<p.length;r++)n.push(p[r]===t.far?$(e.peak,1):$(e.peakNear,1));let i=e.peakRange||_n;r.freezeEnd(n,$(i[0],Zt[0]),$(i[1],Zt[1])),W.frzBand.fill(0);for(let e=0;e<p.length;e++){let n=p[e]*4;W.frzBand[n]=a.ys[e],W.frzBand[n+1]=o+ln(m,t.px[p[e]]),W.frzBand[n+2]=s+ln(h,t.py[p[e]]),W.frzBand[n+3]=1}C=!0}}catch(e){S=!1,console.warn(`[renderer] light freeze failed — the shafts pass runs per frame.`,e)}if(W.camF[0]=v,W.camF[1]=y,W.camI[0]=b,W.camI[1]=x,Y.quality=K,Jt(),S&&!C)return!0;tn=null,rn=Ne,!S||!r.frozenTexture?(W.frz[2]=0,W.frzTex=null,W.frzBand.fill(0)):(W.frzTex=r.frozenTexture,W.frz[0]=1/r.frozenWidth,W.frz[1]=1/r.frozenHeight,W.frz[2]=1,an=Ne,X.lightFreezes++,X.lightFreezeCams=g)}let dn=-1,fn=null,vn=null,yn=0,bn=0,Sn=0,wn=0,Tn=-1,Dn=0,kn=!1,An=``,jn=/* @__PURE__ */ new Int32Array(48),Mn=0,Nn=/* @__PURE__ */ new Int32Array(256),Pn=/* @__PURE__ */ new Int32Array(256),Fn=/* @__PURE__ */ new Int32Array(256),In=/* @__PURE__ */ new Float32Array(256),Ln=0;function Rn(){zn=Ln;for(let e=0;e<zn;e++){let t=e*4,n=Math.floor(In[t]-Sn),r=Math.floor(In[t+1]-wn);Nn[t]=n,Nn[t+1]=r,Nn[t+2]=Math.ceil(In[t]+In[t+2]-Sn)-n,Nn[t+3]=Math.ceil(In[t+1]+In[t+3]-wn)-r}}let zn=0,Bn=0;function Vn(e,t,n,r,i){if(Dn++,e!==An||Mn<0)return;if(Mn>=12){Mn=-1;return}let a=Mn*4;jn[a]=t|0,jn[a+1]=n|0,jn[a+2]=r|0,jn[a+3]=i|0,Mn++}function Hn(e,t,n,r,i){let a=fn,o=e.albedo,s=e.aux,c=Math.max(0,t),l=Math.max(0,n),u=Math.min(yn,t+r),d=Math.min(bn,n+i);for(let e=l;e<d;e++)for(let t=c,n=(e*yn+c)*4,r=(e*yn+c)*2;t<u;t++,n+=4,r+=2)a[r]=s[n],a[r+1]=o[n+3]}function Un(e){let t=fn;for(let n=0;n<zn;n++){let r=n*4,i=Math.max(0,Nn[r]),a=Math.max(0,Nn[r+1]),o=Math.min(yn,Nn[r]+Nn[r+2]),s=Math.min(bn,Nn[r+1]+Nn[r+3]);for(let n=a;n<s;n++)for(let r=i,a=(n*yn+i)*2;r<o;r++,a+=2)t[a]=e,t[a+1]=255}Pn.set(Nn),Bn=zn}function Wn(){let e=U.sun,t=e.pass;if(!t||e.failed||typeof t.setCasterMap!=`function`)return;let n=Ut(),r=n&&n.albedo&&n.aux?n:null,i=r?r.width|0:0,a=r?r.height|0:0,o=Me-Tn,s=Dn,c=kn;if(Tn=Me,Dn=0,kn=!1,!r||!(i>0&&a>0)||r.albedo.length<i*a*4||r.aux.length<i*a*4){t.setCasterMap(null),vn=null,Mn=0,An=``,Bn=0;return}let l=i*a,u=typeof t.objZByte==`number`?t.objZByte:108,d=vn===r.albedo&&yn===i&&bn===a&&!!fn&&Mn>=0&&o===s&&typeof t.updateCasterMap==`function`&&t.hasCasterMap;try{if(d){let e=fn;for(let e=0;e<Mn;e++)Hn(r,jn[e*4],jn[e*4+1],jn[e*4+2],jn[e*4+3]);let n=c?Bn:0;for(let e=0;e<n;e++)Hn(r,Pn[e*4],Pn[e*4+1],Pn[e*4+2],Pn[e*4+3]);Fn.set(Pn),c&&Rn(),Un(u);for(let n=0;n<Mn;n++)t.updateCasterMap(e,i,jn[n*4],jn[n*4+1],jn[n*4+2],jn[n*4+3]);for(let r=0;r<n;r++)t.updateCasterMap(e,i,Fn[r*4],Fn[r*4+1],Fn[r*4+2],Fn[r*4+3]);if(c)for(let n=0;n<zn;n++)t.updateCasterMap(e,i,Nn[n*4],Nn[n*4+1],Nn[n*4+2],Nn[n*4+3])}else{(!fn||fn.length<l*2)&&(fn=new Uint8Array(l*2)),yn=i,bn=a,Sn=r.x||0,wn=r.y||0,vn=r.albedo,An=r.name||``;let e=r.albedo,n=r.aux,o=fn;for(let t=0,r=0,i=0;t<l;t++,r+=4,i+=2)o[i]=n[r],o[i+1]=e[r+3];Rn(),Un(u),t.setCasterMap(o,i,a,Sn,wn)}}catch(e){console.warn(`[renderer] world-space shadow mask failed — the sun pass marches the screen.`,e);try{t.setCasterMap(null)}catch{}vn=null}Mn=0,Jt()}let Gn=[`gbuffer`,`extract`,`sun`,`gi`,`shafts`,`composite`,`fx`,`bloom`,`lut`,`ui`,`present`],Kn=new Float64Array(Gn.length),qn=!1,Jn=16;function Yn(e){te&&te.begin(Gn[e]),qn&&(ie[2]=performance.now())}function Xn(e){if(qn&&(Kn[e]=performance.now()-ie[2]),te&&te.end(),x){let t=O.getError();t!==O.NO_ERROR&&t!==O.CONTEXT_LOST_WEBGL&&(X.glErrors++,kt.has(e)||(kt.add(e),console.error(`[renderer] GL error 0x${t.toString(16)} after pass "${Gn[e]}"`)))}}function Zn(e,t){let n=e.white?B:V;if(!e.pass||e.failed||ge.has(e.name))return n;let r=n;try{let n=t?e.pass.render(Y,t):e.pass.render(Y);if(!(n instanceof WebGLTexture))throw Error(`render() did not return a WebGLTexture`);r=n}catch(t){e.failed=!0,Mt(),console.warn(`[renderer] ${e.name} pass failed — disabled, using a neutral texture.`,t)}return Jt(),r}let Qn=null;if(y&&typeof ResizeObserver<`u`){Qn=new ResizeObserver(e=>{let t=e[e.length-1],n=t.devicePixelContentBoxSize;if(n&&n[0])de=n[0].inlineSize,fe=n[0].blockSize;else{let e=window.devicePixelRatio||1,n=t.contentBoxSize&&t.contentBoxSize[0];de=Math.round((n?n.inlineSize:t.contentRect.width)*e),fe=Math.round((n?n.blockSize:t.contentRect.height)*e)}});try{Qn.observe(t,{box:`device-pixel-content-box`})}catch{Qn.observe(t)}}function $n(){if(!y)return;let e=de,n=fe;if(!(e>0&&n>0)){let r=typeof window<`u`&&window.devicePixelRatio||1;e=Math.round((t.clientWidth||0)*r),n=Math.round((t.clientHeight||0)*r)}e>0&&n>0&&(t.width!==e||t.height!==n)&&(t.width=e,t.height=n)}let er=e=>{e.preventDefault(),q=!0,X.contextLost=!0,ae=!1},tr=()=>{try{let e=performance.now();qt(),q=!1,X.contextLost=!1;let t=performance.now();typeof ar.onContextRestored==`function`&&ar.onContextRestored(),X.restoreMs[0]=t-e,X.restoreMs[1]=performance.now()-t}catch(e){console.error(`[renderer] could not rebuild GL resources after context restore`,e)}};t.addEventListener(`webglcontextlost`,er),t.addEventListener(`webglcontextrestored`,tr);function nr(e,t){let n=F.classes;switch(e){case`final`:return R.render(Et,Tt,J.gAux,W,n,!0,t,J.gAlbedo);case`prelut`:return R.render(Et,Tt,J.gAux,W,n,!1,t,J.gAlbedo);case`albedo`:case`depth`:case`normal`:case`emissive`:case`occluder`:return R.renderDebug(e,J.gAlbedo,J.gAux,J.gAlbedo,n,1,t);case`scene`:return R.renderDebug(`scene`,J.gAlbedo,J.gAux,I.texture,n,1,t);case`sun`:return R.renderDebug(`sun`,J.gAlbedo,J.gAux,J.sun,n,1,t);case`shadow`:return R.renderDebug(`shadow`,J.gAlbedo,J.gAux,J.sun,n,1,t);case`material`:case`occlusion`:return R.renderDebug(e,J.gAlbedo,J.gAux,J.gMat,n,1,t);case`gi`:return R.renderDebug(`gi`,J.gAlbedo,J.gAux,J.gi,n,2,t);case`shafts`:return R.renderDebug(`shafts`,J.gAlbedo,J.gAux,J.shafts,n,2,t);case`bloom`:return R.renderDebug(`linear`,J.gAlbedo,J.gAux,Tt,n,1,t);case`hdr`:return R.renderDebug(`linear`,J.gAlbedo,J.gAux,Et,n,1,t);case`fog`:case`light`:case`lightstops`:case`haze`:{let r=L.render(J,W,e===`fog`?We.fog:e===`haze`?We.haze:We.light,L.scratch);return e===`light`?R.renderDebug(`lightHatch`,J.gAlbedo,J.gAux,r,n,.5,t):e===`lightstops`?R.renderDebug(`lightStops`,J.gAlbedo,J.gAux,r,n,1,t):R.renderDebug(`linear`,J.gAlbedo,J.gAux,r,n,e===`haze`?2:1,t)}default:return At.has(e)||(At.add(e),console.warn(`[renderer] unknown debugView "${e}" — showing final`)),R.render(Et,Tt,J.gAux,W,n,!0,t,J.gAlbedo)}}let rr=e=>e===`final`||e===`prelut`||!pn.includes(e),ir=null,ar={canvas:t,get gl(){return O},get caps(){return k},width:r,height:i,bufWidth:a,bufHeight:s,depth:l,batch:A,fx:j,ui:M,debugView:`final`,stats:X,ctx:Y,camera:{x:0,y:0},time:0,get quality(){return K},get layout(){return ee.layout},setEnvironment(e){G=e||_n},setLayers(e,t){re=e||[],_e=t,ye.length=0,Se.clear(),Te=0,Oe=!1;for(let e of re)e&&e.aux&&e.albedo&&e.parallax&&e.parallax[0]===1&&e.parallax[1]===1&&(t&&t.keep&&t.keep.indexOf(e.name)<0||ye.push(e));let n=t&&t.keep?t.keep:null,r=re.length!==ve.length;for(let e=0;e<re.length&&!r;e++){let t=re[e],n=ve[e];(!t||t!==n&&t.albedo!==n)&&(r=!0)}ve.length=0;for(let e=0;e<re.length;e++){let t=re[e];ve.push(t?!n||n.indexOf(t.name)>=0?t.albedo:t:null)}q||F.setLayers(re,t),Me++,r&&(Ne++,W.darkEnv=null),r?(Nt(),Bt()):Gt(0,0,0,0),Xe=!1},get layersPending(){return q?0:F.pending},get layerStats(){return F.stats},updateLayerRect(e,t,n,r,i){if(q)return!1;Vn(e,t,n,r,i);let a=Ut();return a&&a.name===e&&Gt(t,n,r,i),Me++,F.updateLayerRect(e,t,n,r,i)},setScreenShake(e,t){pe[0]=+e||0,pe[1]=+t||0},setZoom(e,t,n){ee.setZoom(e,t,n)},get zoom(){return ee.zoom},setDarkMap(e,t,n,r){let i=W.darkMap;if(e|=0,t|=0,!n||!(e>0&&t>0)||n.length<e*t)return ar.clearDarkMap(),!1;let a=e*t,o=0;for(let e=0;e<a;e++)o+=n[e];return i.cols=e,i.rows=t,i.data=n,i.x=r?$(r.x,0):0,i.y=r?$(r.y,0):0,i.tile=r?Math.max(1,$(r.tile,8)):8,i.mean=o/(255*a),i.on=!0,i.version++,Xe=!1,!0},clearDarkMap(){let e=W.darkMap;(e.on||e.data)&&(e.on=!1,e.data=null,e.mean=1,e.version++,Xe=!1)},get darkMap(){return W.darkMap.on?W.darkMap:null},setCasterRects(e,t){let n=e?Math.max(0,Math.min(64,Math.min(t===void 0?1/0:t|0,e.length/4|0))):0,r=n===Ln;for(let t=0;t<n*4&&r;t++)In[t]!==Math.fround(+e[t])&&(r=!1);if(r)return n;for(let t=0;t<n*4;t++)In[t]=+e[t];return Ln=n,kn=!0,Xe=!1,n},onContextRestored:null,begin(e,t){W.camF[0]=+e.x||0,W.camF[1]=+e.y||0,W.camI[0]=Math.floor(W.camF[0]),W.camI[1]=Math.floor(W.camF[1]),ie[1]=ie[0],ie[0]=t===void 0?(performance.now()-ce)/1e3:t,W.time[0]=ie[0],ar.camera.x=W.camF[0],ar.camera.y=W.camF[1],ar.time=ie[0],Y.camera.x=W.camI[0],Y.camera.y=W.camI[1],Y.cameraF.x=W.camF[0],Y.cameraF.y=W.camF[1],Y.time=ie[0],Y.dt=ie[0]-ie[1],A.clear().resetStyle(),j.clear().resetStyle(),M.clear(),xt=0,ae=!0},addLight(e){if(xt>=256)return;let t=vt[xt];t||(t=vt[xt]={x:0,y:0,color:/* @__PURE__ */ new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:``},yt[xt]={x:0,y:0,color:t.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:``}),t.important=!!e.important,t.name=typeof e.name==`string`?e.name:``,t.x=e.x,t.y=e.y,t.intensity=$(e.intensity,1),t.radius=$(e.radius,64*st(r,i)),t.soft=!!e.soft,t.aspect=Math.min(8,Math.max(.125,$(e.aspect,1))),t.gi=Math.min(4,Math.max(0,$(e.gi,1)));let n=e.kind;t.kind=n===`point`||n===1?1:n===`spark`||n===2?2:n===`glow`||n===3?3:0,gn(t.color,e.color,1,1,1),xt++},end(){!ae||q||O.isContextLost()?ae=!1:(ae=!1,Xe=!1,ar._frame(),Rt())},_frame(){qn=se&&(Jn<=1||X.frame%Jn===0),qn&&(ie[3]=performance.now());let e=W.camI[0],t=W.camI[1];$n(),En(G,W,Y,r,i),Jt();let n=0,c=!1;F.pending===0?(Vt()&&(Ht(),c=!0),dn!==Me&&(c=!0),(dn!==Me||kn)&&(dn=Me,Wn())):(W.frz[2]=0,Yt=-1),Kt(Be||Re,c),Yn(0),n+=F.render(W,A),Xn(0);for(let n=0;n<xt;n++){let r=vt[n],i=yt[n];i.x=r.x-e+1,i.y=r.y-t+1,i.intensity=r.intensity,i.radius=r.radius,i.kind=r.kind,i.soft=r.soft,i.aspect=r.aspect,i.gi=r.gi,i.important=r.important,i.name=r.name}for(Ee(),ke(),Ot(),bt.length>xt&&(bt.length=xt);bt.length<xt;)bt.push(yt[bt.length]);Yn(1);let l=!!U.gi.pass&&!U.gi.failed&&!ge.has(`gi`),u=l&&K!==`low`&&(typeof U.gi.pass.wantsGuard!=`function`||U.gi.pass.wantsGuard(K))?me:0,d=0;if(u>0){n+=F.renderWide(W,A,u);let e=F.wideTarget;he&&he.target.width===a+2*u||(he&&he.dispose(),he=He(O,k,{width:a+2*u,height:s+2*u})),n+=he.render(e.tex[0],e.tex[1],W,yt,xt,u),I.copyFrom(he.target,u),d=he.lightsDrawn,Y.sceneWide=he.texture,Y.gAlbedoWide=e.tex[0],Y.guard=u}else{let e=K===`low`&&l&&typeof U.gi.pass.lowPool==`function`&&U.gi.pass.lowPool();n+=I.render(J.gAlbedo,J.gAux,W,yt,e?0:xt),d=e?xt:I.lightsDrawn,Y.sceneWide=null,Y.gAlbedoWide=null,Y.guard=0}Xn(1);let f=0x811c9dc5,p=0x811c9dc5;f=Math.imul(f^e,16777619),f=Math.imul(f^t,16777619),f=Math.imul(f^Me,16777619),f=Math.imul(f^u,16777619),f=Math.imul(f^F.scrollHash(W.camF),16777619),f=Math.imul(f^A.hash(),16777619),Pe[0]=W.gain[0],Pe[1]=W.gain[1],Pe[2]=W.lightGain,Pe[3]=xt;for(let e=0;e<8;e++)f=Math.imul(f^Fe[e],16777619);for(let e=0;e<xt;e++){let t=yt[e];Pe[0]=t.x,Pe[1]=t.y,Pe[2]=t.radius,Pe[3]=+(t.intensity>0);for(let e=0;e<8;e++)f=Math.imul(f^Fe[e],16777619);let n=t.intensity*(t.gi??1)*(t.soft?-1:1);Pe[0]=t.color[0]*n,Pe[1]=t.color[1]*n,Pe[2]=t.color[2]*n;for(let e=0;e<6;e++)p=Math.imul(p^Fe[e],16777619)}f&=0x3fffffff,p&=0x3fffffff,Y.fieldStatic=!Re&&f===Ie,Y.sceneStatic=Y.fieldStatic&&p===Le,Ie=f,Le=p,Y.sceneEmpty=!Re&&d===0&&!A.hasEmissive&&!F.emissiveInView(W.camF,u),Y.giFull=Be,Y.gAlbedo=J.gAlbedo,Y.gAux=J.gAux,Y.scene=I.texture,Y.env=G,Y.time=ie[0],Y.dt=ie[0]-ie[1],Y.frame=X.frame,Y.camera.x=e,Y.camera.y=t,Y.cameraF.x=W.camF[0],Y.cameraF.y=W.camF[1],Y.quality=K,Yn(2),J.sun=Zn(U.sun),Xn(2),Y.sunTex=J.sun,Yn(3),J.gi=Zn(U.gi),Xn(3),Y.giTex=J.gi;let m=U.gi.pass&&!U.gi.failed?U.gi.pass.directionTex:null;J.giDir=m instanceof WebGLTexture?m:null;let h=U.gi.pass&&!U.gi.failed&&J.gi!==V?U.gi.pass.encoding:null;J.giRange=h&&h.type===`sqrt`?h.range|0:0,Yn(4);let g=W.frz[2]>.5&&!!W.frzTex&&!ge.has(`shafts`),_=U.shafts.pass,y=Ue||F.classes.far<0||!_||!_.canFreeze;J.shafts=g?W.frzTex:y?Zn(U.shafts):V,J.frozen=g,Xn(4),Y.shaftsTex=J.shafts,Yn(5),J.matOn=F.hasMat||w()>1,J.matOn&&wt(G),Et=L.render(J,W),n++,Xn(5),Yn(6),J.dark=L.dark,J.matTab=J.matOn?L.materials:null,j.flush(L.target,J,W)>0&&n++,Xn(6),Yn(7),Tt=K===`low`&&!Ge?V:Zn(U.bloom,Et),Xn(7),Yn(8);let x=nr(ar.debugView,R.target);n++,Xn(8),Yn(9),M.flush()>0&&n++,Xn(9),Yn(10),ee.render(x,rr(ar.debugView)?M.target.tex[0]:null,F.classes,O.drawingBufferWidth,O.drawingBufferHeight,ue,v,b,pe),n++,Xn(10);let S=U.gi.pass;X.giSkipped=S&&!U.gi.failed&&!ge.has(`gi`)&&S.debug?S.debug.stats.skipped:`none`,te&&te.poll(),oe=!0,X.frame++,X.drawCalls=n,X.batchInstances=A.lastCount,X.fxInstances=j.lastCount,X.uiInstances=M.lastCount,X.instances=A.lastCount+j.lastCount+M.lastCount,X.lights=xt,X.points=L.pointStats.used,X.pointCandidates=L.pointStats.candidates,X.lightBudget=L.pointStats,X.gpuBytes=o(O),X.scale=ee.layout.scale,qn&&(Dt.gbuffer=Kn[0],Dt.extract=Kn[1],Dt.sun=Kn[2],Dt.gi=Kn[3],Dt.shafts=Kn[4],Dt.composite=Kn[5],Dt.fx=Kn[6],Dt.bloom=Kn[7],Dt.lut=Kn[8],Dt.ui=Kn[9],Dt.present=Kn[10],Dt.total=performance.now()-ie[3])},capture(e){let t=new Uint8Array(r*i*4);if(q||!oe)return{width:r,height:i,data:t};let n=e??ar.debugView;Jt();let a=n===ar.debugView?R.texture:nr(n,R.scratch);return z||=m(O,{width:r,height:i,attachments:[{}]}),ee.compose(a,rr(n)?M.target.tex[0]:null,F.classes,z),O.readPixels(0,0,r,i,O.RGBA,O.UNSIGNED_BYTE,t),O.bindFramebuffer(O.FRAMEBUFFER,null),{width:r,height:i,data:t}},captureDataURL(e,t=1){return ar.captureSettle&&!Xe&&!q&&oe&&!O.isContextLost()&&ar.settle(),On(ar.capture(e),t,ir||=document.createElement(`canvas`))},setQuality(e){_t.set(!1),It(e)},setAutoQuality(e){if(!e){_t.set(!1);return}_t.set(e,performance.now());let t=gt.indexOf(K);k&&k.software&&t>_t.floorIndex?Lt(gt[_t.floorIndex],`software`):t<_t.floorIndex?It(gt[_t.floorIndex]):t>_t.ceilIndex&&It(gt[_t.ceilIndex]),X.autoTier=K},get autoQuality(){return _t.on?_t.info(K):null},noteHidden(){_t.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Ue},set shaftMarch(e){Ue=!!e,Yt=-1},get lowBloom(){return Ge},set lowBloom(e){Ge=!!e},get skyPending(){return ot&&it<at},finishSky(){return q||!F||O.isContextLost()||F.pending>0?!1:(En(G,W,Y,r,i),Kt(!0),!!Y.skyMap)},get skyMapEnabled(){return $e},set skyMapEnabled(e){$e=!!e,et=-1,Ie=-1,Le=-1,Xe=!1},get scrollClasses(){return q||!F?[]:F.scrollClasses()},get lightPending(){return Q=3,sn=Ne,Je||!q&&!!F&&(F.pending>0||rn!==Ne)},finishLight(){if(q||!F||O.isContextLost()||F.pending>0||on!==Ne)return!1;if(En(G,W,Y,r,i),Jt(),Je||Vt()){nn=!0;try{Ht()}finally{nn=!1}Jt()}return!Je},get freezeQuality(){return K},setPassEnabled(e,t){let n=U[e];if(!n)return!1;let r=!!n.pass&&!n.failed&&!ge.has(e);return t?(ge.delete(e),n.pass||n.failed||q||jt(n,!0)):ge.add(e),(!!n.pass&&!n.failed&&!ge.has(e))===r||(Ie=-1,Le=-1,Xe=!1,e===`shafts`&&(Yt=-1,W.frz[2]=0),e===`gi`&&(et=-1),Mt()),!0},passEnabled(e){let t=U[e];return!!t&&!!t.pass&&!t.failed&&!ge.has(e)},passObject(e){let t=U[e];return t&&t.pass&&!t.failed?t.pass:null},bench(e){let t=Math.max(2,(e&&e.frames||40)&-2),n=Math.max(1,e&&e.rounds||3),r=[`gi`,`sun`,`shafts`,`bloom`],i={frames:t,rounds:n,quality:K,guard:me,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(q||O.isContextLost())return i;let a=r.map(e=>ge.has(e)),o=()=>{r.forEach((e,t)=>{a[t]?ge.add(e):ge.delete(e)})},s=new Float64Array(r.length+2).fill(1/0);Re=!0;try{for(let e=0;e<n;e++){o(),s[0]=Math.min(s[0],Ft(t));for(let e=0;e<r.length;e++)o(),ge.add(r[e]),s[1+e]=Math.min(s[1+e],Ft(t));for(let e of r)ge.add(e);s[r.length+1]=Math.min(s[r.length+1],Ft(t))}}finally{o(),Re=!1,Ie=-1,Le=-1}let c=e=>Math.round(e*1e3)/1e3;return i.total=c(s[0]),i.base=c(s[r.length+1]),i.gi=c(s[0]-s[1]),i.sun=c(s[0]-s[2]),i.shafts=c(s[0]-s[3]),i.bloom=c(s[0]-s[4]),i},async calibrate(e){let t=e&&e.budgetMs||8,n=Math.max(2,(e&&e.frames||24)&-2),r=e&&e.gapMs!=null?Math.max(0,+e.gapMs||0):60,i=e&&e.tiers||[`high`,`med`,`low`],a=K,o={budgetMs:t,pick:a};if(q||O.isContextLost()||!i.length)return a;let s=i[i.length-1],c=!!(k&&k.software)&&!(e&&e.measure===!0);c&&(o.software=!0),Re=!0;try{for(let e of c?[]:i){It(e),ar._frame(),Pt();let i=performance.now();ar._frame(),Pt();let a=performance.now()-i;if(a<t*6&&(a=Ft(4)),a<t*4){a=1/0;for(let e=0;e<3&&(a=Math.min(a,Ft(n)),!(a<t*.6||q||O.isContextLost()));e++)Re=!1,await new Promise(e=>setTimeout(e,r)),Re=!0}if(o[e]=Math.round(a*100)/100,a<t){s=e;break}if(q||O.isContextLost())break}}finally{Re=!1,Ie=-1,Le=-1}o.pick=s,X.calibration=o;let l=!(e&&e.apply===!1);return It(l?s:a),l&&e&&e.auto?ar.setAutoQuality({floor:i[i.length-1],ceil:i[0]}):l&&_t.set(!1),s},settle(e=8,t=!0){if(q||O.isContextLost())return 0;t&&Nt(),Be=!0;try{for(let t=0;t<e;t++)ar._frame()}finally{Be=!1}return Xe=e>=8&&t,e},setGuardBand(e){me=Math.max(0,Math.min(128,e|0)),me===0&&!q&&(F.freeWide(),he&&=(he.dispose(),null)),Ie=-1,Le=-1},get guardBand(){return me},setProfile(e,t){se=!!e,t!==void 0&&(Jn=Math.max(1,t|0))},setScale(e){ue=e>0?e:0},preloadPalette(e,t){let n=()=>{if(q)return;let t=R.resolve(e);t&&(X.lutBuildMs=t.buildMs)};if(t&&t.async)return xe(e,t).then(n);n()},clientToView(e,n){let r=t.getBoundingClientRect(),i=ee.layout,a=r.width>0?t.width/r.width:1,o=r.height>0?t.height/r.height:1;return{x:((e-r.left)*a-i.x)/i.scale,y:((n-r.top)*o-i.y)/i.scale}},get contextLost(){return q},dispose(){if(t.removeEventListener(`webglcontextlost`,er),t.removeEventListener(`webglcontextrestored`,tr),Qn&&Qn.disconnect(),!q){for(let e of[`sun`,`gi`,`shafts`,`bloom`]){let t=U[e];if(t.pass&&typeof t.pass.dispose==`function`)try{t.pass.dispose()}catch{}}A.dispose(),j.dispose(),M.dispose(),F.dispose(),I.dispose(),L.dispose(),R.dispose(),ee.dispose(),he&&he.dispose(),Ze&&=(Ze.dispose(),null),te&&typeof te.dispose==`function`&&te.dispose(),z&&z.dispose(),O.deleteTexture(B),O.deleteTexture(V)}}};return qt(),ar}function On(e,t=1,n){let r=n||document.createElement(`canvas`),i=Math.max(1,Math.round(t));if(r.width=e.width,r.height=e.height,r.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(e.data.buffer,e.data.byteOffset,e.data.length),e.width,e.height),0,0),i===1)return r.toDataURL(`image/png`);let a=document.createElement(`canvas`);a.width=e.width*i,a.height=e.height*i;let o=a.getContext(`2d`);return o.imageSmoothingEnabled=!1,o.drawImage(r,0,0,a.width,a.height),a.toDataURL(`image/png`)}const kn=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},An=(e,t=1)=>[kn(e>>16&255)*t,kn(e>>8&255)*t,kn(e&255)*t];export{Oe as buildPalette,Dn as createRenderer,An as hexToLinear,Ee as rampFrom,me as registerPalette};