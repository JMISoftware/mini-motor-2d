import type { Entity, System } from './world.js';

export const movement: System = (world, dt) => {
  for (const e of world.entities) {
    e.x += e.vx * dt;
    e.y += e.vy * dt;
  }
};

export function overlaps(a: Entity, b: Entity): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
