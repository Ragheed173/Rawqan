import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryProvider, queryClient } from '@/providers/QueryProvider';
import { queryKeys } from '@/hooks/useMenu';
import { keepTrying, seedMenu } from '@/lib/menuSnapshot';
import { settingsService } from '@/services/settings.service';
import { menuService } from '@/services/menu.service';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import { initializeErrorMonitoring, installGlobalErrorHandlers } from '@/lib/errorMonitor';
import { registerServiceWorker } from '@/lib/registerSW';
import { App } from '@/App';
// Self-hosted fonts (perf): same-origin, cache-friendly, no render-blocking
// Google Fonts CSS. Only the weights actually used by the UI are shipped.
import '@fontsource/ibm-plex-sans-arabic/arabic-300.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import '@fontsource/ibm-plex-sans-arabic/latin-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-700.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './index.css';

initializeErrorMonitoring();
installGlobalErrorHandlers();
registerServiceWorker();

// sonner is ~32KB and every toast() caller in the app is behind user
// interaction (all in admin flows), so mount the Toaster on first
// interaction only. This keeps sonner — and its toast-height measurements
// (forced reflow) — completely out of the initial trace.
const Toaster = lazy(() => import('sonner').then((m) => ({ default: m.Toaster })));

function DeferredToaster() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const reveal = () => setReady(true);
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'];
    events.forEach((e) => window.addEventListener(e, reveal, { passive: true, once: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, reveal));
    };
  }, []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Toaster
        position="top-center"
        richColors
        toastOptions={{ style: { fontFamily: 'IBM Plex Sans Arabic, sans-serif' } }}
      />
    </Suspense>
  );
}

// Warm the critical queries in parallel with the lazy route chunk (LCP):
// without this, the API fetch only starts after the page chunk finishes loading.
function warmQueries() {
  if (window.location.pathname.startsWith('/admin') || window.location.pathname.startsWith('/pos')) return;
  void queryClient.prefetchQuery({
    queryKey: queryKeys.settings,
    queryFn: settingsService.get,
    staleTime: 5 * 60 * 1000,
  });
  if (window.location.pathname === '/' || window.location.pathname.startsWith('/menu')) {
    void queryClient.prefetchQuery({
      queryKey: queryKeys.categories,
      queryFn: menuService.getCategories,
      staleTime: 60 * 1000,
    });
  }
}

const isMenu = window.location.pathname === '/' || window.location.pathname.startsWith('/menu');
if (isMenu) keepTrying(queryClient);

function render() {
  createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <QueryProvider>
          <BrowserRouter>
            <App />
            <DeferredToaster />
          </BrowserRouter>
        </QueryProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);
}

// The saved menu goes in first, so the page opens with it.
void (isMenu ? seedMenu(queryClient) : Promise.resolve()).finally(() => {
  warmQueries();
  render();
});
