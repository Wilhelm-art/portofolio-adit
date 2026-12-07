import { useState, useEffect, lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const CommandPalette = lazy(() => import('./CommandPalette').then(m => ({ default: m.CommandPalette })));

export function Layout() {
  const location = useLocation();
  const { i18n } = useTranslation();
  const isHome = location.pathname === '/' || location.pathname === '/en' || location.pathname === '/en/';
  const [loadPalette, setLoadPalette] = useState(false);

  // Keep i18n language synchronized with route prefix (including browser back/forward)
  useEffect(() => {
    const targetLang = location.pathname === '/en' || location.pathname.startsWith('/en/') ? 'en' : 'id';
    if (i18n.language !== targetLang) {
      i18n.changeLanguage(targetLang);
    }
  }, [location.pathname, i18n]);

  // Smoothly scroll to hash anchors after route navigation, or top of page on new route
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setLoadPalette(true);
      }
    };
    const handleToggle = () => setLoadPalette(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('toggle-command-palette', handleToggle);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('toggle-command-palette', handleToggle);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas-950)] text-[var(--color-paper-50)] selection:bg-[var(--color-accent)]/30 relative overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] font-medium px-4 py-2 text-xs font-mono rounded-lg shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />
      <main id="main-content" className={`flex-grow ${isHome ? 'pt-0' : 'pt-24 sm:pt-28'}`}>
        <Outlet />
      </main>
      <Footer />

      {loadPalette && (
        <Suspense fallback={null}>
          <CommandPalette />
        </Suspense>
      )}
    </div>
  );
}
