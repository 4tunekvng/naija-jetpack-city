import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Kano', lat: 11.99792, lon: 8.51927, cc: 'ng', look: 212 },
  stops: [
    { name: 'Kano Central Mosque', kind: 'Mosque', lat: 11.99565, lon: 8.5174, look: 160, exact: true, up: 9 },
    { name: 'Dala Hill', kind: 'Viewpoint', lat: 12.00899, lon: 8.50543, look: 78, exact: true, up: 7 },
    { name: "Emir's Palace", kind: 'Palace', lat: 11.98972, lon: 8.52279, look: 303, exact: true, up: 3 },
    { name: 'Kofar Mata Road', kind: 'Street', lat: 11.99787, lon: 8.52145, look: 71, exact: true, up: 1 },
    { name: 'Kurmi Market', kind: 'Market', lat: 11.99979, lon: 8.51483, look: 348, exact: true, up: 2 },
    { name: 'Sani Abacha Stadium', kind: 'Stadium', lat: 11.99958, lon: 8.52776, look: 86, exact: true, up: 3 },
    { name: 'Ado Bayero Mall', kind: 'Market', lat: 11.97967, lon: 8.53509, look: 212, exact: true, up: 2 },
    { name: 'Kano Zoological Garden', kind: 'Zoo', lat: 11.96864, lon: 8.52171, look: 102, exact: true, up: 1 },
    { name: 'Kano Pillars Stadium', kind: 'Stadium', lat: 12.01488, lon: 8.54365, look: 314, exact: true, up: 3 },
    { name: 'Attahiru Jega Stadium', kind: 'Stadium', lat: 11.96601, lon: 8.42983, look: 226, exact: true, up: 3 },
  ],
} satisfies City;
