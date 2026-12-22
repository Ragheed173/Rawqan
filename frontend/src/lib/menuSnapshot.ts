import type { QueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/hooks/useMenu';

/**
 * The menu must never wait for the API server, which sleeps when idle. Show the
 * last menu this phone saw, or the copy built into the site, and let the live
 * request replace it when it arrives.
 */
const STORAGE_KEY = 'menu-last-seen';
const KEYS = [queryKeys.settings, queryKeys.categories] as const;

// A cold server takes about a minute to answer, so keep asking.
export function keepTrying(client: QueryClient) {
  KEYS.forEach((key) => client.setQueryDefaults(key, { retry: 8, retryDelay: 5000 }));
}

interface Saved {
  at: number;
  settings?: unknown;
  categories?: unknown;
}

function readSaved(): Saved | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Saved | null;
  } catch {
    return null;
  }
}

export async function seedMenu(client: QueryClient) {
  const built = await import('@/data/menu-snapshot.json').then((m) => m.default as Saved).catch(() => null);
  const seen = readSaved();
  const best = seen && (!built || seen.at > built.at) ? seen : built;
  if (best) {
    KEYS.forEach((key) => {
      const data = best[key[0]];
      if (data) // Marked as old, so the live copy is always requested straight away.
      client.setQueryData(key, data, { updatedAt: 1 });
    });
  }

  // Remember live answers for the next visit. "Open now" is left out because it
  // goes out of date on its own.
  client.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'success' || event.action.manual) return;
    if (!KEYS.some((key) => key[0] === event.query.queryKey[0])) return;
    const settings = client.getQueryData<Record<string, unknown>>(queryKeys.settings);
    const categories = client.getQueryData(queryKeys.categories);
    if (!settings || !categories) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ at: Date.now(), settings: { ...settings, isOpen: undefined }, categories }),
      );
    } catch {
      // Private mode or a full disk: the built-in copy still works.
    }
  });
}
