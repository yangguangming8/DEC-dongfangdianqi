import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to top on every route change (except hash/anchor navigations within the same page)
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (hash) {
      // In-page anchor navigation — scroll to the target element instead
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
