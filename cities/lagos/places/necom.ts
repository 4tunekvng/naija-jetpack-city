import type { Landmark } from '../../../src/landmarks';
import { bar, copies, dye, Facade, flood, group, lathe, lights, made, type P2, type Parts, prism, shine } from '../../../src/landmarks/kit';

// NECOM House on its surveyed outline: two slabs of offices, the round lift tower in front of them, and the mast. x runs east, z south.
const MAIN: P2[] = [[-28.9, 15.2], [2, -31.6], [14.5, -23.9], [7.9, -14.4], [30.5, 0.4], [6.1, 38.4]], BACK: P2[] = [[-39, 30.1], [-28.9, 15.2], [6.1, 38.4], [-3.9, 53.2]];
const CORE: P2 = [17.5, -13.5], grey = 0xc9c7bf, tan = 0xb27a4c, ROOF = 112, HEAD = 128, TIP = 160;

function build() {
  const walls = new Facade(), stone: Parts = [], tower: Parts = [], steel: Parts = [], lamps: Parts = [];
  walls.ring(MAIN, 0, ROOF - 6, { style: 'bands', colour: grey, bay: 2.6, floor: 3.5, seed: 0.21 }).ring(BACK, 0, ROOF, { style: 'bands', colour: grey, bay: 2.6, floor: 3.5, seed: 0.63 });
  stone.push(prism(MAIN, ROOF - 6, ROOF - 4.4, 0xdad8d0), prism(BACK, ROOF, ROOF + 1.6, 0xdad8d0));
  // White fins stand on every corner and between the bays, from the street to above the roof.
  for (const [ring, top] of [[MAIN, ROOF - 3], [BACK, ROOF + 3]] as [P2[], number][]) ring.forEach(([ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 7.6));
    for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; stone.push(dye(bar([x, -1, z], [x, top, z], 0.55, 0.55, 4), 0xe4e2da)); }
  });
  tower.push(lathe([[6.4, -2], [6.4, HEAD - 8]], tan, 28).translate(CORE[0], 0, CORE[1]));
  // Decks for the aerials.
  tower.push(lathe([[6.4, HEAD - 14], [9.6, HEAD - 12], [9.6, HEAD - 7], [7, HEAD - 6], [7, HEAD - 3], [8.6, HEAD - 2], [8.6, HEAD], [0.01, HEAD]], 0x8d8478, 28).translate(CORE[0], 0, CORE[1]));
  for (let i = 0; i < 8; i++) {
    const y = HEAD + i * (TIP - HEAD) / 8, up = (TIP - HEAD) / 8, r = 1.9 - i * 0.09, c = i % 2 ? 0xd8d6d0 : 0x9d3b2c;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, b = a + Math.PI / 2, p = (t: number, h: number): [number, number, number] => [CORE[0] + Math.cos(t) * r, h, CORE[1] + Math.sin(t) * r];
      steel.push(dye(bar(p(a, y), p(a, y + up), 0.2, 0.2, 4), c), dye(bar(p(a, y), p(b, y + up), 0.1, 0.1, 4), c), dye(bar(p(a, y + up), p(b, y + up), 0.1, 0.1, 4), c));
    }
  }
  for (const y of [HEAD + 9, HEAD + 19]) steel.push(lathe([[1, y], [2.6, y + 0.4], [2.6, y + 1.6], [1, y + 2]], 0x5d5f62, 14).translate(CORE[0], 0, CORE[1]));
  lamps.push(...copies(dye(bar([0, TIP - 0.4, 0], [0, TIP + 1, 0], 0.4, 0.4, 6), 0xff4030), [{ x: CORE[0], z: CORE[1] }]));
  return group(walls.mesh(), made(stone, 'concrete'), made(tower, 'stone'), made(steel, 'paint'), lights(lamps, 0xff2a18));
}
const necom: Landmark = {
  name: 'NECOM House', lat: 6.44654, lon: 3.39774, look: 0, high: true, spots: [[1, 3, 9], [-16.5, 34, 9]],
  body: [MAIN, BACK, [[11, -20], [24, -20], [24, -7], [11, -7]]],
  build, move: (o, _, night) => { flood(o, night, 0xffc98a, 0.12, 60); shine(o, night, 4); },
};
export default [necom];
