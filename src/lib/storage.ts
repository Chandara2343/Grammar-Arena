import type { Store } from "../types";

export const KEY = "grammar-arena-v1";

export const DEFAULT_STORE: Store = {
  mistakes: [], bestStreak: 0, bestXp: 0, totalXp: 0, badges: [],
  sound: true, goal: 100, dayXp: 0, day: "", streakDays: 0, lastDay: "",
};

export const dayString = (offsetDays = 0) => new Date(Date.now() + offsetDays * 864e5).toISOString().slice(0, 10);

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.mistakes)) return { ...DEFAULT_STORE, ...s };
    }
  } catch { /* ignore */ }
  return DEFAULT_STORE;
}

export function persistStore(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}
