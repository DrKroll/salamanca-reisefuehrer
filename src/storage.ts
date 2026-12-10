import { useCallback, useEffect, useState } from 'react';

export const STORAGE_KEYS = {
  visited: 'salamanca:v1:besucht',
  bookmarked: 'salamanca:v1:gemerkt',
} as const;

/** Liest ein String-Array sicher aus dem localStorage (privater Modus, volle Quota, kaputtes JSON …). */
export function readIdSet(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function writeIdSet(key: string, ids: string[]): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}

/** Persistente ID-Menge mit Fallback auf reinen In-Memory-Zustand. */
export function usePersistentIdSet(key: string) {
  const [ids, setIds] = useState<string[]>(() => readIdSet(key));

  useEffect(() => {
    writeIdSet(key, ids);
  }, [key, ids]);

  const toggle = useCallback((id: string) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const reset = useCallback(() => setIds([]), []);

  return { ids, has: (id: string) => ids.includes(id), toggle, reset };
}
