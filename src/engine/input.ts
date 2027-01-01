export class Input {
  targetX: number | null = null;
  tapped = false;

  constructor(canvas: HTMLCanvasElement) {
    const move = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      this.targetX = (ev.clientX - r.left) * (canvas.width / r.width);
    };
    canvas.addEventListener('pointerdown', ev => { this.tapped = true; move(ev); });
    canvas.addEventListener('pointermove', ev => { if (ev.buttons) move(ev); });
    for (const type of ['pointerup', 'pointercancel']) {
      canvas.addEventListener(type, () => { this.targetX = null; });
    }
  }
  consumeTap(): boolean {
    const t = this.tapped;
    this.tapped = false;
    return t;
  }
}
