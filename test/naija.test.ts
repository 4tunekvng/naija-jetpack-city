import { expect, it } from 'vitest';
import { afloat, canoe, paddler } from '../src/scene/makoko';
import { Hawkers, REACH, shade, stalls } from '../src/scene/hawkers';
import { kindOf } from '../src/shared/cars';
import { regionFor } from '../src/shared/region';
import { withLagoon } from '../src/worker/lagoon';

const ring = (x: number, z: number, w: number, d: number, back = false) => { const p = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]]; if (back) p.reverse(); return p.flatMap((a, i) => [...a, ...p[(i + 1) % 4]]); };
it('lays walkways outside the walls of houses in the water, whichever way their walls run', () => {
  for (const back of [false, true]) {
    const walls = [...ring(0, 0, 6, 4, back), ...ring(100, 0, 6, 4, back)], out = afloat(walls, walls.length, (x) => x < 50);
    expect(out).toHaveLength(4);
    for (const e of out) expect(e.x > 0 && e.x < 6 && e.z > 0 && e.z < 4).toBe(false);
  }
});
it('leaves loose walls alone and goes on with the next house', () => {
  const walls = [200, 0, 210, 0, ...ring(0, 0, 6, 4)];
  expect(afloat(walls, walls.length, () => true)).toHaveLength(4);
});
it('makes stalls, umbrellas and canoes that are light enough to draw by the dozen', () => {
  for (const g of [...stalls(), shade(), canoe(), paddler()]) { const n = (g.index?.count ?? g.attributes.position.count) / 3; expect(n).toBeGreaterThan(30); expect(n).toBeLessThan(2000); }
});
it('lets the lagoon run on below Makoko, on the map square there and on no other', () => {
  const n = 2 ** 14, at = (lat: number, lon: number) => [((lon + 180) / 360) * n, ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n];
  const [x, y] = at(6.4945, 3.392).map(Math.floor), tile = { layers: {} } as never;
  const t = withLagoon(tile, 14, x, y); expect(t.layers.water.length).toBe(1);
  const ring = t.layers.water.feature(0).loadGeometry()[0], inside = (lat: number, lon: number) => { const [u, v] = at(lat, lon), px = (u - x) * 4096, py = (v - y) * 4096; let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) if (ring[i].y > py !== ring[j].y > py && px < ((ring[j].x - ring[i].x) * (py - ring[i].y)) / (ring[j].y - ring[i].y) + ring[i].x) c = !c; return c; };
  expect(inside(6.4955, 3.3925)).toBe(true); expect(inside(6.4955, 3.386)).toBe(false);
  expect(withLagoon(tile, 14, x + 3, y)).toBe(tile);
});
it('keeps danfos, kekes and Lagos buses in Nigeria', () => {
  const kinds = (cc: string) => new Set(Array.from({ length: 2000 }, (_, i) => kindOf(cc, i / 2000)));
  for (const cc of ['us', 'gb', 'jp', 'br', '']) expect(Math.max(...kinds(cc))).toBeLessThan(9);
  expect(kinds('ng').has(9) && kinds('ng').has(10)).toBe(true);
});
it('stops a rider at both ends of a table, and leads people on foot past it', () => {
  const h = Object.assign(Object.create(Hawkers.prototype), { here: [] }) as Hawkers;
  for (const kind of [0, 1, 2]) for (const yaw of [0, 1.2, 3]) {
    h.here = [{ x: 0, y: 0, z: 0, yaw, kind, hue: 0 }];
    const [wide, side] = REACH[kind];
    for (const end of [-1, 1]) { const u = side + end * (wide / 2 - 0.1); expect(h.push({ x: Math.cos(yaw) * u, z: Math.sin(yaw) * u }, 0.4, 0)).toBeGreaterThan(0); }
    const by = h.past(Math.cos(yaw) * 2, Math.sin(yaw) * 2)!; expect(by.x * Math.sin(yaw) - by.z * Math.cos(yaw)).toBeGreaterThan(0.7);
    expect(h.past(Math.sin(yaw) * 1.2, -Math.cos(yaw) * 1.2)).toBeNull();
  }
});
it('makes every table as wide as the rider finds it', () => {
  stalls().forEach((g, k) => { g.computeBoundingBox(); const b = g.boundingBox!, [wide, side] = REACH[k]; expect(Math.abs(b.min.x - (side - wide / 2))).toBeLessThan(0.1); expect(Math.abs(b.max.x - (side + wide / 2))).toBeLessThan(0.1); });
});
it('puts no fire hydrants along the kerbs of Nigeria, and keeps them elsewhere', () => {
  expect(regionFor(6.4535, 3.3891, 'ng').hydrants).toBe(0);
  expect(regionFor(48.85, 2.35, 'fr').hydrants).toBe(0.012);
  expect(regionFor(40.75, -73.98, 'us').hydrants).toBe(0.05);
});
