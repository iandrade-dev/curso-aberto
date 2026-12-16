import test from 'node:test';
import assert from 'node:assert/strict';

function aceita(pedido, vagas) {
  return Number.isInteger(pedido) && pedido > 0 && pedido <= vagas;
}

test('ocupação exata', () => assert.equal(aceita(4, 4), true));
test('pedido acima da capacidade', () => assert.equal(aceita(5, 4), false));
test('pedido vazio', () => assert.equal(aceita(0, 4), false));
test('pedido fracionado', () => assert.equal(aceita(1.5, 4), false));
