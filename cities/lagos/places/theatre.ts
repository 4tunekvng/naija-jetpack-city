import type { Landmark } from '../../../src/landmarks';
import { bar, dye, flood, group, lights, made, ngon, type P2, type P3, type Parts, prism, shine, skin } from '../../../src/landmarks/kit';

// The National Theatre at Iganmu, on its real outline: four wings around a ring, and in the ring a bowl of leaning ribs.
// x runs east and z south. The high side of the bowl looks to the north-north-west.
const TAU = Math.PI * 2, white = 0xe2ddd0, sheet = 0xc4c7c6, dark = 0x34363c, seam = 0xa3a7a6;
const HUB: P2 = [-2.6, 2], BOWL: P2 = [-3, 14], FRONT = Math.atan2(-0.914, -0.407), RIBS = 30, FOOT = 12;
/** The four wings, as angles from the east towards the south. */
const WINGS: P2[] = [[3, 51], [86, 134], [181, 229], [264, 313]];

const at = ([x, z]: P2, r: number, a: number, y: number): P3 => [x + Math.cos(a) * r, y, z + Math.sin(a) * r];
const arc = (c: P2, r: number, y: number, from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => at(c, r, from + (to - from) * i / n, y));
const circle = (c: P2, r: number, y: number, n = 60) => arc(c, r, y, 0, TAU * (n - 1) / n, n - 1);

/** How high the rim of the bowl stands: highest over the entrance, falling away along both flanks. */
export const rim = (a: number) => 21.5 + 10.5 * ((1 + Math.cos(a - FRONT)) / 2) ** 1.4;
const lean = (y: number) => 40 + 6.6 * ((y - FOOT) / 20) ** 1.25;

function build() {
  const stone: Parts = [], metal: Parts = [], glass: Parts = [], cloth: Parts = [], lamps: Parts = [];
  // The ring at ground level, open towards the four drives, and the round terrace over it.
  stone.push(skin([circle(HUB, 58, -2), circle(HUB, 58, 3)], 0x8f8b82, true), skin([circle(HUB, 63, 7.2), circle(HUB, 63, 9)], white, true),
    skin([circle(HUB, 63, 9), circle(HUB, 40, 9.3)], 0xb3b0a7, true), skin([circle(HUB, 63, 7.2), circle(HUB, 57, 7)], 0x9b978d, true));
  glass.push(skin([circle(HUB, 57.6, 3), circle(HUB, 57.6, 7.2)], 0x20262a, true));
  for (let i = 0; i < 40; i++) { const a = i * TAU / 40; stone.push(dye(bar(at(HUB, 61.4, a, -2), at(HUB, 61.4, a, 7.4), 0.55, 0.55, 6), white)); }
  // Wings: long metal roofs that fall outwards over exhibition halls.
  for (const [from, to] of WINGS.map(([a, b]): P2 => [a * TAU / 360, b * TAU / 360])) {
    const n = 14, edge = (r: number, y: number) => arc(HUB, r, y, from, to, n);
    metal.push(skin([edge(64, 9.6), edge(93, 6.2)], sheet), skin([edge(93, 6.2), edge(93, 5.3)], white));
    for (let i = 0; i <= n; i++) { const a = from + (to - from) * i / n; metal.push(dye(bar(at(HUB, 64, a, 9.8), at(HUB, 93.2, a, 6.35), 0.28, 0.28, 4), seam)); stone.push(dye(bar(at(HUB, 90, a, -2), at(HUB, 90, a, 6), 0.34, 0.34, 5), white)); }
    glass.push(skin([edge(88.5, -1), edge(88.5, 5.9)], 0x2a3134));
    for (const a of [from, to]) stone.push(skin([[at(HUB, 64, a, -2), at(HUB, 90, a, -2)], [at(HUB, 64, a, 9.4), at(HUB, 90, a, 6.3)]], 0xc9c3b4));
  }
  // The foot of the bowl.
  stone.push(skin([circle(BOWL, 43, 9), circle(BOWL, 43, 11.2)], 0xa8a499, true), skin([circle(BOWL, 45, 11.2), circle(BOWL, 45, FOOT)], white, true), skin([circle(BOWL, 45, FOOT), circle(BOWL, 38, FOOT)], white, true), skin([circle(BOWL, 45, 11.2), circle(BOWL, 41, 11.2)], 0x9b978d, true));
  const n = RIBS * 2, turn = (i: number) => FRONT + (i / n) * TAU;
  const wall = (share: number, inside: number) => Array.from({ length: n }, (_, i): P3 => { const a = turn(i), y = FOOT + (rim(a) - FOOT) * share; return at(BOWL, lean(y) - inside, a, y); });
  // Dark glass in two rows below, and boarded panels above them.
  glass.push(skin([wall(0, 1), wall(0.24, 1)], 0x1d2328, true), skin([wall(0.24, 1), wall(0.46, 1)], 0x1d2328, true));
  cloth.push(skin([wall(0.46, 0.9), wall(0.73, 0.9), wall(0.985, 0.9)], dark, true));
  // Two rings of beams, each sagging a little between the ribs like a scallop.
  for (const share of [0.24, 0.46]) {
    const up = wall(share + 0.035, 0.1), low = wall(share - 0.035, 0.1).map(([x, y, z], i): P3 => [x, y - (i % 2 ? 0 : 0.5), z]), back = wall(share + 0.035, 1), under = wall(share - 0.035, 1);
    stone.push(skin([back, up, low, under], white, true));
  }
  stone.push(skin([wall(0.965, 1), wall(0.965, -0.1), wall(1, -0.2), wall(1, 1.4)], white, true));
  for (let i = 0; i < RIBS; i++) {
    const a = turn(i * 2), side: P2 = [-Math.sin(a) * 0.42, Math.cos(a) * 0.42], line = Array.from({ length: 6 }, (_, k) => FOOT + (rim(a) + 1.7 - FOOT) * k / 5);
    const rib = (s: number, r: number) => line.map((y): P3 => { const [x, , z] = at(BOWL, lean(y) + r, a, y); return [x + side[0] * s, y, z + side[1] * s]; });
    // Deep at the top, where they stand out over the rim.
    const outer = (s: number) => line.map((y, k): P3 => { const [x, , z] = at(BOWL, lean(y) + 0.7 + k * 0.16, a, y); return [x + side[0] * s, y, z + side[1] * s]; });
    stone.push(skin([rib(-1, -1), outer(-1), outer(1), rib(1, -1), rib(-1, -1)], white));
  }
  // The roof: a shallow saddle of metal sheet with seams towards the middle.
  const roof = (r: number, up = 0) => Array.from({ length: n }, (_, i): P3 => { const a = turn(i); return at(BOWL, (lean(rim(a)) - 0.6) * r, a, 29.2 + (rim(a) - 0.4 - 29.2) * r ** 1.6 + up); });
  metal.push(skin([roof(1), roof(0.8), roof(0.6), roof(0.4), roof(0.2), roof(0.01)], 0xa0a4a4, true));
  const near = roof(1, 0.12), mid = roof(0.6, 0.12), far = roof(0.12, 0.12);
  for (let i = 0; i < n; i += 2) metal.push(dye(bar(near[i], mid[i], 0.12, 0.12, 4), seam), dye(bar(mid[i], far[i], 0.12, 0.12, 4), seam));
  metal.push(prism(ngon(4.4, 16, 0, ...BOWL), 28.6, 30.4, sheet));
  // The canopy over the main doors and the wall of light under it.
  const u: P2 = [Math.cos(FRONT), Math.sin(FRONT)], v: P2 = [-u[1], u[0]], p = (out: number, along: number): P2 => [HUB[0] + u[0] * out + v[0] * along, HUB[1] + u[1] * out + v[1] * along];
  stone.push(prism([p(54, -21), p(75, -16), p(75, 16), p(54, 21)], 6, 7.6, white));
  for (const s of [-13, -4.5, 4.5, 13]) { const [x, z] = p(72, s); stone.push(dye(bar([x, -2, z], [x, 6.2, z], 0.6, 0.6, 8), white)); }
  for (let i = -6; i <= 6; i++) { const [x, z] = p(60, i * 2.6); lamps.push(dye(bar([x, 5.75, z], [x, 5.95, z], 0.5, 0.5, 8), 0xfff0d0)); }
  return group(made(stone, 'concrete'), made(metal, 'paint'), made(cloth, 'paint'), made(glass, 'glass'), lights(lamps, 0xffd9a0));
}

const sector = ([a, b]: P2): P2[] => { const line = (r: number, f: number, t: number) => Array.from({ length: 9 }, (_, i): P2 => { const [x, , z] = at(HUB, r, (f + (t - f) * i / 8) * TAU / 360, 0); return [x, z]; }); return [...line(57, a, b), ...line(90, b, a)]; };
const theatre: Landmark = {
  name: 'National Theatre', lat: 6.47649, lon: 3.36951, look: 0, high: true, clear: 60,
  body: [ngon(58, 36, 0, ...HUB), ...WINGS.map(sector)],
  build, move: (o, _, night) => { flood(o, night, 0xffd3a0, 0.32, 34); shine(o, night, 2); },
};
export default [theatre];
