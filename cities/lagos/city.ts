import type { City } from '../../src/city';

export default {
  state: 'ready',
  author: '4tunekvng',
  start: { name: 'Lagos', lat: 6.45354, lon: 3.38913, cc: 'ng', look: 47 },
  stops: [
    { name: 'National Theatre', kind: 'Stage', lat: 6.47497, lon: 3.37012, look: 335, exact: true, up: 5 },
    { name: 'Lekki-Ikoyi Link Bridge', kind: 'Bridge', lat: 6.44978, lon: 3.45119, look: 82, exact: true, top: true, up: 9 },
    { name: 'Tafawa Balewa Square', kind: 'Square', lat: 6.44649, lon: 3.40202, look: 135, exact: true, up: 6 },
    { name: 'Lagos Central Mosque', kind: 'Mosque', lat: 6.45718, lon: 3.38746, look: 73, exact: true, up: 14 },
    { name: 'Cathedral Church of Christ', kind: 'Church', lat: 6.45037, lon: 3.39056, look: 323, exact: true, up: 12 },
    { name: 'NECOM House', kind: 'Tower', lat: 6.44741, lon: 3.39899, look: 235, exact: true, up: 20 },
    { name: 'Tinubu Square', kind: 'Square', lat: 6.45354, lon: 3.38913, look: 47, exact: true, up: 3 },
    { name: 'Freedom Park', kind: 'Park', lat: 6.44853, lon: 3.3959, look: 63, exact: true, up: 1 },
    { name: 'Balogun Market', kind: 'Market', lat: 6.45564, lon: 3.38687, look: 243, exact: true, up: 2 },
    { name: 'Marina Station', kind: 'Landmark', lat: 6.45272, lon: 3.36981, look: 234, exact: true, up: 3 },
    { name: 'Eko Hotel', kind: 'Landmark', lat: 6.42616, lon: 3.4291, look: 73, exact: true, up: 8 },
    { name: 'Nike Art Gallery', kind: 'Museum', lat: 6.43187, lon: 3.48225, look: 230, exact: true, up: 5 },
    { name: 'Makoko', kind: 'Neighborhood', lat: 6.49274, lon: 3.39001, look: 62, exact: true, up: 1 },
    { name: 'Teslim Balogun Stadium', kind: 'Stadium', lat: 6.49816, lon: 3.36015, look: 18, exact: true, up: 3 },
    { name: 'Computer Village', kind: 'Market', lat: 6.59376, lon: 3.33993, look: 268, exact: true, up: 3 },
  ],
} satisfies City;
