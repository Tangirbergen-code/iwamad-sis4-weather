// Part C – Storage. One recent-searches list for every screen (the Week 4 Context pattern).
// Loaded once when the app starts; written to AsyncStorage inside add and remove.
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearches = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearches | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);
  // The latest list, so add/remove can stay the same functions between renders.
  const listRef = useRef<string[]>([]);
  // Until the stored list is loaded we must not write, or we would overwrite it.
  const loadedRef = useRef(false);

  const update = useCallback((next: string[]) => {
    listRef.current = next;
    setRecent(next);
    if (loadedRef.current) saveRecent(next);
  }, []);

  // Load once. A deep link can open the weather screen and call add() before the
  // load finishes - those cities are put on top of the stored list, not lost.
  useEffect(() => {
    let cancelled = false;
    loadRecent().then((stored) => {
      if (cancelled) return;
      let merged = stored;
      for (const city of [...listRef.current].reverse()) merged = addRecent(merged, city);
      loadedRef.current = true;
      update(merged);
    });
    return () => {
      cancelled = true;
    };
  }, [update]);

  const add = useCallback((city: string) => update(addRecent(listRef.current, city)), [update]);
  const remove = useCallback((city: string) => update(removeRecent(listRef.current, city)), [update]);

  const value = useMemo(() => ({ recent, add, remove }), [recent, add, remove]);

  return <RecentSearchesContext.Provider value={value}>{children}</RecentSearchesContext.Provider>;
}

export function useRecentSearches(): RecentSearches {
  const value = useContext(RecentSearchesContext);
  if (!value) throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  return value;
}
