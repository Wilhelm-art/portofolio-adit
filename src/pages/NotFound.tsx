import { Link, useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  const location = useLocation();
  const isEnglish = location.pathname.startsWith('/en');
  const basePath = isEnglish ? '/en' : '';

  return (
    <>
      <PageHead
        title={isEnglish ? '404 Not Found | Adit Hardiansyah Surachman' : '404 Halaman Tidak Ditemukan | Adit Hardiansyah Surachman'}
        description={isEnglish ? 'The requested page could not be found.' : 'Halaman yang Anda cari tidak ditemukan.'}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
        <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">
          404
        </span>
        <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-4">
          {isEnglish ? 'Page not found' : 'Halaman tidak ditemukan'}
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-stone-muted)] mb-8 max-w-md mx-auto leading-relaxed">
          {isEnglish
            ? 'The link may have moved or no longer exists in this portfolio.'
            : 'Tautan mungkin sudah berpindah atau tidak tersedia di portofolio ini.'}
        </p>
        <Link
          to={`${basePath}/`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] text-xs font-mono font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEnglish ? 'Back to Home' : 'Kembali ke Beranda'}</span>
        </Link>
      </div>
    </>
  );
}
