import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryProvider, queryClient } from '@/providers/QueryProvider';
import { queryKeys } from '@/hooks/useMenu';
import { Storefront } from '@/storefront/Storefront';
import { categories, settings } from './data';
import '@fontsource/rakkas/arabic-400.css';
import '@fontsource/rakkas/latin-400.css';
import '@fontsource/mada/arabic-400.css';
import '@fontsource/mada/arabic-600.css';
import '@fontsource/mada/arabic-700.css';
import '@fontsource/mada/latin-400.css';
import '@fontsource/mada/latin-700.css';
import '@fontsource/mada/latin-800.css';
import './demo.css';

// Data ships with the page, so the menu is on screen at first render.
queryClient.setQueryData(queryKeys.settings, settings);
queryClient.setQueryData(queryKeys.categories, categories);

function DemoBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <aside className="demo-bar" aria-label="عن هذا الديمو">
      <p>منيو تجريبي. بدك زيه لمحلك؟</p>
      <a href="https://ig.me/m/menuhoon" target="_blank" rel="noopener noreferrer">راسلنا</a>
      <button type="button" onClick={() => setOpen(false)} aria-label="إخفاء">✕</button>
    </aside>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/menu/:slug" element={<Storefront />} />
          <Route path="*" element={<Storefront />} />
        </Routes>
        <DemoBar />
      </BrowserRouter>
    </QueryProvider>
  </StrictMode>,
);
