import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link, useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data';

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname.startsWith('/en');
  const basePath = isEnglish ? '/en' : '';
  const [imgError, setImgError] = useState(false);
  
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold font-display text-[var(--color-paper-50)] mb-4">
          {isEnglish ? "Project Not Found" : "Proyek Tidak Ditemukan"}
        </h1>
        <p className="text-[var(--color-stone-muted)] text-sm mb-8">
          {isEnglish ? "The requested case study could not be located." : "Studi kasus yang diminta tidak tersedia dalam arsip."}
        </p>
        <Link 
          to={`${basePath}/projects`} 
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] hover:underline active:scale-[0.98]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEnglish ? "Back to Projects" : "Kembali ke Daftar Proyek"}</span>
        </Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": project.title,
    "operatingSystem": "Web",
    "applicationCategory": "WebApplication",
    "description": project.tagline,
    "url": project.liveUrl,
    "author": {
      "@type": "Person",
      "name": "Adit Hardiansyah Surachman"
    }
  };

  return (
    <>
      <PageHead title={`${project.title} | Adit Hardiansyah Surachman`} description={project.tagline} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="animate-slideUp">
          
          {/* Back Navigation */}
          <Link 
            to={`${basePath}/projects`}
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors mb-10 group active:scale-[0.98]"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            <span>{isEnglish ? "Back to Projects Archive" : "Kembali ke Arsip Proyek"}</span>
          </Link>
          
          {/* Project Header */}
          <header className="border-b border-white/[0.08] pb-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] font-medium bg-[var(--color-accent-muted)] px-2.5 py-1 rounded border border-[var(--color-accent-border)]">
                {isEnglish ? "Case Study" : "Studi Kasus Sistem"}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display text-[var(--color-paper-50)] mb-4">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-[var(--color-stone-muted)] max-w-3xl leading-relaxed mb-8">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:bg-white rounded transition-all active:scale-[0.98] shadow-sm"
                >
                  <span>{t('projects.view_live')}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--color-canvas-950)]" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold border border-white/15 hover:border-white/30 text-[var(--color-paper-50)] hover:bg-[var(--color-canvas-850)] rounded transition-all active:scale-[0.98]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{isEnglish ? "Source Code (GitHub)" : "Kode Sumber (GitHub)"}</span>
                </a>
              )}
            </div>
          </header>

          {/* Project Visual / Architecture Card */}
          <div className="border border-white/[0.08] bg-[var(--color-canvas-900)] rounded-lg overflow-hidden mb-14 shadow-lg">
            <div className="relative aspect-video w-full bg-[var(--color-canvas-850)] flex items-center justify-center">
              {imgError ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <span className="font-mono text-xs text-[var(--color-stone-subtle)] uppercase tracking-wider mb-2">
                    Architectural Blueprint
                  </span>
                  <h4 className="text-xl font-bold text-[var(--color-paper-50)] mb-3">{project.title}</h4>
                  <div className="flex flex-wrap justify-center gap-2 max-w-md">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 text-[11px] font-mono bg-[var(--color-canvas-800)] text-[var(--color-stone-muted)] rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={project.screenshot}
                  alt={`Tampilan antarmuka ${project.title}`}
                  width="800"
                  height="450"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </div>

          {/* Detailed Narrative Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Main Content Columns */}
            <div className="lg:col-span-8 space-y-10">
              
              <section className="border-b border-white/[0.08] pb-8">
                <h2 className="text-xl font-bold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  {t('projects.problem')}
                </h2>
                <p className="text-base text-[var(--color-stone-muted)] leading-relaxed">
                  {project.problem}
                </p>
              </section>

              <section className="border-b border-white/[0.08] pb-8">
                <h2 className="text-xl font-bold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  {t('projects.solution')}
                </h2>
                <p className="text-base text-[var(--color-stone-muted)] leading-relaxed">
                  {project.solution}
                </p>
              </section>

              <section className="border-b border-white/[0.08] pb-8">
                <h2 className="text-xl font-bold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  {t('projects.impact')}
                </h2>
                <div className="bg-[var(--color-canvas-850)]/70 border border-white/[0.06] p-6 rounded-2xl">
                  <p className="text-base text-[var(--color-paper-50)] leading-relaxed font-medium">
                    {project.impact}
                  </p>
                </div>
              </section>

              {/* System Architecture & Flowchart Section */}
              <section className="pt-2">
                <h2 className="text-xl font-bold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  {isEnglish ? "System Architecture & Data Flow" : "Arsitektur Sistem & Alur Data"}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--color-stone-muted)] mb-5">
                  {isEnglish 
                    ? "Production design principles and layer separation implemented in this system."
                    : "Pemisahan lapisan arsitektur dan pola rekayasa yang diterapkan pada sistem ini."}
                </p>

                <div className="border border-white/[0.08] bg-[var(--color-canvas-900)] p-5 sm:p-6 rounded-2xl space-y-4 shadow-xl">
                  {/* Layer 1: Client */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-white/[0.06] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                        1
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-[var(--color-accent)] uppercase block font-semibold">
                          CLIENT &amp; PRESENTATION LAYER
                        </span>
                        <span className="font-bold text-xs sm:text-sm text-white">
                          {project.id === 'meracik-ide' 
                            ? 'React Native • Expo SDK 57 • NativeWind (Offline-First Mobile)' 
                            : project.id === 'lacakin'
                            ? 'React Native • Expo • Google ML Kit On-Device OCR • Tailwind CSS'
                            : `${project.stack[0]} • Responsive Adaptive UI • Tactile Micro-Interactions`}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono text-[var(--color-stone-muted)] bg-white/5 rounded border border-white/5 self-start sm:self-auto">
                      Frontend Interface
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center -my-2 text-[var(--color-accent)] opacity-60">
                    &darr;
                  </div>

                  {/* Layer 2: Logic & Security */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-white/[0.06] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                        2
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-emerald-400 uppercase block font-semibold">
                          LOGIC, STATE &amp; SECURITY LAYER
                        </span>
                        <span className="font-bold text-xs sm:text-sm text-white">
                          {project.id === 'gadget-vault' 
                            ? 'NextAuth.js • Role-Based KYC Verification • CSRF & CSP Protection' 
                            : project.id === 'meracik-ide'
                            ? 'Zustand Global State • HPP Calculation Engine • Multi-Tier Price Simulator'
                            : project.id === 'lacakin'
                            ? 'Local Atomic Ledger • On-Device ML OCR Parser • Biometric Privacy Shield'
                            : project.id === 'disdagin-keuangan-web'
                            ? 'Laravel 10 RBAC Controller • Sub-second Engine (0.3s) • Kadis & Admin Roles'
                            : 'REST API Controller • Input Sanitization • Auth Guard Middleware'}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 rounded border border-emerald-500/20 self-start sm:self-auto">
                      Business Core
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center -my-2 text-[var(--color-accent)] opacity-60">
                    &darr;
                  </div>

                  {/* Layer 3: Persistence & DB */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-white/[0.06] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                        3
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-indigo-400 uppercase block font-semibold">
                          PERSISTENCE &amp; STORAGE LAYER
                        </span>
                        <span className="font-bold text-xs sm:text-sm text-white">
                          {project.id === 'meracik-ide' || project.id === 'lacakin'
                            ? 'SQLite Local Database (Zero-Latency Offline) • 100% Local Privacy'
                            : project.id === 'gadget-vault'
                            ? 'Prisma ORM • PostgreSQL Relational Database • Index Optimization'
                            : project.id === 'disdagin-keuangan-web'
                            ? 'Supabase PostgreSQL Cloud DB • Automated Financial PDF/Excel Export'
                            : 'MySQL Relational Schema • Indexed Queries • ACID Transactions'}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 rounded border border-indigo-500/20 self-start sm:self-auto">
                      Database Layer
                    </span>
                  </div>

                </div>
              </section>

            </div>

            {/* Sidebar Metadata */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="border border-white/[0.08] bg-[var(--color-canvas-900)] p-6 rounded-lg">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-paper-50)] mb-4 font-semibold">
                  {t('projects.tech_stack')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono bg-[var(--color-canvas-850)] text-[var(--color-stone-muted)] rounded border border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <div className="border border-white/[0.08] bg-[var(--color-canvas-900)] p-6 rounded-lg">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-paper-50)] mb-2 font-semibold">
                    {isEnglish ? "Live Deployment" : "Status Penerapan"}
                  </h3>
                  <p className="text-xs text-[var(--color-stone-muted)] mb-4 leading-relaxed">
                    {isEnglish ? "Production deployment actively hosted and monitored." : "Aplikasi aktif dan dapat diuji secara langsung pada tautan publik."}
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] hover:text-[var(--color-paper-50)] transition-colors active:scale-[0.98]"
                  >
                    <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {project.repoUrl && (
                <div className="border border-white/[0.08] bg-[var(--color-canvas-900)] p-6 rounded-lg">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-paper-50)] mb-2 font-semibold">
                    {isEnglish ? "Source Code" : "Repositori Kode"}
                  </h3>
                  <p className="text-xs text-[var(--color-stone-muted)] mb-4 leading-relaxed">
                    {isEnglish ? "Open-source GitHub repository with complete architectural implementation." : "Kode sumber terbuka di GitHub dengan implementasi arsitektur lengkap."}
                  </p>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] hover:text-[var(--color-paper-50)] transition-colors active:scale-[0.98]"
                  >
                    <span>{project.repoUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

            </div>

          </div>

        </div>
      </article>
    </>
  );
}
