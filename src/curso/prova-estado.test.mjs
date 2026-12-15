import assert from 'node:assert/strict';
import test from 'node:test';
import { agir, controles, iniciar } from './prova-estado.mjs';

const aplicar = (estado, ...acoes) => acoes.reduce(agir, estado);
const prova = () => aplicar(iniciar(), 'pauta-professora');

test('a gravação exige mesmo vão, quadro completo e evidência sob carga igual', () => {
  let s = aplicar(prova(), 'filmar-ponte');
  assert.match(s.notice, /vãos diferem/);
  s = aplicar(s, 'vao-15', 'filmar-ponte');
  assert.match(s.notice, /fora do quadro/);
  s = aplicar(s, 'plano-aberto', 'a-mais', 'filmar-ponte');
  assert.match(s.notice, /cargas diferem/);
  s = aplicar(s, 'zerar', 'par-mais', 'par-mais', 'filmar-ponte');
  assert.equal(s.filmed, false);
  assert.match(s.notice, /seguem em pé/);
  s = aplicar(s, 'par-mais', 'filmar-ponte');
  assert.equal(s.filmed, true);
  assert.equal(s.a, 3);
  assert.equal(s.b, 3);
  assert.deepEqual(agir(s, 'b-mais'), s);
});

test('pauta, orçamento, transferência e conclusão se encadeiam', () => {
  const errado = agir(iniciar(), 'pauta-engenharia');
  assert.equal(errado.stage, 'pauta');
  const s = aplicar(errado, 'pauta-professora', 'vao-15', 'plano-aberto',
    'par-mais', 'par-mais', 'par-mais', 'filmar-ponte', 'ir-horas');
  assert.equal(s.stage, 'horas');
  assert.equal(aplicar(s, 'hora-vinheta', 'ir-app').stage, 'horas');
  const app = aplicar(s, 'hora-simples', 'ir-app');
  assert.equal(app.stage, 'app');
  assert.equal(aplicar(app, 'app-b-horario', 'filmar-app', 'concluir').stage, 'app');
  const gravado = aplicar(app, 'app-a-menu', 'app-a-horario', 'app-b-horario', 'filmar-app');
  assert.equal(gravado.appA, 2);
  assert.equal(gravado.appB, 1);
  assert.equal(gravado.appRecorded, true);
  assert.equal(agir(gravado, 'concluir').stage, 'app');
  assert.equal(agir(gravado, 'app-sempre').appDecidido, false);
  assert.equal(agir(gravado, 'app-diferentes').appDecidido, false);
  const interpretado = agir(gravado, 'app-evidencia');
  assert.equal(interpretado.appDecidido, true);
  assert.match(interpretado.notice, /mesmo horário com um toque a menos/);
  const fim = agir(interpretado, 'concluir');
  assert.equal(fim.stage, 'fim');
  assert.deepEqual(controles(fim), []);
});
