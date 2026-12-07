import { Link, useLocation } from 'react-router-dom';
import { ArrowDownRight, FileText } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { HomeContent } from './HomeContent';

export function Home() {
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';

  const pageTitle = 'Adit Hardiansyah Surachman | Software Engineer & Network Security';
  const pageDesc = isEnglish
    ? 'Official portfolio of Adit Hardiansyah Surachman. B.S. in Informatics Engineering (GPA 3.62), Google Cybersecurity & BNSP certified. Full-stack web, mobile, and network security.'
    : 'Portofolio resmi Adit Hardiansyah Surachman. Lulusan S1 Teknik Informatika STMIK Mardira Indonesia (IPK 3.62) dengan sertifikasi Google Cybersecurity dan BNSP. Spesialis full-stack web, aplikasi mobile, dan keamanan jaringan.';

  return (
    <>
      <PageHead title={pageTitle} description={pageDesc} />

      <div className="relative w-full overflow-x-hidden">
        {/* 1. EDITORIAL ASYMMETRIC HERO SECTION */}
        <section
          id="hero"
          className="relative w-full pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-[var(--color-border-subtle)]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Clear Identity, Value Prop, Primary & Secondary Actions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] text-xs font-mono text-[var(--color-accent)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-status-ok)] shrink-0" aria-hidden="true" />
                  <span>Software Engineer &amp; Network Security</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold font-display tracking-tight leading-[1.08] text-[var(--color-paper-50)]">
                  Adit Hardiansyah Surachman
                </h1>

                <p className="text-base sm:text-lg text-[var(--color-stone-muted)] leading-relaxed max-w-xl">
                  {isEnglish
                    ? 'Building reliable full-stack web systems, offline-first mobile apps, and hardened network infrastructure—from municipal treasuries to local business tools.'
                    : 'Membangun sistem web full-stack, aplikasi mobile offline-first, dan infrastruktur jaringan yang teruji—dari buku kas daerah hingga perangkat bisnis UMKM.'}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:opacity-90 text-sm font-medium transition-opacity active:scale-[0.98]"
                  >
                    <span>{isEnglish ? 'Explore Work' : 'Lihat Karya'}</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <Link
                    to={`${basePath}/resume`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas-900)] hover:bg-[var(--color-canvas-850)] text-[var(--color-paper-50)] text-sm font-medium transition-colors active:scale-[0.98]"
                  >
                    <FileText className="w-4 h-4 text-[var(--color-stone-muted)]" aria-hidden="true" />
                    <span>{isEnglish ? 'View Resume' : 'Lihat Resume'}</span>
                  </Link>
                </div>

                {/* Verified Credentials Summary Bar */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--color-border-subtle)] tabular-nums">
                  <div>
                    <dt className="text-[11px] font-mono text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Degree' : 'Pendidikan'}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--color-paper-50)] mt-0.5">
                      {isEnglish ? 'B.S. GPA 3.62' : 'S1 · IPK 3.62'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-mono text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Security' : 'Keamanan'}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--color-paper-50)] mt-0.5">
                      Google Cyber
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-mono text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Shipped' : 'Proyek'}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--color-paper-50)] mt-0.5">
                      {isEnglish ? '8 Systems' : '8 Sistem'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-mono text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Based in' : 'Domisili'}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--color-paper-50)] mt-0.5">
                      Bandung, ID
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Clean Editorial Portrait Frame */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] overflow-hidden pt-6 px-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[var(--color-stone-subtle)] pb-4 border-b border-[var(--color-border-subtle)] mb-4">
                    <span>Bandung, Jawa Barat</span>
                    <span className="text-[var(--color-status-ok)]">
                      {isEnglish ? 'Available' : 'Tersedia'}
                    </span>
                  </div>
                  <div className="relative flex justify-center items-end h-[340px] sm:h-[400px] overflow-hidden">
                    <picture>
                      <source media="(max-width: 640px)" srcSet="/assets/profile-cutout-sm.webp" type="image/webp" />
                      <source srcSet="/assets/profile-cutout.webp" type="image/webp" />
                      <img
                        src="/assets/profile-cutout.webp"
                        alt="Adit Hardiansyah Surachman"
                        loading="eager"
                        fetchPriority="high"
                        width="480"
                        height="640"
                        className="w-auto h-full max-h-[390px] object-contain object-bottom"
                      />
                    </picture>
                    <div
                      className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--color-canvas-900)] via-[var(--color-canvas-900)]/60 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Below-the-Fold Sections Rendered Immediately for Users & Crawlers */}
        <HomeContent />
      </div>
    </>
  );
}
