import { describe, expect, it } from 'vitest';

import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it.each([
    [0, 'Clear'],
    [2, 'Partly cloudy'],
    [3, 'Cloudy'],
    [48, 'Fog'],
    [53, 'Drizzle'],
    [63, 'Rain'],
    [81, 'Rain'],
    [75, 'Snow'],
    [86, 'Snow'],
    [96, 'Thunderstorm'],
  ])('code %i is %s', (code, word) => {
    expect(describeWeather(code)).toBe(word);
  });

  it('gives Unknown for a code that is not in the table', () => {
    expect(describeWeather(4)).toBe('Unknown');
    expect(describeWeather(100)).toBe('Unknown');
  });
});
