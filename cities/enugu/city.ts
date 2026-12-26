import type { City } from '../../src/city';

export default {
  state: 'soon',
  author: '4tunekvng',
  start: { name: 'Enugu', lat: 6.44257, lon: 7.50045, cc: 'ng', look: 97 },
  stops: [
    { name: 'Okpara Square', kind: 'Square', lat: 6.44188, lon: 7.51827, look: 143, exact: true, up: 1 },
    { name: 'Nnamdi Azikiwe Stadium', kind: 'Stadium', lat: 6.4444, lon: 7.4978, look: 267, exact: true, up: 3 },
    { name: 'Holy Ghost Cathedral', kind: 'Church', lat: 6.43705, lon: 7.48847, look: 186, exact: true, up: 8 },
    { name: 'Ogbete Main Market', kind: 'Market', lat: 6.4373, lon: 7.48744, look: 273, exact: true, up: 3 },
    { name: 'Museum of National Unity', kind: 'Museum', lat: 6.46128, lon: 7.50841, look: 39, exact: true, up: 4 },
    { name: 'Polo Park Mall', kind: 'Market', lat: 6.46035, lon: 7.49758, look: 256, exact: true, up: 2 },
    { name: 'Hotel Presidential', kind: 'Landmark', lat: 6.44076, lon: 7.51268, look: 338, exact: true, up: 9 },
    { name: 'Nike Lake', kind: 'Water', lat: 6.5106, lon: 7.50831, look: 138, exact: true, up: 1 },
    { name: 'Wesley Cathedral', kind: 'Church', lat: 6.42259, lon: 7.49345, look: 90, exact: true, up: 6 },
    { name: 'University of Nigeria, Enugu Campus', kind: 'Landmark', lat: 6.42589, lon: 7.50582, look: 120, up: 3 },
  ],
} satisfies City;
