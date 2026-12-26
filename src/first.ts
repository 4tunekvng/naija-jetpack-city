// The very first thing that runs, before the page builds its bicycle and its trees: that takes half a second in which the map can already be on its way.
import { begin } from './crew';
import { stuck } from './machine';
import { HOME, readHash } from './places';

const place = readHash(location.hash) ?? HOME;
if (!stuck) {
  begin(place);
}
