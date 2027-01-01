import test from 'node:test';
import assert from 'node:assert/strict';
import { createStepper } from '../public/js/engine/loop.js';
import { createGame } from '../public/js/game/rules.js';

test('el paso fijo acumula el tiempo', () => {
  let pasos = 0;
  const avanzar = createStepper(() => pasos++, 0.1);
  avanzar(0.15);
  avanzar(0.06);
  assert.equal(pasos, 2);
});

test('una estrella suma puntos y desaparece', () => {
  const { world, state, player } = createGame(() => 0.9);
  const estrella = world.spawn({ tag: 'star', x: player.x, y: player.y });
  world.step(0.001);
  assert.equal(state.score, 10);
  assert.ok(!world.entities.includes(estrella));
});

test('un meteorito termina la partida', () => {
  const { world, state, player } = createGame(() => 0.9);
  world.spawn({ tag: 'meteor', x: player.x, y: player.y });
  world.step(0.001);
  assert.equal(state.over, true);
});
