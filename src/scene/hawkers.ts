import * as THREE from 'three';
import { contact, type Probe } from '../shared/cars';
import { hash } from '../shared/geo';
import type { Eye } from './many';
import { Many } from './many';
import { bar, box, dye, join, rod } from './models';
import { band, type Streets, yawTo } from './streets';

// Street trade in Nigeria: a table of fruit, a rack of drinks or a phone-card kiosk under a big umbrella, wherever shops are close by.

export interface Stall { x: number; y: number; z: number; /** Towards the street. */ yaw: number; kind: number; hue: number }
/** Umbrellas come in the plain colours that one sees over every market. */
const HUES = [0x1f8a4c, 0xc8262c, 0xf0b61c, 0x2456a8, 0x1f8a4c, 0xd9d5c8, 0x7a2c86, 0xd8631f].map((c) => new THREE.Color(c));
const ball = (r: number, x: number, y: number, z: number, c: number) => dye(new THREE.IcosahedronGeometry(r, 0).translate(x, y, z), c);
/** How wide each kind of table is, and how far its middle lies to the side of the umbrella. */
export const REACH: [wide: number, side: number][] = [[2.4, 0.32], [2.5, -0.14], [1.25, 0]];
/** Metres between two places where a stall may stand. */
const STEP = 7;
/** So far from the middle of a table, towards the street, people pass it. */
const CLEAR = 0.8;

/** Eight panels of cloth with a short valance. White takes the colour of the one umbrella; every other panel is paler. */
function umbrella(r: number, low: number, high: number): THREE.BufferGeometry[] {
  const out: THREE.BufferGeometry[] = [dye(rod(0.025, 0.025, high, 0, 0, 0, 6), 0x9a9d9e), dye(rod(0.26, 0.22, 0.14, 0, 0, 0, 10), 0x8b8880)], at = (i: number, k: number): [number, number, number] => { const a = i * Math.PI / 4; return [Math.cos(a) * r * k, high - (high - low) * k * k, Math.sin(a) * r * k]; };
  for (let i = 0; i < 8; i++) {
    const pos: number[] = [], a = at(i, 1), b = at(i + 1, 1), c = at(i, 0.5), d = at(i + 1, 0.5), top = at(0, 0);
    for (const t of [[top, d, c], [c, d, b], [c, b, a], [a, b, [b[0], b[1] - 0.2, b[2]]], [a, [b[0], b[1] - 0.2, b[2]], [a[0], a[1] - 0.2, a[2]]]] as [number, number, number][][]) { pos.push(...t[0], ...t[1], ...t[2]); pos.push(...t[0], ...t[2], ...t[1]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); out.push(dye(g, i % 2 ? 0xffffff : 0xd6d6d6));
  }
  return out;
}
const table = (w: number, d: number, h: number, c: number) => [dye(box(w, 0.05, d, 0, h, 0), c), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => dye(box(0.05, h, 0.05, x * (w / 2 - 0.05), h / 2, z * (d / 2 - 0.05)), 0x6b4a2c))];

/** What stands under the umbrellas. The front, where customers stand, is towards -z. */
export function stalls(): THREE.BufferGeometry[] {
  // Fruit and vegetables in heaps on trays, a basin of peppers and crates below.
  const fruit = [...table(1.7, 0.8, 0.72, 0x8a6239)];
  [[-0.6, 0xe08a1e, 0.075], [-0.2, 0xc22a1c, 0.06], [0.2, 0xd9c22a, 0.07], [0.6, 0x4f8a2a, 0.085]].forEach(([x, c, r]) => {
    fruit.push(dye(rod(0.17, 0.19, 0.04, x, 0.745, 0, 10), 0xcfcac0));
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; fruit.push(ball(r, x + Math.cos(a) * r * 1.35, 0.79 + r * 0.7, Math.sin(a) * r * 1.35, c)); }
    fruit.push(ball(r, x, 0.79 + r * 1.9, 0, c));
  });
  for (const [x, c] of [[-0.5, 0x2a6aa8], [0.45, 0xb33226]]) fruit.push(dye(box(0.5, 0.28, 0.36, x, 0.16, -0.12), c));
  fruit.push(dye(rod(0.3, 0.38, 0.17, 1.12, 0, -0.1, 12), 0x3f8fc4), dye(rod(0.32, 0.32, 0.03, 1.12, 0.14, -0.1, 12), 0xa8321f), dye(rod(0.16, 0.16, 0.4, -0.35, 0, 0.75, 10), 0xe6e3d8));
  // Cold drinks: a cooler, bottles in rows, sachets of water.
  const drinks = [...table(1.1, 0.6, 0.78, 0xd8d4c8), dye(box(0.85, 0.5, 0.52, -0.95, 0.27, 0.05), 0x2f6fb8), dye(box(0.88, 0.07, 0.55, -0.95, 0.55, 0.05), 0xf0efe9), dye(rod(0.16, 0.16, 0.4, 0.3, 0, 0.72, 10), 0xb33226)];
  for (let i = 0; i < 14; i++) { const x = -0.45 + (i % 7) * 0.15, z = i > 6 ? 0.12 : -0.08, c = [0xc8431d, 0x2c6b2e, 0x2a1712, 0xe0a51f][i % 4]; drinks.push(dye(rod(0.034, 0.034, 0.16, x, 0.805, z, 6), c), dye(rod(0.03, 0.012, 0.08, x, 0.965, z, 6), c)); }
  for (let i = 0; i < 5; i++) drinks.push(dye(box(0.3, 0.11, 0.24, 0.95, 0.06 + i * 0.11, i % 2 ? 0.03 : -0.02), i % 2 ? 0xbfd4e4 : 0xd9e4ea));
  // Phone credit and small change: a narrow painted kiosk with a counter flap.
  const kiosk = [dye(box(1.05, 1, 0.7, 0, 0.5, 0), 0xe0a90f), dye(box(1.2, 0.05, 0.88, 0, 1.02, -0.05), 0x35383a), dye(box(0.9, 0.55, 0.02, 0, 0.55, -0.36), 0x1f7a44), dye(box(0.7, 0.05, 0.03, 0, 0.66, -0.375), 0xf3f0e4), dye(box(0.5, 0.04, 0.03, 0, 0.52, -0.375), 0xf3f0e4), dye(rod(0.16, 0.16, 0.42, 0, 0, 0.78, 10), 0x2456a8)];
  for (let i = 0; i < 4; i++) kiosk.push(dye(box(0.17, 0.12, 0.012, -0.36 + i * 0.24, 1.11, -0.3), [0xe3d21f, 0xc22a1c, 0x2f9a4c, 0xf0efe9][i]), dye(bar([-0.36 + i * 0.24, 1.05, -0.28], [-0.36 + i * 0.24, 1.1, -0.29], 0.008, 0.008, 4), 0x444444));
  return [fruit, drinks, kiosk].map((g) => join(g));
}
export const shade = () => join(umbrella(1.4, 2.08, 2.56));

export class Hawkers {
  readonly group = new THREE.Group(); here: Stall[] = [];
  private many: Many[]; private shades: Many; private look = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
  constructor(private streets: Streets, private eye: Eye, private most = 60) {
    this.many = stalls().map((g) => new Many(g, this.look, 60, true));
    this.shades = new Many(shade(), this.look, 60, true, true);
    for (const m of [...this.many, this.shades]) { m.done(); this.group.add(m.mesh); }
  }
  /** Chooses the places once a second. The same corner always has the same stalls. */
  around(x: number, z: number) {
    const { world } = this.streets, g = world.grid, out: (Stall & { far: number })[] = [];
    for (const p of this.streets.walks) {
      const r = p.road, [near, far] = band(r); if (!r.rank || r.rank > 4 || far - near < 1.7 || p.len < 24) continue;
      for (const side of [-1, 1]) for (let s = 9; s < p.len - 9; s += STEP) {
        const kerb = this.streets.at(p, s, side * (near + 0.3)), a = Math.round(kerb.x * g.scale + g.x), b = Math.round(kerb.z * g.scale + g.z), away = Math.hypot(kerb.x - x, kerb.z - z);
        if (away > 130 || hash(a, b) > 0.1 + 0.6 * Math.min(1, this.streets.bustle(kerb.x, kerb.z) / 25)) continue;
        // The map lets houses stand on the pavement. So it goes against the first wall, and only where people still pass between it and the kerb.
        const wall = this.streets.at(p, s, side * far), free = world.reach(kerb.x, kerb.z, wall.x, wall.z, 0.5) * (far - near - 0.3), off = near + 0.3 + free - 0.5;
        if (off - near < 1.1) continue;
        const q = this.streets.at(p, s, side * off);
        if (!this.streets.paved(r, q.x, q.z) || world.indoors(q.x, q.z) || world.push({ x: q.x, z: q.z }, 0.5) > 0.05) continue;
        if (out.some((o) => Math.hypot(o.x - q.x, o.z - q.z) < 6)) continue;
        out.push({ x: q.x, y: this.streets.ground(q.x, q.z), z: q.z, yaw: yawTo(q.dz * side, -q.dx * side), kind: Math.floor(hash(a, b + 7) * 3), hue: Math.floor(hash(a + 3, b) * HUES.length), far: away });
      }
    }
    this.here = out.sort((a, b) => a.far - b.far).slice(0, this.most);
  }
  update() {
    for (const s of this.here) if (this.eye.in(s.x, s.y + 1.2, s.z, 2.4)) { this.many[s.kind].add(s.x, s.y, s.z, s.yaw); this.shades.tint(this.shades.add(s.x, s.y, s.z, s.yaw), HUES[s.hue]); }
    for (const m of [...this.many, this.shades]) { m.done(3); m.n = 0; }
  }
  /** How far somebody on foot has to move over towards the street, to pass a table that is close ahead. Null: nothing is in the way. */
  past(x: number, z: number): { x: number; z: number } | null {
    for (const s of this.here) {
      const dx = x - s.x, dz = z - s.z; if (dx * dx + dz * dz > 14) continue;
      const nx = Math.sin(s.yaw), nz = -Math.cos(s.yaw), out = dx * nx + dz * nz;
      if (out < CLEAR && out > -1) return { x: nx * (CLEAR + 0.05 - out), z: nz * (CLEAR + 0.05 - out) };
    }
    return null;
  }
  push(p: Probe, r: number, y: number): number {
    let hit = 0;
    for (const s of this.here) {
      if (Math.abs(s.y - y) > 2 || Math.abs(s.x - p.x) > 4 || Math.abs(s.z - p.z) > 4) continue;
      const [wide, side] = REACH[s.kind], h = contact(p, r, s.x + Math.cos(s.yaw) * side, s.z + Math.sin(s.yaw) * side, s.yaw, 0.5, wide);
      if (h) { p.x += h.x * h.depth; p.z += h.z * h.depth; hit = Math.max(hit, h.depth); }
    }
    return hit;
  }
  close() { this.group.removeFromParent(); for (const m of [...this.many, this.shades]) { m.mesh.geometry.dispose(); m.mesh.dispose(); } this.look.dispose(); }
}
