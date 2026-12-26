import * as THREE from 'three';
import type { Landmark } from '../../../src/landmarks';
import { box, dye, flood, group, lathe, lights, made, type P2, type Parts, prism, rect, shine } from '../../../src/landmarks/kit';

// Lagos Central Mosque on Nnamdi Azikiwe Street: a hall behind close-set piers, a golden dome and four round minarets, each with a collar of arches.
const stone = 0xcdb694, pale = 0xebe4d2, gold = 0xd9a62e, W = 50, D = 42, H = 13.5;
const TOWERS: P2[] = [[-19, -15], [19, -15], [-19, 15], [19, 15]];

/** An upright window with a round top, facing out from an axis at distance r. */
const arch = (w: number, h: number, r: number, y: number, a: number, x: number, z: number, c: number) => {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0);
  return dye(new THREE.ShapeGeometry(s, 5).translate(0, y, r).rotateY(a).translate(x, 0, z), c);
};
function build() {
  const p: Parts = [], dark: Parts = [], shining: Parts = [], lamps: Parts = [];
  p.push(prism(rect(W, D), -2, H, stone), prism(rect(W + 1.2, D + 1.2), H - 2.6, H, pale), prism(rect(W - 1, D - 1), H, H + 0.1, 0xa9a293));
  // Piers with dark slits between them all the way round, and a pale lattice above.
  for (const [n, length, off, turn] of [[25, W, D / 2, 0], [25, W, D / 2, Math.PI], [21, D, W / 2, Math.PI / 2], [21, D, W / 2, -Math.PI / 2]]) for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * length;
    p.push(dye(box(0.7, H - 2.6 + 2, 0.9, x, (H - 2.6 - 2) / 2, off + 0.35).rotateY(turn), pale));
    if (i < n) dark.push(dye(box(length / n - 0.9, 6.4, 0.12, x + length / n / 2, 5.6, off + 0.07).rotateY(turn), 0x1b1d20), dye(box(0.55, 0.9, 0.1, x + length / n / 2, H - 1.3, off + 0.62).rotateY(turn), 0xb06a4c));
  }
  // Barrel hoods over the doors to the street.
  for (const x of [-15, -5, 5, 15]) {
    p.push(dye(new THREE.CylinderGeometry(3.6, 3.6, 5, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2).rotateX(0).translate(x, 4.6, -D / 2 - 2.4), 0x8a5a44));
    for (const e of [-3.4, 3.4]) p.push(dye(box(0.5, 6.6, 0.5, x + e, 1.3, -D / 2 - 4.6), pale));
    dark.push(dye(box(5.6, 4.6, 0.2, x, 2.3, -D / 2 - 0.5), 0x2a1d16));
  }
  p.push(lathe([[10.2, H], [10.2, H + 3], [9.8, H + 3.2]], pale, 40)); shining.push(lathe([[9.8, H + 3], [9.9, H + 5], [9.2, H + 8], [7.4, H + 11], [4.6, H + 13], [1.4, H + 14], [0.5, H + 14.6], [0.25, H + 17.4], [0.01, H + 17.6]], gold, 40));
  for (let i = 0; i < 20; i++) dark.push(arch(1.1, 2, 10.26, H + 0.5, i * Math.PI / 10, 0, 0, 0x22262a));
  for (const [x, z] of TOWERS) {
    const top = 46;
    p.push(lathe([[2.5, H - 2], [2.4, 32], [3, 33.2], [4.1, 34.6], [4.1, 41], [3.3, 41.4], [2.3, 41.6], [2.2, top]], stone, 26).translate(x, 0, z), lathe([[4.15, 39], [4.35, 39.2], [4.35, 40.9], [4.15, 41.1]], pale, 26).translate(x, 0, z));
    shining.push(lathe([[2.4, top], [2.5, top + 0.7], [2.1, top + 2], [1.1, top + 3], [0.25, top + 3.5], [0.12, top + 5.6], [0.01, top + 5.7]], gold, 22).translate(x, 0, z));
    for (let i = 0; i < 12; i++) dark.push(arch(1.05, 3.6, 4.14, 35.1, i * Math.PI / 6, x, z, 0x17191c));
    for (let i = 0; i < 4; i++) dark.push(dye(box(0.7, 15, 0.1, 0, 23.4, 2.5).rotateY(i * Math.PI / 2).translate(x, 0, z), 0x24262a));
    lamps.push(lathe([[4.18, 34.7], [4.24, 34.9], [4.18, 35]], 0xd8ffe6, 26).translate(x, 0, z));
  }
  return group(made(p, 'stone'), made(dark, 'paint'), made(shining, 'gold'), lights(lamps, 0x5dffa0));
}
const mosque: Landmark = {
  name: 'Lagos Central Mosque', lat: 6.45739, lon: 3.38815, look: 346, high: true, clear: 20,
  body: [rect(W, D)], build, move: (o, _, night) => { flood(o, night, 0xffdca8, 0.4, 40); shine(o, night, 3); },
};
export default [mosque];
