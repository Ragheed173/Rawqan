import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import autoprefixer from 'autoprefixer';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import { defineConfig, type Plugin } from 'vite';
import base from '../tailwind.config';
import { categories } from './data';

/**
 * Public MenuHoon demo: the real storefront UI with bundled data and no API,
 * so it never waits for a sleeping server. Build: npm run build:demo -w frontend
 */
const here = __dirname;
const src = path.resolve(here, '../src');
const outDir = path.resolve(here, '../demo-dist');

/** Real files for every route, so deep links work on any static host without rewrites. */
function staticRoutes(): Plugin {
  return {
    name: 'static-routes',
    closeBundle() {
      const index = path.join(outDir, 'index.html');
      const routes = ['menu', ...categories.flatMap((c) => (c.items ?? []).map((i) => `menu/${i.slug}`))];
      for (const r of routes) {
        mkdirSync(path.join(outDir, r), { recursive: true });
        copyFileSync(index, path.join(outDir, r, 'index.html'));
      }
      copyFileSync(index, path.join(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  root: here,
  publicDir: path.join(here, 'public'),
  plugins: [react(), staticRoutes()],
  resolve: {
    alias: [
      { find: '@/services/menu.service', replacement: path.join(here, 'menu.service.ts') },
      { find: '@/services/settings.service', replacement: path.join(here, 'settings.service.ts') },
      { find: '@/components/shared/Seo', replacement: path.join(here, 'Seo.tsx') },
      { find: '@/lib/utils', replacement: path.join(here, 'utils.ts') },
      { find: '@', replacement: src },
    ],
  },
  css: {
    postcss: {
      plugins: [
        tailwindcss({ ...base, content: [`${src}/**/*.{ts,tsx}`, `${here}/*.{ts,tsx,html}`] }),
        autoprefixer(),
      ],
    },
  },
  build: { target: 'es2020', outDir, emptyOutDir: true },
});
