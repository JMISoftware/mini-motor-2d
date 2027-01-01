/** Paso fijo: la simulación es igual en pantallas de 60 o 120 Hz. */
export function createStepper(update: (dt: number) => void, dt = 1 / 60) {
  let acc = 0;
  return (elapsed: number): void => {
    acc += Math.min(elapsed, 0.25);
    while (acc >= dt) { update(dt); acc -= dt; }
  };
}

export function startLoop(update: (dt: number) => void, render: () => void): void {
  const advance = createStepper(update);
  let last = performance.now();
  const frame = (now: number) => {
    advance((now - last) / 1000);
    last = now;
    render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
