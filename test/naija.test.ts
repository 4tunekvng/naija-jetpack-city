import { expect, it } from 'vitest';
import { afloat, canoe, paddler } from '../src/scene/makoko';
import { shade, stalls } from '../src/scene/hawkers';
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
