import test from 'node:test';
import assert from 'node:assert/strict';
import {estado,feriado} from '../src/horario.mjs';
const em=t=>estado(new Date(t)).texto;
test('mostra a loja aberta ou fechada pela hora de Lisboa',()=>{
  assert.equal(em('2026-12-22T11:00Z'),'Aberta agora, até às 12:30');
  assert.equal(em('2026-12-22T12:30Z'),'Fechada agora. Abre hoje às 14:00');
  assert.equal(em('2026-07-06T09:00Z'),'Aberta agora, até às 12:30');
  assert.equal(em('2026-12-26T15:00Z'),'Fechada agora. Abre segunda-feira às 10:00');
});
test('respeita os feriados, incluindo os móveis e o São João',()=>{
  assert.equal(em('2026-12-25T11:00Z'),'Fechada agora. Abre amanhã às 10:00');
  assert.ok(feriado(2026,4,3)&&feriado(2026,6,4)&&feriado(2026,6,24)&&!feriado(2026,6,25));
});
