export interface Entity {
  id: number;
  tag: string;
  x: number; y: number;
  w: number; h: number;
  vx: number; vy: number;
  color: string;
  alive: boolean;
}
export type System = (world: World, dt: number) => void;

export class World {
  entities: Entity[] = [];
  private systems: System[] = [];
  private nextId = 1;

  spawn(data: Partial<Entity>): Entity {
    const e: Entity = {
      tag: '', x: 0, y: 0, w: 10, h: 10, vx: 0, vy: 0, color: '#fff',
      ...data, id: this.nextId++, alive: true,
    };
    this.entities.push(e);
    return e;
  }
  use(system: System): void { this.systems.push(system); }
  step(dt: number): void {
    for (const s of this.systems) s(this, dt);
    this.entities = this.entities.filter(e => e.alive);
  }
}
