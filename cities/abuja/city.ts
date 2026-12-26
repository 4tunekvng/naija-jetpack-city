import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Abuja', lat: 9.05864, lon: 7.49717, cc: 'ng', look: 311 },
  stops: [
    { name: 'National Mosque', kind: 'Mosque', lat: 9.06161, lon: 7.49002, look: 190, exact: true, up: 7 },
    { name: 'National Christian Centre', kind: 'Church', lat: 9.05065, lon: 7.49426, look: 59, exact: true, up: 6 },
    { name: 'Millennium Tower', kind: 'Tower', lat: 9.05443, lon: 7.49143, look: 46, exact: true, up: 15 },
    { name: 'Eagle Square', kind: 'Square', lat: 9.06218, lon: 7.50007, look: 193, exact: true, up: 1 },
    { name: 'Millennium Park', kind: 'Park', lat: 9.06754, lon: 7.50025, look: 347, exact: true, up: 1 },
    { name: 'Aso Rock', kind: 'Viewpoint', lat: 9.07062, lon: 7.54369, look: 308, exact: true, up: 5 },
    { name: 'Moshood Abiola Stadium', kind: 'Stadium', lat: 9.04169, lon: 7.45462, look: 201, exact: true, up: 2 },
    { name: 'Jabi Lake Mall', kind: 'Landmark', lat: 9.07671, lon: 7.42659, look: 259, exact: true, up: 3 },
    { name: 'Wuse Market', kind: 'Market', lat: 9.06695, lon: 7.46523, look: 23, exact: true, up: 2 },
    { name: 'Wonderland', kind: 'Park', lat: 9.0586, lon: 7.39179, look: 313, exact: true, up: 2 },
  ],
} satisfies City;
