import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Resets scroll position on route change (SPA navigation). */
export function ScrollToTop() {
  const location = useLocation();
  // Opening a dish over the menu must not lose the reader's place.
  const pathname = location.pathname.startsWith('/menu') ? '/menu' : location.pathname;
  useEffect(() => {
    // Skip the no-op scroll on first load: scrollTo can force a synchronous
    // layout while styles are dirty, and at mount we're already at the top.
    if (window.scrollY === 0) return;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}
