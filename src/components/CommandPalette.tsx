import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  X,
  ExternalLink,
  Copy,
  Check,
  FileText,
  Github,
  Mail,
  MessageSquare,
  Layers,
  ArrowRight,
  User,
} from 'lucide-react';
import { projects } from '../data';

interface PaletteItem {
  id: string;
  label: string;
  sublabel?: string;
  section: 'actions' | 'pages' | 'projects';
  badge?: string;
  icon: 'mail' | 'resume' | 'github' | 'contact' | 'projects' | 'about' | 'project';
  onSelect: () => void;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('adithardiansyah091@gmail.com');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      handleClose();
    }, 1000);
  };

  const handleNavigate = (path: string) => {
    handleClose();
    navigate(path);
  };

  const allItems: PaletteItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();

    const actions: PaletteItem[] = [
      {
        id: 'copy-email',
        label: isEnglish ? 'Copy email address (adithardiansyah091@gmail.com)' : 'Salin alamat email (adithardiansyah091@gmail.com)',
        section: 'actions',
        icon: 'mail',
        onSelect: handleCopyEmail,
      },
      {
        id: 'open-resume',
        label: isEnglish ? 'View & download resume PDF' : 'Lihat & unduh resume PDF',
        section: 'actions',
        icon: 'resume',
        onSelect: () => handleNavigate(`${basePath}/resume`),
      },
      {
        id: 'open-contact',
        label: isEnglish ? 'Open contact page' : 'Buka halaman kontak',
        section: 'actions',
        icon: 'contact',
        onSelect: () => handleNavigate(`${basePath}/contact`),
      },
      {
        id: 'open-github',
        label: isEnglish ? 'Open GitHub profile' : 'Buka profil GitHub',
        section: 'actions',
        icon: 'github',
        onSelect: () => {
          window.open('https://github.com/Wilhelm-art', '_blank', 'noopener,noreferrer');
          handleClose();
        },
      },
    ];

    const pages: PaletteItem[] = [
      {
        id: 'nav-projects',
        label: isEnglish ? 'Projects archive' : 'Arsip proyek',
        section: 'pages',
        icon: 'projects',
        onSelect: () => handleNavigate(`${basePath}/projects`),
      },
      {
        id: 'nav-about',
        label: isEnglish ? 'About & background' : 'Tentang & latar belakang',
        section: 'pages',
        icon: 'about',
        onSelect: () => handleNavigate(`${basePath}/about`),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      sublabel: isEnglish ? p.tagline : (p.taglineId || p.tagline),
      badge: p.category || 'web',
      section: 'projects',
      icon: 'project',
      onSelect: () => handleNavigate(`${basePath}/projects/${p.id}`),
    }));

    const combined = [...actions, ...pages, ...projectItems];
    if (!q) return combined;

    return combined.filter((item) => {
      if (item.label.toLowerCase().includes(q)) return true;
      if (item.sublabel && item.sublabel.toLowerCase().includes(q)) return true;
      if (item.section === 'projects') {
        const proj = projects.find((p) => `proj-${p.id}` === item.id);
        return proj?.stack.some((s) => s.toLowerCase().includes(q)) || proj?.category?.toLowerCase().includes(q);
      }
      return false;
    });
  }, [query, isEnglish, basePath]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        return;
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (allItems.length ? (prev + 1) % allItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (allItems.length ? (prev - 1 + allItems.length) % allItems.length : 0));
      } else if (e.key === 'Enter' && allItems[activeIndex]) {
        e.preventDefault();
        allItems[activeIndex].onSelect();
      }
    };

    const handleCustomToggle = () => {
      setIsOpen((prev) => !prev);
      setQuery('');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('toggle-command-palette', handleCustomToggle);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('toggle-command-palette', handleCustomToggle);
    };
  }, [isOpen, allItems, activeIndex]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const renderIcon = (type: PaletteItem['icon']) => {
    const cls = 'w-4 h-4 text-[var(--color-stone-muted)] shrink-0';
    switch (type) {
      case 'mail':
        return <Mail className={cls} />;
      case 'resume':
        return <FileText className={cls} />;
      case 'github':
        return <Github className={cls} />;
      case 'contact':
        return <MessageSquare className={cls} />;
      case 'about':
        return <User className={cls} />;
      default:
        return <Layers className={cls} />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isEnglish ? 'Command palette search' : 'Pencarian cepat portofolio'}
    >
      <div className="w-full max-w-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[var(--color-border-subtle)] gap-3">
          <Search className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            aria-label={isEnglish ? 'Search projects and actions' : 'Cari proyek dan aksi cepat'}
            data-testid="command-palette-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEnglish ? 'Search projects or actions' : 'Cari proyek atau aksi'}
            className="w-full bg-transparent text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:outline-none font-mono"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={isEnglish ? 'Clear search' : 'Hapus pencarian'}
              className="text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded">
            Esc
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1" role="listbox">
          {allItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs font-mono text-[var(--color-stone-muted)]">
              {isEnglish ? 'No matching results found' : 'Tidak ada hasil yang cocok'}
            </div>
          ) : (
            allItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-surface-ghost-hover)] text-[var(--color-paper-50)]'
                      : 'text-[var(--color-paper-50)] hover:bg-[var(--color-surface-ghost)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {renderIcon(item.icon)}
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--color-paper-50)] truncate">
                        {item.label}
                      </div>
                      {item.sublabel && (
                        <div className="text-[11px] text-[var(--color-stone-muted)] truncate">
                          {item.sublabel}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {item.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded">
                        {item.badge}
                      </span>
                    )}
                    {item.id === 'copy-email' ? (
                      copied ? <Check className="w-3.5 h-3.5 text-[var(--color-status-ok)]" /> : <Copy className="w-3.5 h-3.5 text-[var(--color-stone-muted)]" />
                    ) : item.icon === 'github' ? (
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--color-stone-muted)]" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--color-stone-muted)]" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-4 py-2.5 bg-[var(--color-canvas-850)] border-t border-[var(--color-border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--color-stone-muted)]">
          <span>{isEnglish ? 'Use ↑ ↓ and Enter to navigate' : 'Gunakan ↑ ↓ dan Enter untuk navigasi'}</span>
          <div className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] text-[var(--color-paper-50)] rounded text-[10px]">Ctrl</kbd>
            <span>+</span>
            <kbd className="px-1.5 py-0.5 bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] text-[var(--color-paper-50)] rounded text-[10px]">K</kbd>
          </div>
        </div>
      </div>
    </div>
  );
}
