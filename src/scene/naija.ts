import * as THREE from 'three';
import { back, DRIFT, DRIFTED, moving } from './film/marks';
import { patch } from './materials';
import { Sewing } from './wear';

// What drives in Nigeria and nowhere else in the game: the danfo, the yellow minibus with two black stripes, and the keke, the yellow tricycle.
// Both are sewn here from a few sheets. The graphics card paints the windows, the stripes and the lamps from where a point lies on them.

type V = [number, number, number];
export interface Ride { shapes: [THREE.BufferGeometry, THREE.BufferGeometry, THREE.BufferGeometry]; look: THREE.Material; roof: [y: number, z: number] }
const YELLOW = 0, BLACK = 1, GREY = 2, SKIN = 3, SHIRT = 4, CLOTH = 5;
/** As painted, before the light: danfo yellow, tyres and trim, bare metal, and who sits in a keke. */
const INKS = [0xf2a900, 0x111214, 0x8d9194, 0x3b2418, 0xd8d6cc, 0x1d5b8c].map((c) => new THREE.Color(c));

/** Parts: 0 the body, 1 trim, 2 the rear wheels, 3 the front wheels, 4 number plate. */
function sew(make: (w: Sewing) => void, hubs: V[]): THREE.BufferGeometry {
  const w = new Sewing(); make(w);
  const { pos, nor, joint, ink, index } = w.out, g = new THREE.BufferGeometry(), rgb = new Float32Array(joint.length * 3), hub = new Float32Array(joint.length * 2);
  for (let i = 0; i < joint.length; i++) {
    INKS[ink[i * 2]].clone().multiplyScalar(ink[i * 2 + 1]).toArray(rgb, i * 3);
    if (joint[i] === 2 || joint[i] === 3) { const h = hubs[joint[i] - 2]; hub[i * 2] = h[1]; hub[i * 2 + 1] = h[2]; }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(rgb, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(joint, 1)); g.setAttribute('hub', new THREE.BufferAttribute(hub, 2));
  return g.setIndex(index);
}
function wheel(w: Sewing, x: number, at: V, r: number, wide: number, n: number) {
  const e = Math.sign(x) || 1;
  w.lathe([x - e * wide / 2, at[1], at[2]], [e, 0, 0], [[0, 0.01], [0, r * 0.93], [wide * 0.18, r], [wide * 0.82, r], [wide, r * 0.93], [wide, r * 0.6]], BLACK, n);
  w.lathe([x - e * wide / 2, at[1], at[2]], [e, 0, 0], [[wide, r * 0.6], [wide * 0.8, r * 0.5], [wide * 0.86, 0.01]], GREY, n);
}

/** A row of points around the body at one place along it: flat floor, upright sides that lean in above the belt, a round roof. */
function hoop(z: number, half: number, low: number, top: number, n: number): V[] {
  const belt = 1.02, side: [number, number][] = [[half * 0.9, low], [half, low + 0.1]];
  if (top > belt + 0.2) side.push([half, belt], [half * 0.93, top - 0.16]);
  else side.push([half, low + (top - low) * 0.5], [half, top - 0.12]);
  const [x1, y1] = side[3];
  for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI / 2; side.push([x1 * (1 - (1 - Math.cos(a)) * 0.28) * (i === n ? 0.7 : 1), y1 + (top - y1) * Math.sin(a)]); }
  return [...side.map(([x, y]): V => [x, y, z]), ...side.reverse().map(([x, y]): V => [-x, y, z])];
}
const REAR: V = [0, 0.32, 1.18], FRONT: V = [0, 0.32, -1.24];
const danfo = (fine: boolean) => (w: Sewing) => {
  const n = fine ? 4 : 2;
  // The engine sits under the seats, so the face is nearly upright: bumper, short nose, windscreen, roof.
  const body = [hoop(-2.25, 0.74, 0.42, 0.9, n), hoop(-2.28, 0.8, 0.38, 1.0, n), hoop(-2.2, 0.86, 0.34, 1.08, n), hoop(-1.62, 0.89, 0.32, 1.88, n), hoop(-1.36, 0.9, 0.32, 1.95, n), hoop(1.9, 0.9, 0.32, 1.95, n), hoop(2.18, 0.87, 0.36, 1.84, n), hoop(2.27, 0.82, 0.42, 1.68, n)];
  w.joint = 0; w.net(body, YELLOW, 1, true, true);
  const cap = (ring: V[], z: number, flip: boolean) => { const c: V = [0, ring.reduce((a, p) => a + p[1], 0) / ring.length, z]; w.net([ring, ring.map(() => c)], YELLOW, 1, true, flip); };
  cap(body[0], -2.27, false); cap(body[7], 2.3, true);
  w.joint = 1;
  w.lump([0, 0.45, -2.3], [0.88, 0.08, 0.06], BLACK, 0.85, 12, 4); w.lump([0, 0.45, 2.31], [0.88, 0.08, 0.06], BLACK, 0.85, 12, 4);
  for (const e of [-1, 1]) { w.tube([[e * 0.86, 1.18, -1.86], [e * 1.03, 1.24, -1.92]], 0.015, BLACK, 5); w.lump([e * 1.05, 1.26, -1.92], [0.055, 0.11, 0.03], BLACK, 0.6, 8, 4); }
  if (fine) { // The rack on the roof, and the rail along which the sliding door runs.
    for (const e of [-1, 1]) w.tube([[e * 0.62, 2.04, -1.0], [e * 0.62, 2.04, 1.5]], 0.014, GREY, 5);
    for (let z = -1; z <= 1.51; z += 0.5) w.tube([[-0.62, 1.93, z], [-0.62, 2.04, z], [0.62, 2.04, z], [0.62, 1.93, z]], 0.012, GREY, 4);
    w.tube([[0.905, 1.0, -0.2], [0.905, 1.0, 1.7]], 0.014, GREY, 4);
  }
  w.joint = 4; w.net([[[-0.2, 0.62, 2.325], [0.2, 0.62, 2.325]], [[-0.2, 0.5, 2.33], [0.2, 0.5, 2.33]]], SHIRT, 1, false);
  for (const [j, at] of [[2, REAR], [3, FRONT]] as const) for (const e of [-1, 1]) { w.joint = j; wheel(w, e * 0.76, at, 0.32, 0.19, fine ? 20 : 10); }
};

const TAIL: V = [0, 0.22, 0.72], NOSE: V = [0, 0.22, -1.06];
/** Someone who sits, as one sees them in the shade of the roof. */
function sitter(w: Sewing, x: number, z: number, ink: number, n: number, arms = false) {
  w.lump([x, 0.98, z], [0.19, 0.27, 0.12], ink, 0.35, n, 5); w.lump([x, 1.36, z - 0.03], [0.082, 0.115, 0.095], SKIN, 0.1, n, 5);
  for (const e of [-1, 1]) {
    w.tube([[x + e * 0.09, 0.72, z - 0.02], [x + e * 0.1, 0.72, z - 0.36], [x + e * 0.1, 0.36, z - 0.42]], 0.062, BLACK, 5);
    w.tube(arms ? [[x + e * 0.2, 1.14, z - 0.02], [x + e * 0.25, 0.95, z - 0.2], [x + e * 0.24, 0.98, z - 0.42]] : [[x + e * 0.2, 1.14, z - 0.02], [x + e * 0.23, 0.88, z - 0.1], [x + e * 0.1, 0.78, z - 0.3]], 0.042, SKIN, 5);
  }
}
const keke = (fine: boolean) => (w: Sewing) => {
  const n = fine ? 12 : 6;
  // The nose is a round shield over the front wheel, the back a tub with a bench. In between one gets in and out.
  w.joint = 0;
  const shield = (y: number, half: number, z: number, deep: number): V[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n - 0.5) * Math.PI; return [Math.sin(a) * half, y, z - Math.cos(a) * deep]; });
  w.net([shield(0.3, 0.3, -0.74, 0.34), shield(0.55, 0.46, -0.72, 0.42), shield(0.86, 0.56, -0.7, 0.36), shield(0.98, 0.58, -0.68, 0.32)], YELLOW, 1, false);
  w.lump([0, 0.55, 0.78], [0.64, 0.27, 0.44], YELLOW, 0.72, fine ? 16 : 10, 6);
  w.lump([0, 0.3, -0.05], [0.52, 0.035, 0.72], BLACK, 0.9, 10, 3);
  w.joint = 1;
  // A canopy of black canvas over a frame of tubes.
  const arch = (z: number, half: number, top: number): V[] => Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * 2 - 1; return [u * half, top - 0.1 * Math.abs(u) ** 3, z]; });
  w.net([arch(-0.84, 0.54, 1.62), arch(-0.6, 0.6, 1.72), arch(0.5, 0.63, 1.74), arch(1.02, 0.61, 1.64), arch(1.16, 0.6, 1.2), arch(1.2, 0.6, 0.82)], BLACK, 1.5, false);
  for (const e of [-1, 1]) {
    w.tube([[e * 0.55, 0.96, -0.72], [e * 0.52, 1.54, -0.82]], 0.02, YELLOW, 5); w.tube([[e * 0.6, 0.8, 0.42], [e * 0.6, 1.64, 0.38]], 0.018, BLACK, 5);
    w.tube([[e * 0.56, 0.98, -0.84], [e * 0.72, 1.16, -0.86]], 0.01, BLACK, 4); w.lump([e * 0.74, 1.2, -0.86], [0.05, 0.07, 0.02], BLACK, 0.5, 8, 4);
  }
  w.lump([0, 0.66, 0.62], [0.55, 0.05, 0.24], BLACK, 0.8, 10, 4); w.lump([0, 0.96, 0.9], [0.55, 0.26, 0.05], BLACK, 0.8, 10, 4);
  w.lump([0, 0.62, -0.18], [0.24, 0.05, 0.17], BLACK, 0.7, 10, 4); w.tube([[-0.3, 0.98, -0.6], [0, 0.94, -0.66], [0.3, 0.98, -0.6]], 0.016, BLACK, 5);
  sitter(w, 0, -0.14, SHIRT, fine ? 10 : 6, true); if (fine) { sitter(w, -0.28, 0.66, CLOTH, 9); sitter(w, 0.28, 0.68, YELLOW, 9); }
  w.lump([0, 0.42, NOSE[2]], [0.09, 0.05, 0.3], YELLOW, 0.4, 8, 4);
  w.joint = 4; w.net([[[-0.17, 0.52, 1.235], [0.17, 0.52, 1.235]], [[-0.17, 0.41, 1.235], [0.17, 0.41, 1.235]]], SHIRT, 1, false);
  w.joint = 2; for (const e of [-1, 1]) wheel(w, e * 0.55, TAIL, 0.22, 0.12, fine ? 16 : 8);
  w.joint = 3; wheel(w, 0.0001, NOSE, 0.22, 0.12, fine ? 16 : 8);
};

/** What is written on the back of a danfo. Each has one, and keeps it. */
export const SAYINGS = ['NO FOOD FOR LAZY MAN', 'GOD’S TIME IS THE BEST', 'NO CONDITION IS PERMANENT', 'EKO O NI BAJE', 'LIFE NA TURN BY TURN', 'E GO BETTER', 'NAIJA NO DEY CARRY LAST', 'HORN BEFORE OVERTAKING'];
const words = { value: null as THREE.CanvasTexture | null };
export function sayings() {
  if (words.value) return;
  const c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = 1024; c.height = 512;
  g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 50px "Overpass Variable", sans-serif';
  SAYINGS.forEach((s, i) => g.fillText(s, 512, i * 64 + 34, 990));
  words.value = new THREE.CanvasTexture(c); words.value.anisotropy = 4;
}

const VERTEX = [`${DRIFT} attribute float part; attribute vec2 hub; attribute vec3 go; attribute vec4 feel; varying vec3 vAt, vRide, vHow; varying float vPart; flat varying float vWho; varying float vTurn;`, /* glsl */ `
  vAt = position; vPart = part; vHow = vec3(go.xy, step(.5, abs(go.z - 4. * floor((go.z + 2.) / 4.)))); vWho = floor(feel.w * .25 + .5); vTurn = feel.w - 4. * vWho;
  if (part > 1.5 && part < 3.5) {
    float a = -go.x / hub.x, c = cos(a), s = sin(a); vec2 q = position.yz - hub; transformed.yz = hub + vec2(q.x * c - q.y * s, q.x * s + q.y * c);
    if (part > 2.5) { vec2 o = vec2(abs(position.x) < .3 ? 0. : sign(position.x) * .76, hub.y), w = transformed.xz - o; float k = cos(feel.z), m = sin(feel.z); transformed.xz = o + vec2(w.x * k - w.y * m, w.x * m + w.y * k); }
  } else { transformed.y += (position.z * feel.x - position.x * feel.y) * smoothstep(.15, .5, position.y); transformed.x += feel.y * (position.y - .4); }
  vRide = position - (inverse(modelMatrix * instanceMatrix) * vec4(cameraPosition, 1.)).xyz; ${DRIFTED}`] as [string, string];
const HEAD = 'varying vec3 vAt, vRide, vHow; varying float vPart; flat varying float vWho; varying float vTurn; uniform float uKeke; uniform sampler2D uWords;\nfloat in_(float x, float a, float b) { float w = max(fwidth(x), .002); return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }';
const PAINT = /* glsl */ `
  float sRough = .5, sMetal = 0., away = length(vViewPosition); vec3 sGlow = vec3(0.), c = vColor.rgb, p = vAt; float who = fract(vWho * .6180339), pane = 0.;
  vec3 V = normalize((vec4(vViewPosition, 0.) * viewMatrix).xyz), N = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); if (dot(N, V) < 0.) N = -N;
  if (vPart < .5) {
    float grime = vnoise(p.zy * 3. + who * 40.), low = 1. - smoothstep(.35, .95, p.y); sRough = .42 + .3 * grime;
    c *= .86 + .2 * vnoise(p.zy * 1.3 + who * 9.); c = mix(c, vec3(.13, .09, .055), low * (.18 + .4 * grime));
    // Knocks and rust, on the older ones more.
    float rust = smoothstep(.7 - .12 * who, .78, vnoise(p.zy * 6. + p.x * 2. + who * 90.)) * step(.35, who); c = mix(c, vec3(.16, .065, .03), rust * .75 * (1. - smoothstep(1., 1.5, p.y)));
    if (uKeke < .5) {
      float side = step(.8, abs(p.x)) * in_(p.z, -2.02, 2.12), face = 1. - smoothstep(-1.7, -1.6, p.z), tail = smoothstep(2.0, 2.1, p.z);
      // The two black stripes run around all of it.
      float stripe = max(in_(p.y, .74, .83), in_(p.y, .88, .97)) * (1. - .9 * face * step(abs(p.x), .52)); c = mix(c, vec3(.012), stripe);
      float glass = side * in_(p.y, 1.12, 1.66) * (1. - face) * (1. - max(in_(p.z, -.62, -.54), max(in_(p.z, .5, .58), in_(p.z, 1.62, 2.4))));
      glass = max(glass, side * in_(p.y, 1.12, 1.62) * in_(p.z, -1.55 - (p.y - 1.62) * .6, -1.42)); // the quarter light
      glass = max(glass, face * in_(p.y, 1.13, 1.76) * in_(p.x, -.74, .74)); glass = max(glass, tail * in_(p.y, 1.14, 1.6) * in_(p.x, -.66, .66)); pane = glass;
      // The seams of the doors, and where the letters go: below the back window.
      float seam = side * max(max(in_(p.z, -.605, -.595), in_(p.z, .555, .565)), in_(p.z, -1.42, -1.41)) * in_(p.y, .4, 1.75); c *= 1. - .75 * seam * (1. - smoothstep(12., 30., away));
      if (tail > .5 && p.y > .98 && p.y < 1.12) { float row = mod(vWho, 8.); vec2 u = vec2(.5 + p.x / 1.45, 1. - (row + 1. - (p.y - .985) / .13) / 8.); c = mix(c, vec3(.012), step(abs(u.x - .5), .5) * texture2D(uWords, u).r); }
      float nose = step(p.z, -2.12), rear = step(2.1, p.z);
      float lamp = nose * (1. - smoothstep(.095, .105, length(vec2(abs(p.x) - .6, p.y - .78)))), ring = nose * (1. - smoothstep(.12, .13, length(vec2(abs(p.x) - .6, p.y - .78)))), red = rear * in_(abs(p.x), .68, .79) * in_(p.y, .72, .98), amber = rear * in_(abs(p.x), .68, .79) * in_(p.y, .9, .98);
      c = mix(c, vec3(.03), ring); c = mix(c, vec3(.7, .72, .7), lamp); c = mix(c, vec3(.3, .012, .01), red); c = mix(c, vec3(.55, .2, .01), amber); sRough = mix(sRough, .15, max(ring, red));
      sGlow += vec3(1., .86, .6) * lamp * vHow.z * (.6 + uNight * 5.) + vec3(1., .03, .01) * red * (1. - amber) * (vHow.z * (.08 + uNight * .8) + vHow.y * 3.);
      sGlow += vec3(3., .9, .04) * step(.5, vTurn * sign(p.x)) * max(amber, ring * (1. - lamp)) * step(.45, fract(uTime * 1.4 + who));
      float grille = nose * in_(abs(p.x), -.1, .38) * in_(p.y, .6, .68); c = mix(c, vec3(.02), grille * step(.4, fract(p.x * 18.)));
    } else {
      float nose = step(p.z, -.95), lamp = nose * (1. - smoothstep(.085, .095, length(vec2(p.x, p.y - .7)))), red = step(1.1, p.z) * in_(abs(p.x), .42, .54) * in_(p.y, .58, .68);
      c = mix(c, vec3(.012), in_(p.y, .8, .84) * .9); c = mix(c, vec3(.72), lamp); c = mix(c, vec3(.3, .012, .01), red);
      sGlow += vec3(1., .88, .62) * lamp * vHow.z * (.6 + uNight * 5.) + vec3(1., .03, .01) * red * (vHow.z * (.08 + uNight * .8) + vHow.y * 3.);
    }
  } else if (vPart > 3.5) { float u = p.x * 24., ink = step(.3, h21(vec2(floor(u * 2.), floor(p.y * 90.) + vWho))) * in_(abs(p.x), -.1, .14); c = mix(vec3(.72, .73, .7), vec3(.02, .05, .2), ink * (1. - smoothstep(4., 9., away))); }
  else sRough = .7;
  if (pane > .01) {
    // Behind the glass: rows of heads, close together, against the light of the far windows.
    vec3 d = normalize(vRide), o = p; float t = (sign(d.x) * .8 - o.x) / (abs(d.x) < .001 ? .001 : d.x); vec3 far = o + d * min(abs(t), 6.); vec3 in3 = vec3(.012) + vec3(.09, .1, .11) * in_(far.y, 1.15, 1.6) * step(.3, abs(d.x)) * (.3 + .7 * (1. - uNight));
    for (int i = 0; i < 3; i++) { float x = float(i - 1) * -.5 * sign(d.x), k = (x - o.x) / (abs(d.x) < .001 ? .001 : d.x); if (k < 0.) continue; vec3 q = o + d * k; if (q.z < -1.4 || q.z > 1.9) continue; float seat = floor(q.z / .78), f = (fract(q.z / .78) - .5) * .78, r = h21(vec2(seat, float(i) + who * 50.));
      if (r > .8 && q.z > -1.) continue; float up = q.y - 1.36 - .06 * r; if (length(vec2(f, up * .82)) < .105) { in3 = mix(vec3(.05, .028, .018), vec3(.012), step(.04, up)); break; } if (up < -.08 && abs(f) < .2) { in3 = .16 * vec3(fract(r * 7.), fract(r * 13.), fract(r * 29.)) + .01; break; } }
    float fres = mix(.05, 1., pow(1. - clamp(dot(N, V), 0., 1.), 5.)); c = mix(c, in3 * .6, pane); sRough = mix(sRough, .08, pane); sGlow += pane * (in3 * .5 * (1. - fres) + mirrored(reflect(-V, N), 3., 1.) * fres * .8 + uNight * vec3(.05, .035, .015) * vHow.z);
  }
  diffuseColor.rgb = c;`;

const look = (keke: boolean) => patch(moving(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, envMapIntensity: 0.8 })), 'naija', VERTEX, [HEAD, PAINT, ''], undefined, { uKeke: { value: keke ? 1 : 0 }, uWords: words, ...back });
export function rides(): Record<'danfo' | 'keke', Ride> {
  sayings();
  const three = (make: (fine: boolean) => (w: Sewing) => void, hubs: V[]): Ride['shapes'] => { const far = sew(make(false), hubs); return [sew(make(true), hubs), far, far.clone()]; };
  return { danfo: { shapes: three(danfo, [REAR, FRONT]), look: look(false), roof: [1.95, 0] }, keke: { shapes: three(keke, [TAIL, NOSE]), look: look(true), roof: [1.74, 0] } };
}
