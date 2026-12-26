import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Calabar', lat: 4.95884, lon: 8.32025, cc: 'ng', look: 185 },
  stops: [
    { name: 'Marina Beach Jetty', kind: 'Water', lat: 4.96292, lon: 8.31536, look: 17, exact: true, up: 1 },
    { name: 'Calabar Museum', kind: 'Museum', lat: 4.96781, lon: 8.32099, look: 164, exact: true, up: 5 },
    { name: 'Sacred Heart Cathedral', kind: 'Church', lat: 4.95707, lon: 8.31746, look: 50, exact: true, up: 8 },
    { name: 'Millennium Park', kind: 'Park', lat: 4.96482, lon: 8.32579, look: 254, exact: true, up: 1 },
    { name: 'UJ Esuene Stadium', kind: 'Stadium', lat: 4.96632, lon: 8.32566, look: 35, exact: true, up: 2 },
    { name: 'Watt Market', kind: 'Market', lat: 4.95778, lon: 8.32015, look: 2, exact: true, up: 2 },
    { name: 'Calabar Mall', kind: 'Market', lat: 4.9595, lon: 8.32633, look: 12, exact: true, up: 2 },
    { name: 'Tinapa', kind: 'Landmark', lat: 5.04763, lon: 8.31506, look: 69, exact: true, up: 3 },
    { name: 'Holy Trinity Cathedral', kind: 'Church', lat: 4.96097, lon: 8.32303, look: 231, exact: true, up: 6 },
    { name: 'University of Calabar', kind: 'Landmark', lat: 4.95223, lon: 8.34513, look: 211, exact: true, up: 1 },
  ],
} satisfies City;
