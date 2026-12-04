// A seeded generator (mulberry32) so one seed always builds the same Reach.
// Staged screenshots are the same frame every time because the map never changes
// for a given seed.
export function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** A value in [min, max). */
export function range(random, min, max) {
  return min + random() * (max - min);
}

/** One entry from an array, picked at random. */
export function pick(random, array) {
  return array[Math.floor(random() * array.length)];
}
