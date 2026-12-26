import * as THREE from 'three';
import { hash, toLocal } from '../shared/geo';
import type { World } from '../world';
import type { Extra } from './extras';
import { Many } from './many';
import { bar, box, dye, join } from './models';

/** The quarter of Lagos that is built over the lagoon: its middle, and how far it reaches. */
export const MAKOKO = { lat: 6.4957, lon: 3.3905, reach: 750 };
/** How high the walkways lie above the water, and how far they stand out from the walls. */
const DECK = 0.55, WIDE = 0.75, /** Beyond this nobody can make out a walkway. */ SEEN = 700;
const WOOD = [0x6d5a45, 0x7d6a52, 0x5a4a3a, 0x8a7860].map((c) => new THREE.Color(c));
const PAINT = [0x2f6f8f, 0x8a3324, 0x3c6b46, 0xc79a32, 0x6a5844].map((c) => new THREE.Color(c));

export interface Edge { x: number; z: number; yaw: number; long: number }
/** The walls of the houses whose middle lies in the water. Walls come as closed rings: x0, z0, x1, z1, again and again. */
export function afloat(walls: ArrayLike<number>, end: number, wet: (x: number, z: number) => boolean): Edge[] {
  const out: Edge[] = [];
  for (let first = 0, i = 0; i + 3 < end; i += 4) {
    if (Math.hypot(walls[i + 2] - walls[first], walls[i + 3] - walls[first + 1]) > 0.02) {
      // What does not go on where the last wall ended is no ring.
      if (i + 7 < end && Math.hypot(walls[i + 4] - walls[i + 2], walls[i + 5] - walls[i + 3]) > 0.02) first = i + 4;
      continue;
    }
    let x = 0, z = 0, area = 0; const n = (i - first) / 4 + 1;
    for (let k = first; k <= i; k += 4) { x += walls[k] / n; z += walls[k + 1] / n; area += walls[k] * walls[k + 3] - walls[k + 2] * walls[k + 1]; }
    if (n > 2 && wet(x, z)) for (let k = first; k <= i; k += 4) {
      const dx = walls[k + 2] - walls[k], dz = walls[k + 3] - walls[k + 1], long = Math.hypot(dx, dz), side = Math.sign(area) || 1;
      if (long < 0.8) continue;
      out.push({ x: (walls[k] + walls[k + 2]) / 2 + (dz / long) * side * WIDE / 2, z: (walls[k + 1] + walls[k + 3]) / 2 - (dx / long) * side * WIDE / 2, yaw: Math.atan2(dz, dx), long });
    }
    first = i + 4;
  }
  return out;
}

/** A dugout. The bow is towards -z. White takes the paint of the one boat. */
export function canoe(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], half = [[-2.9, 0.06, 0.42], [-2, 0.3, 0.3], [-0.8, 0.44, 0.24], [0.9, 0.44, 0.24], [2.1, 0.32, 0.28], [2.8, 0.12, 0.36]];
  for (let i = 0; i + 1 < half.length; i++) for (const s of [-1, 1]) {
    const [z, w, h] = half[i], [z1, w1, h1] = half[i + 1], g = new THREE.BufferGeometry(), p = [[s * w, h, z], [s * w1, h1, z1], [s * w1 * 0.5, -0.12, z1], [s * w * 0.5, -0.12, z], [0, -0.12, z], [0, -0.12, z1]], pos: number[] = [];
    for (const [a, b, c] of [[0, 1, 2], [0, 2, 3], [3, 2, 5], [3, 5, 4]]) pos.push(...p[a], ...p[b], ...p[c], ...p[a], ...p[c], ...p[b]);
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); parts.push(dye(g, i % 2 ? 0xffffff : 0xe4e4e4));
  }
  parts.push(dye(box(0.8, 0.04, 0.22, 0, 0.18, -1), 0x7d6a52), dye(box(0.8, 0.04, 0.22, 0, 0.18, 1.1), 0x7d6a52));
  return join(parts);
}
/** Whoever stands at the stern of it and pushes it along with a pole. */
export function paddler(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // From the feet up: legs, wrapper, shirt, arms, head and hat.
  const skin = 0x4a2f20, shirt = 0xd9a32e;
  for (const s of [-1, 1]) parts.push(dye(bar([s * 0.13, -0.05, 1.75], [s * 0.1, 0.8, 1.72], 0.075, 0.09, 6), 0x26384f), dye(bar([s * 0.2, 1.32, 1.7], [s * 0.2 + 0.16, 1.05, 1.36], 0.05, 0.04, 5), skin));
  parts.push(dye(bar([0, 0.78, 1.72], [0, 1.4, 1.68], 0.17, 0.2, 8), shirt), dye(bar([0, 1.38, 1.68], [0, 1.52, 1.67], 0.06, 0.06, 6), skin), dye(new THREE.IcosahedronGeometry(0.115, 1).translate(0, 1.62, 1.66), skin), dye(bar([0, 1.67, 1.66], [0, 1.8, 1.66], 0.3, 0.03, 10), 0xc9b27a), dye(bar([0.42, -0.5, 1.9], [0.24, 2.6, 0.95], 0.022, 0.022, 5), 0x9a845c));
  return join(parts);
}

interface Boat { x: number; z: number; yaw: number; hue: number; pace: number }
export class Makoko implements Extra {
  readonly group = new THREE.Group();
  private look = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  private planks = new Many(dye(new THREE.BoxGeometry(1, 0.07, 1), 0xffffff), this.look, 9000, true, true);
  private posts = new Many(dye(new THREE.CylinderGeometry(0.06, 0.07, 1.5, 5).translate(0, -0.72, 0), 0x6b5b48), this.look, 9000, true);
  private boats = new Many(canoe(), this.look, 36, true, true);
  private crew = new Many(paddler(), this.look, 36, true);
  private version = -1; private laid = [Infinity, Infinity]; private at: [number, number]; private fleet: Boat[] = []; private time = 0;
  constructor(private w: World) {
    this.at = toLocal(w.origin, MAKOKO.lat, MAKOKO.lon);
    for (const m of [this.planks, this.posts, this.boats, this.crew]) { m.done(); this.group.add(m.mesh); }
  }
  private open(x: number, z: number, r = 2) { return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(([a, b]) => this.w.wet(x + a, z + b)); }
  /** Walkways round the houses that stand in the water, the nearest first. Only when the squares of the map have changed or one has moved on. */
  private lay(me: { x: number; z: number }) {
    const [cx, cz] = this.at, m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3();
    const all: (Edge & { far: number })[] = []; this.planks.n = this.posts.n = 0; this.laid = [me.x, me.z];
    for (const { data: d } of this.w.tiles.values()) {
      if (d.lod !== 0 || Math.hypot(d.x + d.size / 2 - cx, d.z + d.size / 2 - cz) > MAKOKO.reach + d.size) continue;
      for (const e of afloat(d.solid, d.firm, (x, z) => this.w.wet(x, z))) {
        const far = Math.hypot(e.x - me.x, e.z - me.z);
        if (far < SEEN && Math.hypot(e.x - cx, e.z - cz) < MAKOKO.reach) all.push({ ...e, far });
      }
    }
    for (const e of all.sort((a, b) => a.far - b.far).slice(0, 9000)) {
      const y = this.w.bed(e.x, e.z) + DECK, i = this.planks.add(e.x, y, e.z, 0), k = hash(Math.round(e.x * 3), Math.round(e.z * 3));
      this.planks.mesh.setMatrixAt(i, m.compose(p.set(e.x, y, e.z), q.setFromAxisAngle(up, -e.yaw), s.set(e.long + WIDE, 1, WIDE))); this.planks.tint(i, WOOD[Math.floor(k * WOOD.length)]);
      const c = Math.cos(e.yaw), t = Math.sin(e.yaw), n = Math.max(1, Math.round(e.long / 2.6));
      for (let j = 0; j <= n && this.posts.n < 9000; j++) { const u = (j / n - 0.5) * e.long; this.posts.add(e.x + c * u, y, e.z + t * u, 0); }
    }
    this.planks.done(8); this.posts.done(3);
  }
  private launch() {
    const [cx, cz] = this.at;
    for (let i = 0; this.fleet.length < 36 && i < 400; i++) {
      const a = hash(i, 11) * 6.283, r = Math.sqrt(hash(i, 23)) * MAKOKO.reach * 0.8, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (this.open(x, z, 3.5) && !this.w.push({ x, z }, 1.2) && this.fleet.every((b) => Math.hypot(b.x - x, b.z - z) > 9)) this.fleet.push({ x, z, yaw: hash(i, 5) * 6.283, hue: Math.floor(hash(i, 7) * PAINT.length), pace: 0.5 + hash(i, 9) * 0.6 });
    }
  }
  update(dt: number, me: { x: number; z: number }) {
    if (this.version !== this.w.version || Math.hypot(me.x - this.laid[0], me.z - this.laid[1]) > 60) { this.version = this.w.version; this.lay(me); this.fleet = this.fleet.filter((b) => this.w.wet(b.x, b.z)); this.launch(); }
    this.time += dt; this.boats.n = this.crew.n = 0;
    for (const [i, b] of this.fleet.entries()) {
      // They look ahead, and turn away from houses and from the shore.
      const x = b.x + Math.sin(b.yaw) * 5, z = b.z - Math.cos(b.yaw) * 5;
      if (this.open(x, z) && !this.w.push({ x, z }, 1)) { b.x += Math.sin(b.yaw) * b.pace * dt; b.z -= Math.cos(b.yaw) * b.pace * dt; } else b.yaw += dt * 0.35 * (i % 2 ? 1 : -1);
      const y = this.w.bed(b.x, b.z) + 0.02 * Math.sin(this.time * 1.4 + i);
      this.boats.tint(this.boats.add(b.x, y, b.z, b.yaw), PAINT[b.hue]); this.crew.add(b.x, y, b.z, b.yaw);
    }
    this.boats.done(4); this.crew.done(3);
  }
  close() { this.group.removeFromParent(); for (const m of [this.planks, this.posts, this.boats, this.crew]) { m.mesh.geometry.dispose(); m.mesh.dispose(); } this.look.dispose(); }
}
