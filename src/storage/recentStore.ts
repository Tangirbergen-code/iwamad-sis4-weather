// Part C – Storage. Reads and writes the list in AsyncStorage (localStorage on the web).
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    // Damaged or foreign data → start with an empty list instead of crashing.
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Storage full or unavailable: the list still works for this session.
  }
}
