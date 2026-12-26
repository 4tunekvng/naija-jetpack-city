import * as THREE from 'three';
import type { Landmark } from '../../../src/landmarks';
import { bar, box, dye, flood, group, lights, made, type Parts, prism, rect, shine } from '../../../src/landmarks/kit';

// The Cathedral Church of Christ on the Marina: grey walls picked out in white, a clock tower over the west door, aisles behind buttresses. The front looks to the lagoon.
const grey = 0x7e8286, white = 0xe9e8e3, slate = 0x4a4d52, glass = 0x1d2630, L = 46;
const block = (w: number, h: number, d: number, x: number, y: number, z: number, c = grey) => dye(box(w, h, d, x, y + h / 2, z), c);
/** A pointed window or door, flat, with its foot at y and its face towards -z. */
function lancet(w: number, h: number, x: number, y: number, z: number, c: number, turn = 0) {
  const s = new THREE.Shape(), k = h - w * 0.87; s.moveTo(-w / 2, 0); s.lineTo(-w / 2, k); s.absarc(w / 2, k, w, Math.PI, Math.PI * 2 / 3, true); s.absarc(-w / 2, k, w, Math.PI / 3, 0, true); s.lineTo(w / 2, 0);
  return dye(new THREE.ShapeGeometry(s, 6).rotateY(Math.PI + turn).translate(x, y, z), c);
}
function build() {
  const p: Parts = [], dark: Parts = [], roof: Parts = [], lamps: Parts = [];
  const window = (w: number, h: number, x: number, y: number, z: number, turn = 0) => {
    const n = [-Math.sin(turn), -Math.cos(turn)];
    p.push(lancet(w + 0.7, h + 0.7, x + n[0] * 0.06, y - 0.2, z + n[1] * 0.06, white, turn)); dark.push(lancet(w, h, x + n[0] * 0.12, y, z + n[1] * 0.12, glass, turn));
    p.push(dye(box(0.16, h * 0.8, 0.1, 0, h * 0.4, 0).rotateY(turn).translate(x + n[0] * 0.16, y, z + n[1] * 0.16), white));
  };
  const pinnacle = (x: number, y: number, z: number, h = 2.4) => p.push(block(0.95, h, 0.95, x, y, z, white), prism(rect(1.1, 1.1, x, z), y + h, y + h + 1.5, white, rect(0.1, 0.1, x, z)));
  // Nave with a clerestory, two aisles, the transept near the far end.
  p.push(block(12, 17, L, 0, -2, 0), block(26, 10.5, L - 4, 0, -2, 1), block(29, 14, 9, 0, -2, 11));
  roof.push(prism([[-6.3, -L / 2], [6.3, -L / 2], [6.3, L / 2], [-6.3, L / 2]], 15, 18.6, slate, [[-0.1, -L / 2], [0.1, -L / 2], [0.1, L / 2], [-0.1, L / 2]]), prism(rect(29, 9, 0, 11), 12, 15.6, slate, rect(29, 0.2, 0, 11)));
  for (const s of [-1, 1]) {
    roof.push(prism([[s * 6, -L / 2 + 3], [s * 13, -L / 2 + 3], [s * 13, L / 2 - 1], [s * 6, L / 2 - 1]], 8.5, 11, slate, [[s * 5.8, -L / 2 + 3], [s * 6.1, -L / 2 + 3], [s * 6.1, L / 2 - 1], [s * 5.8, L / 2 - 1]]));
    p.push(block(0.5, 1.1, L - 4, s * 13, 8.3, 1, white), block(0.5, 0.9, L, s * 6.2, 14.8, 0, white), block(0.4, 0.4, L - 4, s * 13.1, 3.1, 1, white));
    for (let i = 0; i < 8; i++) {
      const z = -L / 2 + 5 + i * 5.2; p.push(block(1.5, 10, 0.9, s * 13.5, -2, z, grey), block(1.7, 0.4, 1.1, s * 13.5, 5, z, white)); pinnacle(s * 13.4, 8, z);
      if (i < 7) { window(2, 4.6, s * 13.02, 2.2, z + 2.6, s * Math.PI / -2); window(1.7, 2.4, s * 6.02, 11.6, z + 2.6, s * Math.PI / -2); }
    }
    window(3, 7, s * 14.52, 2.6, 11, s * Math.PI / -2); for (const z of [6.6, 15.4]) pinnacle(s * 14.4, 11.6, z);
    // Sloping screens on both sides of the tower, with small openings along the top.
    p.push(prism([[s * 4.4, -L / 2 - 0.2], [s * 13.2, -L / 2 - 0.2], [s * 13.2, -L / 2 + 0.8], [s * 4.4, -L / 2 + 0.8]], -2, 9.6, grey));
    p.push(dye(bar([s * 4.2, 14.2, -L / 2 + 0.3], [s * 13.2, 10, -L / 2 + 0.3], 0.55, 0.55, 4), white));
    for (let i = 0; i < 7; i++) p.push(block(0.45, 4.2 - i * 0.6, 0.8, s * (4.9 + i * 1.28), 9.6, -L / 2 + 0.3, white));
    window(2.2, 5.4, s * 9, 1.6, -L / 2 - 0.22); pinnacle(s * 13, 9.4, -L / 2 + 0.3, 3);
  }
  // The tower: five stages, a clock on every side, a parapet of teeth.
  const T = -L / 2 - 1.5, w = 8.4; p.push(block(w, 40, w, 0, -2, T), block(w + 0.8, 2.4, w + 0.8, 0, -2, T, white));
  for (const y of [8.6, 15.2, 21.6, 28, 35.4]) p.push(block(w + 0.7, 0.55, w + 0.7, 0, y, T, white));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { p.push(block(1.3, 40.4, 1.3, sx * w / 2, -2, T + sz * w / 2, grey)); for (const y of [8.7, 15.3, 21.7, 28.1]) p.push(block(1.6, 0.5, 1.6, sx * w / 2, y, T + sz * w / 2, white)); pinnacle(sx * w / 2, 38.2, T + sz * w / 2, 2.6); }
  for (let k = 0; k < 4; k++) {
    const turn = k * Math.PI / 2, n = [-Math.sin(turn), -Math.cos(turn)], x = n[0] * (w / 2 + 0.02), z = T + n[1] * (w / 2 + 0.02), side = [Math.cos(turn), -Math.sin(turn)];
    for (const y of [10, 16.6, 23]) for (const e of [-1.5, 1.5]) window(1.5, 4, x + side[0] * e, y, z + side[1] * e, turn);
    for (const e of [-2, 0, 2]) window(1.1, 2, x + side[0] * e, 36, z + side[1] * e, turn);
    lamps.push(dye(new THREE.CircleGeometry(1.75, 28).rotateY(Math.PI + turn).translate(x + n[0] * 0.15, 31.8, z + n[1] * 0.15), 0xf4f1e6));
    p.push(dye(new THREE.RingGeometry(1.75, 2.1, 28).rotateY(Math.PI + turn).translate(x + n[0] * 0.17, 31.8, z + n[1] * 0.17), white));
    for (const [a, l] of [[0.6, 1.4], [2.4, 1]]) dark.push(dye(box(0.14, l, 0.05, 0, l / 2, 0).rotateZ(a).rotateY(turn).translate(x + n[0] * 0.22, 31.8, z + n[1] * 0.22), 0x15171a));
    for (let i = -3; i <= 3; i++) p.push(dye(box(0.7, 1.1, 0.5, i * 1.15, 38.5, 0).rotateY(turn).translate(x, 0, z), white));
  }
  window(2.9, 6.2, 0, 0, T - w / 2 - 0.02);
  const z = L / 2; window(5, 9, 0, 4, z + 0.02, Math.PI);
  return group(made(p, 'stone'), made(dark, 'paint'), made(roof, 'slate'), lights(lamps, 0xfff2cf));
}
const cathedral: Landmark = {
  name: 'Cathedral Church of Christ', lat: 6.45087, lon: 3.39018, look: 232, clear: 16,
  body: [rect(27, L + 1), rect(30, 10, 0, 11), rect(10, 10, 0, -L / 2 - 1.5)],
  build, move: (o, _, night) => { flood(o, night, 0xffe0b0, 0.3, 30); shine(o, night, 1.6); },
};
export default [cathedral];
