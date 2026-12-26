import type { Landmark } from '../../../src/landmarks';
import { bar, dye, flood, group, lights, made, type P3, type Parts, prism, rect, shine, skin } from '../../../src/landmarks/kit';

// The Lekki-Ikoyi Link Bridge. The map lays the road; this is what holds it up: one pylon whose legs lean together,
// nearly meet and spread again, with rungs between them, and four fans of stays. The front looks along the deck to Lekki.
const white = 0xe6e6e1, DECK = 10.5, TOP = 86;
/** Half the distance between the legs, by height. */
const LEG: [number, number][] = [[-4, 14.2], [DECK, 13], [30, 9.1], [46, 5.9], [57, 4.2], [64, 3.9], [72, 4.9], [80, 6.9], [TOP, 9]];
export const legAt = (y: number) => { const i = Math.max(1, LEG.findIndex(([h]) => h >= y)), [a, b] = [LEG[i - 1], LEG[i]]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); };

function build() {
  const stone: Parts = [], stays: Parts = [], rungs: Parts = [];
  for (const s of [-1, 1]) {
    const face = (dx: number, dz: number) => LEG.map(([y, x], i): P3 => { const thin = 1 - i * 0.035; return [s * x + dx * 1.25 * thin, y + (y === TOP ? s * dx * 1.6 : 0), dz * 2.1 * thin]; });
    stone.push(skin([face(-1, -1), face(1, -1), face(1, 1), face(-1, 1), face(-1, -1)], white), skin([[face(-1, -1).at(-1)!, face(1, -1).at(-1)!], [face(-1, 1).at(-1)!, face(1, 1).at(-1)!]], white));
    for (const e of [-1, 1]) for (let i = 0; i < 15; i++) {
      const y = 47 + i * 2.45, z = 13 + i * 5.6;
      stays.push(dye(bar([s * legAt(y), y, e * 1.6], [s * 10.9, DECK + 0.3, e * z], 0.13, 0.13, 5), 0xf2f2ee));
    }
  }
  // Rungs where the legs come close, lit at night. A beam carries the deck.
  for (const y of [50, 55, 60, 65, 70]) { const w = legAt(y) * 2; stone.push(prism(rect(w, 2.2), y, y + 1.5, white)); rungs.push(prism(rect(w - 2.2, 2.3), y + 1.6, y + 3, 0xdfe8e4)); }
  stone.push(prism(rect(28, 4.6), DECK - 5.4, DECK - 2.4, white), prism(rect(37, 13), -6, 1.4, 0x9d9a92));
  return group(made(stone, 'concrete'), made(stays, 'paint'), lights(rungs, 0x38d27a));
}
const bridge: Landmark = {
  name: 'Lekki-Ikoyi Link Bridge', lat: 6.449959, lon: 3.452529, look: 84.6, high: true,
  body: [rect(3, 5, -13.4), rect(3, 5, 13.4)],
  build, move: (o, _, night) => { flood(o, night, 0xcfe4ff, 0.5, 70); shine(o, night, 3); },
};
export default [bridge];
