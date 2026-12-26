import * as THREE from 'three';
import type { Landmark } from '../../../src/landmarks';
import { bar, box, dye, flood, group, lights, made, type P2, type P3, type Parts, prism, rect, shine, skin } from '../../../src/landmarks/kit';

// Tafawa Balewa Square: two grandstands of raw concrete under green roofs, and between them the gate with white horses and red eagles. The gate looks south-east.
const raw = 0xaaa79e, light = 0xd2cfc6, green = 0x9fc6ac, X = 113, HALF = 92, GATE = -100;
const block = (w: number, h: number, d: number, x: number, y: number, z: number, c = raw) => dye(box(w, h, d, x, y + h / 2, z), c);
const ball = (x: number, y: number, z: number, a: number, b: number, c: number, colour: number, tilt = 0) => dye(new THREE.SphereGeometry(1, 9, 7).scale(a, b, c).rotateX(tilt).translate(x, y, z), colour);

/** A horse that rears out of the beam towards the street. */
function horse(p: Parts, x: number, y: number, z: number) {
  const c = 0xf1efe9, leg = (a: P3, b: P3, d: P3, r: number) => p.push(dye(bar(a, b, r, r * 0.7, 6), c), dye(bar(b, d, r * 0.7, r * 0.45, 6), c));
  p.push(ball(x, y + 1.9, z, 0.62, 0.72, 1.35, c, 0.75), ball(x, y + 2.75, z - 0.75, 0.55, 0.75, 0.62, c));
  p.push(dye(bar([x, y + 2.9, z - 0.85], [x, y + 4.3, z - 1.55], 0.46, 0.27, 7), c), ball(x, y + 4.3, z - 1.95, 0.24, 0.27, 0.62, c, -0.45));
  for (const s of [-1, 1]) { leg([x + s * 0.34, y + 2.6, z - 1], [x + s * 0.42, y + 2.9, z - 2.1], [x + s * 0.4, y + 2, z - 2.5], 0.2); leg([x + s * 0.36, y + 1.2, z + 0.5], [x + s * 0.42, y + 0.6, z - 0.2], [x + s * 0.42, y - 0.2, z + 0.4], 0.27); p.push(dye(bar([x + s * 0.12, y + 4.6, z - 1.6], [x + s * 0.16, y + 4.95, z - 1.55], 0.08, 0.02, 4), c)); }
  p.push(dye(bar([x, y + 1.7, z + 0.9], [x, y + 0.6, z + 1.6], 0.2, 0.06, 6), c));
}
function eagle(p: Parts, x: number, y: number, z: number) {
  const c = 0xa3271f; p.push(ball(x, y + 1.3, z, 0.42, 0.8, 0.45, c, 0.25), ball(x, y + 2.2, z - 0.3, 0.27, 0.3, 0.34, c), dye(bar([x, y + 2.2, z - 0.55], [x, y + 2.05, z - 0.9], 0.1, 0.02, 4), 0xd9b13a));
  for (const s of [-1, 1]) p.push(skin([[[x + s * 0.2, y + 1.9, z], [x + s * 1.2, y + 2.9, z + 0.25], [x + s * 1.75, y + 2.3, z + 0.4]], [[x + s * 0.3, y + 0.8, z + 0.1], [x + s * 1, y + 0.9, z + 0.35], [x + s * 1.55, y + 0.5, z + 0.5]]], c));
}
function build() {
  const p: Parts = [], dark: Parts = [], roof: Parts = [], shapes: Parts = [], red: Parts = [], lamps: Parts = [];
  for (const s of [-1, 1]) {
    // Three decks between tall fins. The back of the stand looks to the street, the steps to the square.
    const out = s * (X + 13), front = s * (X - 13);
    for (const y of [4.4, 9, 13.4]) p.push(block(1.2, 1.5, HALF * 2, out - s * 0.4, y, 0, light), block(16, 0.5, HALF * 2, out - s * 8, y, 0));
    dark.push(block(0.3, 4.4, HALF * 2, out - s * 5, 0, 0, 0x3a3b3c), block(0.3, 4, HALF * 2, out - s * 9, 5, 0, 0x2f3032), block(0.3, 3.4, HALF * 2, out - s * 9, 9.5, 0, 0x2f3032));
    for (let i = 0; i <= 28; i++) { const z = -HALF + i * HALF * 2 / 28; p.push(prism([[out - s * 1.6, z - 0.35], [out + s * 0.9, z - 0.35], [out + s * 0.9, z + 0.35], [out - s * 1.6, z + 0.35]], -2, 19.4, light, [[out - s * 1.2, z - 0.35], [out + s * 0.1, z - 0.35], [out + s * 0.1, z + 0.35], [out - s * 1.2, z + 0.35]])); }
    for (let i = 0; i < 14; i++) p.push(block(1.6, 1, HALF * 2, front + s * (1 + i * 1.5), 0.6 + i * 0.72, 0, i % 2 ? 0xb9b5aa : 0x9f9b91));
    const a: P3 = [out + s * 0.6, 17.4, -HALF - 1], b: P3 = [front + s * 2, 20.6, -HALF - 1];
    roof.push(skin([[a, [a[0], a[1], HALF + 1]], [b, [b[0], b[1], HALF + 1]]], green), block(0.5, 0.9, HALF * 2 + 2, b[0], b[1] - 0.6, 0, 0x7fae92));
    for (let i = 0; i < 24; i++) { const z = -HALF + (i + 0.5) * HALF / 12; roof.push(dye(bar([a[0], a[1] + 0.1, z], [b[0], b[1] + 0.1, z], 0.1, 0.1, 4), 0x86b397)); }
    for (let i = 0; i <= 9; i++) { const z = -HALF + i * HALF * 2 / 9; p.push(dye(bar([front + s * 11, 7, z], [front + s * 4, 20.2, z], 0.4, 0.3, 5), light)); }
    // The two lattice towers beside the gate.
    const tx = s * 62, tz = GATE - 12;
    for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]]) p.push(block(0.9, 47, 0.9, tx + x, -2, tz + z, light));
    for (let i = 0; i < 11; i++) p.push(block(6.4, 0.8, 6.4, tx, 3 + i * 4, tz, i % 2 ? raw : light), block(1.4, 3.3, 0.6, tx + (i % 2 ? 1.2 : -1.2), 3.8 + i * 4, tz, raw));
    lamps.push(block(6, 0.5, 0.4, tx, 46, tz - 3.2, 0xfff4dd));
  }
  // The gate: a covered bridge on piers.
  p.push(block(176, 1.6, 9, 0, 6.6, GATE, light), block(176, 3.4, 7, 0, 8.2, GATE + 0.6), block(178, 1.1, 11, 0, 11.6, GATE, light));
  for (let i = 0; i <= 22; i++) { const x = -88 + i * 8; for (const z of [-3.6, 3.6]) p.push(prism(rect(0.9, 1.7, x, GATE + z), -2, 6.8, light, rect(0.7, 1.1, x, GATE + z))); dark.push(block(5.6, 1.5, 0.15, x, 9.2, GATE - 2.95, 0x25282b)); }
  for (const x of [-60, -44, -28, -12, 12, 28, 44, 60].filter((v) => Math.abs(v) < 60)) { horse(shapes, x, 5.4, GATE - 5.2); eagle(red, x, 12.7, GATE - 3.4); }
  // The low wall towards the cricket ground.
  p.push(block(200, 6, 7, 0, -2, HALF + 8, light)); roof.push(block(202, 0.4, 9, 0, 4.2, HALF + 8, green));
  return group(made(p, 'concrete'), made(dark, 'paint'), made(roof, 'paint'), made(shapes, 'stone'), made(red, 'paint'), lights(lamps, 0xfff0d0));
}
const stand = (s: number): P2[] => rect(27, HALF * 2, s * X);
const tbs: Landmark = {
  name: 'Tafawa Balewa Square', lat: 6.446627, lon: 3.401886, look: 135, clear: 6, spots: [[-X, 0, 34], [X, 0, 34], [0, HALF + 8, 30], [X, 60, 30], [X, -60, 30], [-X, 60, 30], [-X, -60, 30]],
  body: [stand(-1), stand(1), rect(200, 7, 0, HALF + 8), rect(7, 7, -62, GATE - 12), rect(7, 7, 62, GATE - 12)],
  build, move: (o, _, night) => { flood(o, night, 0xffd9a8, 0.16, 24); shine(o, night, 3); },
};
export default [tbs];
