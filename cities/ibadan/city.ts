import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Ibadan', lat: 7.38766, lon: 3.87964, cc: 'ng', look: 298 },
  stops: [
    { name: 'Cocoa House', kind: 'Tower', lat: 7.38796, lon: 3.87765, look: 86, exact: true, up: 16 },
    { name: 'Mapo Hall', kind: 'Landmark', lat: 7.37618, lon: 3.89629, look: 108, exact: true, up: 4 },
    { name: 'Agodi Gardens', kind: 'Park', lat: 7.40793, lon: 3.89872, look: 109, exact: true, up: 1 },
    { name: 'University of Ibadan', kind: 'Landmark', lat: 7.447, lon: 3.89312, look: 69, exact: true, up: 4 },
    { name: 'Obafemi Awolowo Stadium', kind: 'Stadium', lat: 7.36736, lon: 3.87554, look: 225, exact: true, up: 3 },
    { name: 'Premier Hill', kind: 'Viewpoint', lat: 7.40824, lon: 3.89588, look: 238, exact: true, up: 5 },
    { name: 'Bodija Central Mosque', kind: 'Mosque', lat: 7.41781, lon: 3.9021, look: 186, exact: true, up: 9 },
    { name: 'Palms Mall', kind: 'Market', lat: 7.36331, lon: 3.86487, look: 37, exact: true, up: 3 },
    { name: 'University Zoo', kind: 'Zoo', lat: 7.44375, lon: 3.89442, look: 158, exact: true, up: 1 },
    { name: 'State Secretariat', kind: 'Landmark', lat: 7.40859, lon: 3.91042, look: 19, exact: true, up: 3 },
  ],
} satisfies City;
