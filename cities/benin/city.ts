import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Benin City', lat: 6.335, lon: 5.6225, cc: 'ng', look: 237 },
  stops: [
    { name: "King's Square", kind: 'Square', lat: 6.33407, lon: 5.62186, look: 25, exact: true, up: 1 },
    { name: 'Holy Aruosa Cathedral', kind: 'Church', lat: 6.33642, lon: 5.62755, look: 298, exact: true, up: 6 },
    { name: 'Holy Cross Cathedral', kind: 'Church', lat: 6.34062, lon: 5.62574, look: 329, exact: true, up: 7 },
    { name: 'Benin City National Museum', kind: 'Museum', lat: 6.3327, lon: 5.62151, look: 70, exact: true, up: 4 },
    { name: 'Samuel Ogbemudia Stadium', kind: 'Stadium', lat: 6.33309, lon: 5.61164, look: 212, exact: true, up: 3 },
    { name: 'Oba Market', kind: 'Market', lat: 6.33542, lon: 5.6204, look: 268, exact: true, up: 3 },
    { name: 'University of Benin', kind: 'Landmark', lat: 6.33215, lon: 5.60145, look: 323, exact: true, up: 1 },
    { name: 'Kada Plaza', kind: 'Market', lat: 6.31436, lon: 5.62751, look: 48, exact: true, up: 4 },
    { name: 'Uselu Motor Park', kind: 'Landmark', lat: 6.3678, lon: 5.61688, look: 51, exact: true, up: 2 },
    { name: 'Teaching Hospital', kind: 'Landmark', lat: 6.31317, lon: 5.62635, look: 322, exact: true, up: 2 },
  ],
} satisfies City;
