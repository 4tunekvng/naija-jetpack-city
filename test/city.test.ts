import { expect, it } from 'vitest';
import { readCities } from '../src/city';
import { landmarksNear } from '../src/landmarks';
import { CITIES, FOLDERS, HOME, READY, SOON, stopsOf } from '../src/places';

const HELD = ['lagos', 'abuja', 'ibadan', 'port-harcourt', 'kano', 'benin', 'enugu', 'calabar'];

it('starts in Lagos and keeps the menu to the cities of Nigeria', () => {
  expect(HOME).toBe(FOLDERS.get('lagos')!.start);
  expect(READY[0]).toBe(HOME);
  const menu = [...READY, ...SOON];
  expect(menu.every((c) => c.cc === 'ng')).toBe(true);
  for (const slug of HELD) expect(menu, slug).toContain(FOLDERS.get(slug)!.start);
  expect(new Set(CITIES).size).toBe(CITIES.length);
  expect(CITIES.slice(0, menu.length)).toEqual(menu);
});

it('keeps the cities of the original in the search, off the menu', () => {
  const city = FOLDERS.get('steamboat-springs')!, detroit = FOLDERS.get('detroit')!;
  expect(CITIES).toContain(city.start);
  expect(CITIES.filter((c) => c.name === 'Detroit')).toEqual([detroit.start]);
  expect(stopsOf(detroit.start)).toBe(detroit.stops);
  expect(stopsOf(city.start).slice(15).every((s) => s.everyday)).toBe(true);
});

it('names every hand-built model of Lagos in the list of sights', async () => {
  const marks = (await import('../cities/lagos/landmarks')).default, names = FOLDERS.get('lagos')!.stops.map((s) => s.name);
  expect(marks.length).toBeGreaterThanOrEqual(6);
  for (const m of marks) expect(names, m.name).toContain(m.name);
});

it('stands on the deck of the Lekki-Ikoyi bridge, not on the shore below it', () => {
  const lagos = FOLDERS.get('lagos')!, deck = lagos.stops.filter((s) => s.top).map((s) => s.name);
  expect(deck).toEqual(['Lekki-Ikoyi Link Bridge']);
  expect(stopsOf(lagos.start).find((s) => s.name === deck[0])).toMatchObject({ exact: true, top: true });
});

it('catches a slug already on the menu and a misplaced sight before showing a ride', () => {
  const city = FOLDERS.get('detroit')!;
  expect(() => readCities([HOME], { 'lagos/city.ts': { default: city } })).toThrow(/already in use/);
  const stops = [{ ...city.stops[0], lat: city.start.lat + 2 }];
  expect(() => readCities([], { 'detroit/city.ts': { default: { ...city, stops } } })).toThrow(/Campus Martius.*km away/);
});

it('loads the Detroit models only on a nearby ride', async () => {
  const { lat, lon } = FOLDERS.get('detroit')!.start;
  const names = async (a: number, b: number) => (await landmarksNear(a, b, 10000)).map(({ mark }) => mark.name);
  expect(await names(lat, lon)).toContain('Fox Theatre');
  expect(await names(HOME.lat, HOME.lon)).not.toContain('Fox Theatre');
}, 20000);
