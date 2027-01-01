import { World, Entity } from '../engine/world.js';
import { movement, overlaps } from '../engine/physics.js';

export const WIDTH = 360, HEIGHT = 640;

export function createGame(random: () => number = Math.random) {
  const world = new World();
  const state = { score: 0, over: false, time: 0, timer: 0 };
  const player = world.spawn({ tag: 'player', x: 162, y: 570, w: 36, h: 36, color: '#4fd1ff' });

  world.use(movement);
  world.use((w, dt) => {
    state.time += dt;
    state.timer -= dt;
    if (state.timer > 0) return;
    state.timer = Math.max(0.25, 0.8 - state.time * 0.01);
    const star = random() < 0.25;
    const size = star ? 16 : 28;
    w.spawn({
      tag: star ? 'star' : 'meteor', x: random() * (WIDTH - size), y: -size,
      w: size, h: size, vy: 160 + state.time * 4, color: star ? '#ffd84d' : '#ff6b5e',
    });
  });
  world.use(w => {
    for (const e of w.entities) {
      if (e === player) continue;
      if (e.y > HEIGHT) e.alive = false;
      else if (overlaps(player, e)) {
        if (e.tag === 'star') { state.score += 10; e.alive = false; }
        else state.over = true;
      }
    }
  });

  function steer(target: number | null): void {
    player.vx = 0;
    if (target === null) return;
    const diff = target - (player.x + player.w / 2);
    player.vx = Math.max(-420, Math.min(420, diff * 12));
  }
  return { world, state, player: player as Entity, steer };
}
