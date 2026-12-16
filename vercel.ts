/// <reference types="node" />
// Somente a instalação que definiu o destino usa a API de contas.
const api = process.env.COURSE_API_ORIGIN;
if (process.env.PUBLIC_CURSO_CONTAS === '1' && !api) {
  throw new Error('Defina COURSE_API_ORIGIN para publicar com contas.');
}
if (api && (!api.startsWith('https://') || new URL(api).origin !== api)) {
  throw new Error('Use a origem HTTPS exata da API.');
}
const source = '/api/curso/v1/:path*';
export default {
  rewrites: api ? [{ source, destination: api + source }] : [],
};
