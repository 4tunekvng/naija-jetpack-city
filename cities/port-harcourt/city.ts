import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Port Harcourt', lat: 4.77862, lon: 7.01158, cc: 'ng', look: 303 },
  stops: [
    { name: 'Corpus Christi Cathedral', kind: 'Church', lat: 4.79711, lon: 7.00378, look: 36, exact: true, up: 7 },
    { name: 'Isaac Boro Park', kind: 'Park', lat: 4.78697, lon: 7.00405, look: 49, exact: true, up: 1 },
    { name: 'Port Harcourt Mall', kind: 'Market', lat: 4.77462, lon: 7.01369, look: 337, exact: true, up: 4 },
    { name: 'Pleasure Park', kind: 'Park', lat: 4.83544, lon: 7.01282, look: 319, exact: true, up: 1 },
    { name: 'Yakubu Gowon Stadium', kind: 'Stadium', lat: 4.82623, lon: 7.02196, look: 181, exact: true, up: 3 },
    { name: 'Mile 1 Market', kind: 'Market', lat: 4.79242, lon: 6.99728, look: 73, exact: true, up: 3 },
    { name: 'Port Harcourt Zoo', kind: 'Zoo', lat: 4.80999, lon: 7.04681, look: 358, exact: true, up: 1 },
    { name: 'Rivers State University', kind: 'Landmark', lat: 4.79565, lon: 6.98044, look: 250, exact: true, up: 4 },
    { name: 'Court of Appeal', kind: 'Landmark', lat: 4.76878, lon: 7.02013, look: 233, exact: true, up: 3 },
    { name: 'Garrison', kind: 'Neighborhood', lat: 4.80955, lon: 7.01503, look: 88, exact: true, up: 1 },
  ],
} satisfies City;
