import type { VectorTile, VectorTileFeature, VectorTileLayer } from '@mapbox/vector-tile';
import Point from '@mapbox/point-geometry';
import { hash } from '../shared/geo';
import type { Raw } from './facts';
import { inRing } from './rings';

// Makoko in Lagos stands on posts in the lagoon, but the map draws the shore around it, as if it stood on land.
// The last streets end about here. East of them the houses are reached by canoe, so there the lagoon goes on below them.
/** Metres east and south of 6.4945, 3.3920, once round. In the east it runs out into open water. */
const RING = [[-30, -270], [30, -390], [420, -390], [420, 420], [60, 420], [-60, 330], [-130, 235], [-215, 190], [-215, 60], [-215, -40], [-200, -160], [-70, -262]];
const LAT = 6.4945, LON = 3.392, ROUND = 40075016.7;

/** The ring in the units of a square of the map, or nothing if it does not reach there. */
export function lagoonIn(z: number, x: number, y: number, extent: number): [number, number][] | null {
  if (z < 12) return null;
  const n = 2 ** z, lat = (LAT * Math.PI) / 180, k = n / (ROUND * Math.cos(lat)), u = ((LON + 180) / 360) * n - x, v = ((1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2) * n - y;
  const ring = RING.map(([a, b]): [number, number] => [Math.round((u + a * k) * extent), Math.round((v + b * k) * extent)]);
  const away = (i: 0 | 1) => ring.every((p) => p[i] < 0) || ring.every((p) => p[i] > extent);
  return away(0) || away(1) ? null : ring;
}
/** The same square of the map with that piece of the lagoon in it. */
export function withLagoon(tile: VectorTile, z: number, x: number, y: number): VectorTile {
  const water = tile.layers.water as VectorTileLayer | undefined, extent = water?.extent ?? 4096, ring = lagoonIn(z, x, y, extent);
  if (!ring) return tile;
  const like = water?.length ? water.feature(0).properties : { class: 'lagoon' }, geo = [[...ring, ring[0]].map(([a, b]) => new Point(a, b))], n = water?.length ?? 0;
  const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]);
  const more = { type: 3, extent, properties: { ...like, name: undefined }, loadGeometry: () => geo.map((r) => r.map((p) => p.clone())), bbox: () => [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] } as unknown as VectorTileFeature;
  return { ...tile, layers: { ...tile.layers, water: { name: 'water', extent, version: 2, length: n + 1, feature: (i: number) => (i < n ? water!.feature(i) : more) } as unknown as VectorTileLayer } } as VectorTile;
}

/** Boards that weathered, and iron sheets that rusted. */
const BOARDS = ['#6b5a48', '#7a6650', '#5c4d3f', '#87745c', '#6f6355', '#4f5f63'], SHEETS = ['#7d4a30', '#8f9290', '#6b3a26', '#86604a', '#9a9c98', '#5e3424'];
/** The houses there are low, of planks under iron roofs. The map knows only their outlines. */
export function stiltHouses(raw: Raw[], tx: number, ty: number, size: number) {
  const ring = lagoonIn(14, tx, ty, size)?.flat();
  if (ring) for (const o of raw) {
    const x = (o.x0 + o.x1) / 2, z = (o.z0 + o.z1) / 2;
    if (o.faith || (o.x1 - o.x0) * (o.z1 - o.z0) > 900 || !inRing(ring, x, z)) continue;
    const s = hash(Math.round((tx + x / size) * 65536), Math.round((ty + z / size) * 65536)), pick = (list: string[], k: number) => list[Math.floor(((s * k) % 1) * list.length)];
    Object.assign(o, { use: 'house', mat: 'wood', given: pick(BOARDS, 7.3), tile: pick(SHEETS, 13.7), shape: s < 0.85 ? 'gabled' : 'hipped', floors: s * 41 % 1 < 0.1 ? 2 : 1, hi: s * 41 % 1 < 0.1 ? 5.8 : 3 + s * 0.7, lo: 0 });
  }
}
