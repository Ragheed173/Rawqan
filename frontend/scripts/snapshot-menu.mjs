// Saves a copy of the public menu inside the site, so it opens at once even
// while the API server is asleep. Writes only when the menu actually changed.
import { readFile, writeFile } from 'node:fs/promises';

const API = process.env.MENU_API ?? 'https://rawaqan-api.onrender.com/api';
const FILE = new URL('../src/data/menu-snapshot.json', import.meta.url);
// These change on their own (visits, the clock) and are not menu content.
const VOLATILE = new Set(['viewCount', 'createdAt', 'updatedAt', 'isOpen']);

async function get(path) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(90_000) });
      if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
      return (await res.json()).data;
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((r) => setTimeout(r, 15_000));
    }
  }
}

const clean = (value) => JSON.parse(JSON.stringify(value, (key, v) => (VOLATILE.has(key) ? undefined : v)));
const data = clean({ settings: await get('/settings'), categories: await get('/categories') });
// Never replace a good copy with an empty one.
if (!data.categories?.some((c) => c.items?.length)) throw new Error('The API returned an empty menu');

const old = await readFile(FILE, 'utf8').then(JSON.parse, () => null);
if (old && JSON.stringify({ settings: old.settings, categories: old.categories }) === JSON.stringify(data)) {
  console.log('Menu unchanged');
} else {
  await writeFile(FILE, `${JSON.stringify({ at: Date.now(), ...data })}\n`);
  console.log('Menu snapshot updated');
}
