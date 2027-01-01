import type { World } from './world.js';

export function draw(ctx: CanvasRenderingContext2D, world: World): void {
  ctx.fillStyle = '#0b1026';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (const e of world.entities) {
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x, e.y, e.w, e.h);
  }
}
