import { describe, expect, it } from 'vitest';

import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the new city first', () => {
    expect(addRecent(['Oslo'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });

  it('keeps no duplicates, ignoring case, and moves the city to the top', () => {
    expect(addRecent(['Oslo', 'Almaty', 'Kyoto'], 'almaty')).toEqual(['almaty', 'Oslo', 'Kyoto']);
  });

  it('keeps at most five cities, dropping the oldest', () => {
    const five = ['E', 'D', 'C', 'B', 'A'];
    expect(addRecent(five, 'F')).toEqual(['F', 'E', 'D', 'C', 'B']);
  });

  it('does not change the list it was given', () => {
    const list = ['Oslo'];
    addRecent(list, 'Almaty');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes the city, ignoring case, and keeps the order', () => {
    expect(removeRecent(['Almaty', 'Oslo', 'Kyoto'], 'oslo')).toEqual(['Almaty', 'Kyoto']);
  });

  it('returns the same cities when the city is not in the list', () => {
    expect(removeRecent(['Almaty'], 'Paris')).toEqual(['Almaty']);
  });
});
