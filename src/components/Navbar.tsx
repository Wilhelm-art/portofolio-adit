import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function Navbar() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      try {
        return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
      } catch {
        return 'dark';
      }
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [theme]);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  };

  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';
  const isHome = location.pathname === '/' || location.pathname === '/en' || location.pathname === '/en/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: isEnglish ? 'Work' : 'Karya', href: isHome ? '#work' : `${basePath}/#work`, isAnchor: true },
    { name: isEnglish ? 'Capabilities' : 'Keahlian', href: isHome ? '#what-i-can-do' : `${basePath}/#what-i-can-do`, isAnchor: true },
    { name: isEnglish ? 'About' : 'Tentang', href: `${basePath}/about`, isAnchor: false },
    { name: isEnglish ? 'Projects' : 'Proyek', href: `${basePath}/projects`, isAnchor: false },
    { name: 'Resume', href: `${basePath}/resume`, isAnchor: false },
  ];

  const handleLanguageSwitch = (targetLang: 'id' | 'en') => {
    if (targetLang === 'en' && !isEnglish) {
      i18n.changeLanguage('en');
      const newPath = `/en${location.pathname === '/' ? '' : location.pathname}`;
      navigate(newPath);
    } else if (targetLang === 'id' && isEnglish) {
      i18n.changeLanguage('id');
      const newPath = location.pathname.replace(/^\/en/, '') || '/';
      navigate(newPath);
    }
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl">
      <nav
        aria-label={isEnglish ? 'Primary navigation' : 'Navigasi utama'}
        className={`w-full rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2 border transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'bg-[var(--color-canvas-900)]/95 backdrop-blur-md border-[var(--color-border-strong)] shadow-lg'
            : 'bg-[var(--color-canvas-900)]/85 backdrop-blur-md border-[var(--color-border-subtle)] shadow-sm'
        }`}
      >
        {/* Brand Monogram "A" Logo */}
        <Link
          to={`${basePath}/`}
          className="flex items-center gap-2.5 group rounded-lg shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-strong)] flex items-center justify-center group-hover:border-[var(--color-accent)] transition-colors">
            <span className="font-serif text-base font-semibold text-[var(--color-paper-50)] group-hover:text-[var(--color-accent)] transition-colors select-none">
              A
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-[var(--color-paper-50)] group-hover:text-[var(--color-accent)] transition-colors">
              Adit
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-[var(--color-stone-muted)]">
              Engineer
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            if (link.isAnchor && isHome) {
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-medium text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors py-1"
                >
                  {link.name}
                </a>
              );
            }
            return (
              <Link
                key={link.name}
                to={link.href}
                className="text-xs font-medium text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors py-1"
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions: Search + Lang + Theme + Contact CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Quick Search / Command Palette */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-command-palette'))}
            aria-label="Search ⌘K"
            title={isEnglish ? 'Search projects & actions (Ctrl+K)' : 'Cari proyek & aksi (Ctrl+K)'}
            className="h-8 px-2.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-ghost)] hover:bg-[var(--color-surface-ghost-hover)] text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <SearchIcon className="w-3.5 h-3.5 text-[var(--color-accent)]" />
            <span className="hidden lg:inline text-[11px]">{isEnglish ? 'Search' : 'Cari'}</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded text-[10px] text-[var(--color-stone-muted)]" aria-hidden="true">
              ⌘K
            </kbd>
          </button>

          {/* Language Switcher */}
          <div
            className="flex items-center border border-[var(--color-border-subtle)] rounded-lg p-0.5 bg-[var(--color-surface-ghost)]"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => handleLanguageSwitch('id')}
              aria-label="ID - Bahasa Indonesia"
              aria-pressed={!isEnglish}
              className={`px-2 py-1 text-[11px] font-mono font-medium rounded-md transition-colors cursor-pointer ${
                !isEnglish
                  ? 'bg-[var(--color-paper-50)] text-[var(--color-canvas-950)]'
                  : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => handleLanguageSwitch('en')}
              aria-label="EN - English"
              aria-pressed={isEnglish}
              className={`px-2 py-1 text-[11px] font-mono font-medium rounded-md transition-colors cursor-pointer ${
                isEnglish
                  ? 'bg-[var(--color-paper-50)] text-[var(--color-canvas-950)]'
                  : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
            className="w-8 h-8 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-ghost)] hover:bg-[var(--color-surface-ghost-hover)] flex items-center justify-center text-[var(--color-paper-50)] transition-colors active:scale-95 cursor-pointer"
          >
            {theme === 'dark' ? (
              <SunIcon className="w-4 h-4 text-amber-400" />
            ) : (
              <MoonIcon className="w-4 h-4 text-[var(--color-accent)]" />
            )}
          </button>

          {/* Primary Contact CTA (Hidden on very narrow <480px mobile so header never wraps; inside mobile drawer instead) */}
          <Link
            to={`${basePath}/contact`}
            className="hidden sm:inline-flex items-center justify-center h-8 px-3.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:opacity-90 text-xs font-medium whitespace-nowrap transition-opacity active:scale-[0.98]"
          >
            {isEnglish ? 'Contact' : 'Hubungi'}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            aria-expanded={isOpen}
            className="md:hidden w-8 h-8 flex items-center justify-center text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] rounded-lg bg-[var(--color-surface-ghost)] hover:bg-[var(--color-surface-ghost-hover)] active:scale-95 transition-colors cursor-pointer"
          >
            {isOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {isOpen && (
        <div className="md:hidden mt-2 rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] p-3 shadow-xl space-y-1 animate-slideUp">
          {navLinks.map((link) => {
            if (link.isAnchor && isHome) {
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] hover:bg-[var(--color-surface-ghost)] transition-colors"
                >
                  {link.name}
                </a>
              );
            }
            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] hover:bg-[var(--color-surface-ghost)] transition-colors"
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-[var(--color-border-subtle)]">
            <Link
              to={`${basePath}/contact`}
              onClick={() => setIsOpen(false)}
              className="block text-center px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] text-sm font-medium"
            >
              {isEnglish ? 'Contact Me' : 'Hubungi Saya'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
