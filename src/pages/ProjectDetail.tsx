import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link, useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data';

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';
  const [imgError, setImgError] = useState(false);

  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    setImgError(false);
  }, [id]);

  // Inject SoftwareApplication JSON-LD dynamically when viewing a project case study
  useEffect(() => {
    if (!project) return;
    const scriptId = 'project-detail-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.title,
      operatingSystem: project.category === 'mobile' ? 'Android' : 'Web',
      applicationCategory: project.category === 'mobile' ? 'FinanceApplication' : 'WebApplication',
      description: isEnglish ? project.tagline : (project.taglineId || project.tagline),
      url: project.liveUrl || project.repoUrl || `https://www.portfolio-adit.web.id/projects/${project.id}`,
      codeRepository: project.repoUrl,
      author: {
        '@type': 'Person',
        '@id': 'https://www.portfolio-adit.web.id/#person',
        name: 'Adit Hardiansyah Surachman',
      },
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [project, isEnglish]);

  if (!project) {
    return (
      <>
        <PageHead
          title={isEnglish ? 'Project Not Found | Adit Hardiansyah Surachman' : 'Proyek Tidak Ditemukan | Adit Hardiansyah Surachman'}
          description={isEnglish ? 'The requested case study could not be located.' : 'Studi kasus yang diminta tidak tersedia dalam arsip.'}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-semibold font-display text-[var(--color-paper-50)] mb-4">
            {isEnglish ? 'Project Not Found' : 'Proyek Tidak Ditemukan'}
          </h1>
          <p className="text-[var(--color-stone-muted)] text-sm mb-8">
            {isEnglish ? 'The requested case study could not be located.' : 'Studi kasus yang diminta tidak tersedia dalam arsip.'}
          </p>
          <Link
            to={`${basePath}/projects`}
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--color-accent)] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isEnglish ? 'Back to Projects' : 'Kembali ke Daftar Proyek'}</span>
          </Link>
        </div>
      </>
    );
  }

  const tagline = isEnglish ? project.tagline : (project.taglineId || project.tagline);
  const problem = isEnglish ? project.problem : (project.problemId || project.problem);
  const solution = isEnglish ? project.solution : (project.solutionId || project.solution);
  const impact = isEnglish ? project.impact : (project.impactId || project.impact);

  return (
    <>
      <PageHead title={`${project.title} | Adit Hardiansyah Surachman`} description={tagline} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="animate-slideUp">
          <Link
            to={`${basePath}/projects`}
            className="inline-flex items-center text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            <span>{isEnglish ? 'Back to projects archive' : 'Kembali ke arsip proyek'}</span>
          </Link>

          {/* Project Header */}
          <header className="border-b border-[var(--color-border-subtle)] pb-10 mb-10">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">
              {isEnglish ? 'Case study' : 'Studi kasus sistem'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-4">
              {project.title}
            </h1>
            <p className="text-base sm:text-xl text-[var(--color-stone-muted)] max-w-3xl leading-relaxed mb-8">
              {tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-medium bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:opacity-90 rounded-lg transition-opacity active:scale-[0.98]"
                >
                  <span>{t('projects.view_live')}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-medium border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-[var(--color-paper-50)] hover:bg-[var(--color-canvas-850)] rounded-lg transition-colors active:scale-[0.98]"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEnglish ? 'Source Code (GitHub)' : 'Kode Sumber (GitHub)'}</span>
                </a>
              )}
            </div>
          </header>

          {/* Project Screenshot */}
          <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] rounded-2xl overflow-hidden mb-14">
            <div className="relative aspect-video w-full bg-[var(--color-canvas-850)] flex items-center justify-center">
              {imgError ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <span className="font-mono text-xs text-[var(--color-stone-subtle)] mb-2">
                    Architectural Blueprint
                  </span>
                  <h4 className="text-xl font-semibold text-[var(--color-paper-50)] mb-3">{project.title}</h4>
                  <div className="flex flex-wrap justify-center gap-2 max-w-md">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 text-xs font-mono bg-[var(--color-canvas-900)] text-[var(--color-stone-muted)] border border-[var(--color-border-subtle)] rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={project.screenshot}
                  alt={isEnglish ? `${project.title} interface preview` : `Tampilan antarmuka ${project.title}`}
                  width="800"
                  height="450"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </div>

          {/* Detailed Narrative Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <section className="border-b border-[var(--color-border-subtle)] pb-8">
                <h2 className="text-xl font-semibold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                  {t('projects.problem')}
                </h2>
                <p className="text-base text-[var(--color-stone-muted)] leading-relaxed">{problem}</p>
              </section>

              <section className="border-b border-[var(--color-border-subtle)] pb-8">
                <h2 className="text-xl font-semibold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                  {t('projects.solution')}
                </h2>
                <p className="text-base text-[var(--color-stone-muted)] leading-relaxed">{solution}</p>
              </section>

              <section className="border-b border-[var(--color-border-subtle)] pb-8">
                <h2 className="text-xl font-semibold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                  {t('projects.impact')}
                </h2>
                <div className="bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] p-6 rounded-xl">
                  <p className="text-base text-[var(--color-paper-50)] leading-relaxed font-medium">{impact}</p>
                </div>
              </section>

              {/* 3-Tier System Architecture Diagram */}
              <section className="pt-2">
                <h2 className="text-xl font-semibold font-display text-[var(--color-paper-50)] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                  {isEnglish ? 'System Architecture & Data Flow' : 'Arsitektur Sistem & Alur Data'}
                </h2>
                <p className="text-sm text-[var(--color-stone-muted)] mb-5">
                  {isEnglish
                    ? 'Production layer separation and security boundaries implemented in this system.'
                    : 'Pemisahan lapisan arsitektur dan batasan keamanan yang diterapkan pada sistem ini.'}
                </p>

                <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-5 sm:p-6 rounded-2xl space-y-4">
                  {/* Layer 1 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-[var(--color-accent-muted)] text-[var(--color-accent)] flex items-center justify-center font-mono text-xs font-semibold shrink-0 tabular-nums">
                        1
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-[var(--color-accent)] uppercase block font-semibold">
                          CLIENT &amp; PRESENTATION LAYER
                        </span>
                        <span className="font-medium text-xs sm:text-sm text-[var(--color-paper-50)]">
                          {project.id === 'meracik-ide'
                            ? 'React Native · Expo SDK 57 · NativeWind (Offline-First Mobile)'
                            : project.id === 'lacakin'
                            ? 'React Native · Expo · Google ML Kit On-Device OCR · Tailwind CSS'
                            : `${project.stack[0]} · Responsive Adaptive UI`}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-900)] rounded border border-[var(--color-border-subtle)] self-start sm:self-auto">
                      Interface
                    </span>
                  </div>

                  <div className="flex justify-center -my-1 text-[var(--color-stone-subtle)] font-mono text-xs" aria-hidden="true">
                    &darr;
                  </div>

                  {/* Layer 2 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-[var(--color-status-ok-bg)] text-[var(--color-status-ok)] flex items-center justify-center font-mono text-xs font-semibold shrink-0 tabular-nums">
                        2
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-[var(--color-status-ok)] uppercase block font-semibold">
                          LOGIC, STATE &amp; SECURITY LAYER
                        </span>
                        <span className="font-medium text-xs sm:text-sm text-[var(--color-paper-50)]">
                          {project.id === 'gadget-vault'
                            ? 'NextAuth v5 · Role-Based KYC Verification · Zod & CSP Hardening'
                            : project.id === 'meracik-ide'
                            ? 'Zustand Global State · HPP Calculation Engine · 3-Tier Price Simulator'
                            : project.id === 'lacakin'
                            ? 'Local Atomic Ledger · On-Device ML OCR Parser · Biometric Lock'
                            : project.id === 'disdagin-keuangan-web'
                            ? 'Laravel 10 RBAC Controller · Sub-second Engine (0.3s) · Admin & Kadis Roles'
                            : 'REST API Controller · Input Validation · Auth Guard Middleware'}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-mono text-[var(--color-status-ok)] bg-[var(--color-status-ok-bg)] rounded border border-[var(--color-status-ok-border)] self-start sm:self-auto">
                      Business Core
                    </span>
                  </div>

                  <div className="flex justify-center -my-1 text-[var(--color-stone-subtle)] font-mono text-xs" aria-hidden="true">
                    &darr;
                  </div>

                  {/* Layer 3 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-[var(--color-accent-muted)] text-[var(--color-accent)] flex items-center justify-center font-mono text-xs font-semibold shrink-0 tabular-nums">
                        3
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-[var(--color-accent)] uppercase block font-semibold">
                          PERSISTENCE &amp; STORAGE LAYER
                        </span>
                        <span className="font-medium text-xs sm:text-sm text-[var(--color-paper-50)]">
                          {project.id === 'meracik-ide' || project.id === 'lacakin'
                            ? 'SQLite Local Database · Zero-Latency Offline · 100% Local Privacy'
                            : project.id === 'gadget-vault'
                            ? 'Prisma ORM · PostgreSQL Relational Schema · Indexed Queries'
                            : project.id === 'disdagin-keuangan-web'
                            ? 'Supabase PostgreSQL · Official PDF/Excel Financial Export'
                            : 'MySQL Relational Schema · Indexed Queries · ACID Transactions'}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-900)] rounded border border-[var(--color-border-subtle)] self-start sm:self-auto">
                      Storage
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar Metadata */}
            <div className="lg:col-span-4 space-y-5">
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                <h3 className="text-xs font-mono text-[var(--color-paper-50)] mb-4 font-medium">
                  {t('projects.tech_stack')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono bg-[var(--color-canvas-850)] text-[var(--color-stone-muted)] rounded-md border border-[var(--color-border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                  <h3 className="text-xs font-mono text-[var(--color-paper-50)] mb-2 font-medium">
                    {isEnglish ? 'Live deployment' : 'Tautan aktif'}
                  </h3>
                  <p className="text-xs text-[var(--color-stone-muted)] mb-4 leading-relaxed">
                    {isEnglish ? 'Publicly accessible release or live deployment.' : 'Rilis publik yang aktif dan dapat diakses langsung.'}
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-accent)] hover:underline break-all"
                  >
                    <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}

              {project.repoUrl && (
                <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                  <h3 className="text-xs font-mono text-[var(--color-paper-50)] mb-2 font-medium">
                    {isEnglish ? 'Source repository' : 'Repositori kode'}
                  </h3>
                  <p className="text-xs text-[var(--color-stone-muted)] mb-4 leading-relaxed">
                    {isEnglish ? 'Public GitHub repository with architecture and implementation.' : 'Repositori publik di GitHub berisi arsitektur dan implementasi lengkap.'}
                  </p>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-accent)] hover:underline break-all"
                  >
                    <span>{project.repoUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
