import { startLoop } from '../engine/loop.js';
import { Input } from '../engine/input.js';
import { draw } from '../engine/renderer.js';
import { createGame } from './rules.js';

const canvas = document.querySelector('canvas')!;
const ctx = canvas.getContext('2d')!;
const input = new Input(canvas);
let game = createGame();

startLoop(
  dt => {
    const tap = input.consumeTap();
    if (game.state.over) { if (tap) game = createGame(); return; }
    game.steer(input.targetX);
    game.world.step(dt);
  },
  () => {
    draw(ctx, game.world);
    ctx.fillStyle = '#fff';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Puntos: ${game.state.score}  Tiempo: ${Math.floor(game.state.time)} s`, 12, 30);
    if (game.state.over) {
      ctx.textAlign = 'center';
      ctx.fillText('Fin del juego: tocá para reiniciar', canvas.width / 2, canvas.height / 2);
    }
  },
);
