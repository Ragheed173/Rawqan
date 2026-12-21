import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MessageCircle, X } from 'lucide-react';
import { QueryProvider, queryClient } from '@/providers/QueryProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { queryKeys } from '@/hooks/useMenu';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/shared/ScrollToTop';
import { Hero } from '@/components/landing/Hero';
import { FeaturedDishes } from '@/components/landing/FeaturedDishes';
import MenuPage from '@/pages/MenuPage';
import DishDetailPage from '@/pages/DishDetailPage';
import { Seo } from '@/components/shared/Seo';
import { categories, settings } from './data';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-700.css';
import '@/index.css';
import './demo.css';

// Data ships with the page, so the menu is on screen at first render.
queryClient.setQueryData(queryKeys.settings, settings);
queryClient.setQueryData(queryKeys.categories, categories);

const DM = 'https://ig.me/m/menuhoon';

function DemoBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <aside
      aria-label="عن هذا الديمو"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl bg-[#1B1B1B] py-3 pl-2 pr-4 text-white shadow-card"
    >
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <strong className="block font-semibold">منيو تجريبي</strong>
        <span className="text-white/70">بدك واحد لمحلك؟</span>
      </p>
      <a
        href={DM}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-[#111]"
      >
        <MessageCircle className="h-4 w-4" /> راسلنا
      </a>
      <button onClick={() => setOpen(false)} aria-label="إخفاء" className="grid h-11 w-9 shrink-0 place-items-center text-white/60">
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}

/** The site header is white until scroll, so light pages need a dark strip behind it. */
function DishPage() {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-16 bg-secondary md:h-20" aria-hidden="true" />
      <DishDetailPage />
    </>
  );
}

function Home() {
  return (
    <>
      <Seo />
      <Hero settings={settings} />
      <FeaturedDishes currency="ILS" />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main" className="flex-1">
              <Routes>
                <Route index element={<Home />} />
                <Route path="menu" element={<MenuPage />} />
                <Route path="menu/:slug" element={<DishPage />} />
                <Route path="*" element={<Navigate to="/menu" replace />} />
              </Routes>
            </main>
            <Footer />
            <div className="h-24 bg-secondary" aria-hidden="true" />
          </div>
          <DemoBar />
        </BrowserRouter>
      </QueryProvider>
    </ThemeProvider>
  </StrictMode>,
);
