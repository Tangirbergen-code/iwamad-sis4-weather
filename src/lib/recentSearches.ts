// Part C – Storage. The rules of the recent-searches list. Pure: no AsyncStorage, no React.
// Every function returns a NEW array and never changes the one it was given.

export const MAX_RECENT = 5;

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

// Newest first, no duplicates (ignoring case), at most 5.
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (!name) return list;
  const others = list.filter((item) => !same(item, name));
  return [name, ...others].slice(0, MAX_RECENT);
}

// Removes the city (ignoring case); the order of the rest stays the same.
export function removeRecent(list: string[], city: string): string[] {
  return list.filter((item) => !same(item, city.trim()));
}
