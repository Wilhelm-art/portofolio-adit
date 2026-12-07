import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import { projects } from '../data';

export function Projects() {
  const { t } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';

  const [activeCategory, setActiveCategory] = useState<'all' | 'fullstack' | 'mobile' | 'systems' | 'frontend'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all' as const, label: isEnglish ? 'All Projects' : 'Semua Proyek' },
    { id: 'fullstack' as const, label: 'Full-Stack Web' },
    { id: 'mobile' as const, label: isEnglish ? 'Mobile Apps' : 'Aplikasi Mobile' },
    { id: 'systems' as const, label: isEnglish ? 'Systems & DB' : 'Sistem & Basis Data' },
    { id: 'frontend' as const, label: isEnglish ? 'Frontend / Utility' : 'Frontend / Utilitas' },
  ];

  const filteredProjects = projects.filter((project) => {
    const query = searchQuery.toLowerCase().trim();
    const taglineText = isEnglish ? project.tagline : (project.taglineId || project.tagline);
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      taglineText.toLowerCase().includes(query) ||
      project.stack.some((s) => s.toLowerCase().includes(query));

    if (!matchesSearch) return false;
    if (activeCategory === 'all') return true;
    if (activeCategory === 'fullstack') {
      return ['disdagin-keuangan-web', 'gadget-vault', 'sistem-kas-masjid', 'komik-zynqtoon'].includes(project.id);
    }
    if (activeCategory === 'mobile') {
      return project.category === 'mobile' || project.stack.some((s) => ['React Native', 'Expo', 'Expo SDK 57', 'Android'].includes(s));
    }
    if (activeCategory === 'systems') {
      return (
        project.category === 'system' ||
        project.stack.some((s) =>
          s.toLowerCase().includes('sql') || s.toLowerCase().includes('docker') || s.toLowerCase().includes('prisma') || s.toLowerCase().includes('supabase')
        )
      );
    }
    if (activeCategory === 'frontend') {
      return ['surabi-cikal-cisangkan', 'savetok'].includes(project.id);
    }
    return true;
  });

  return (
    <>
      <PageHead title={`${t('projects.title')} | Adit Hardiansyah Surachman`} description={t('projects.subtitle')} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-10">
          <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">
            {isEnglish ? 'Engineered systems & products' : 'Sistem & aplikasi produksi'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-4">
            {t('projects.title')}
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-stone-muted)] max-w-3xl leading-relaxed">
            {t('projects.subtitle')}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-[var(--color-border-subtle)]">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={isEnglish ? 'Filter project category' : 'Filter kategori proyek'}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={activeCategory === cat.id}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors active:scale-[0.98] cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] font-medium'
                      : 'bg-[var(--color-canvas-900)] text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-850)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-[var(--color-stone-subtle)] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEnglish ? 'Search tech or project' : 'Cari teknologi atau proyek'}
                aria-label={isEnglish ? 'Search projects' : 'Cari proyek'}
                className="w-full bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
              />
            </div>
          </div>
        </header>

        <div className="space-y-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-[var(--color-border-strong)] rounded-xl">
              <p className="font-mono text-sm text-[var(--color-stone-muted)]">
                {isEnglish ? 'No projects match the selected filter.' : 'Tidak ada proyek yang cocok dengan filter pencarian.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 text-xs font-mono text-[var(--color-accent)] hover:underline cursor-pointer"
              >
                {isEnglish ? 'Reset filter' : 'Atur ulang filter'}
              </button>
            </div>
          ) : (
            filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] rounded-2xl overflow-hidden hover:border-[var(--color-border-strong)] transition-colors animate-fadeIn"
              >
                <div className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5">
                      <Link
                        to={`${basePath}/projects/${project.id}`}
                        className="block relative aspect-[16/10] overflow-hidden rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] group"
                      >
                        <img
                          src={project.screenshot}
                          alt={project.title}
                          width="640"
                          height="400"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </Link>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                          <span className="font-mono text-xs text-[var(--color-stone-subtle)] tabular-nums">
                            0{idx + 1}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 text-[11px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-semibold font-display text-[var(--color-paper-50)] mb-2">
                          <Link
                            to={`${basePath}/projects/${project.id}`}
                            className="hover:text-[var(--color-accent)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed">
                          {isEnglish ? project.tagline : (project.taglineId || project.tagline)}
                        </p>
                      </div>

                      <div className="space-y-3 text-sm text-[var(--color-stone-muted)] border-t border-[var(--color-border-subtle)] pt-3">
                        <div>
                          <span className="font-mono text-[11px] text-[var(--color-paper-50)] block mb-0.5 font-medium">
                            {t('projects.problem')}
                          </span>
                          <p className="line-clamp-2 leading-relaxed">
                            {isEnglish ? project.problem : (project.problemId || project.problem)}
                          </p>
                        </div>

                        <div className="bg-[var(--color-canvas-850)] p-3.5 rounded-lg border border-[var(--color-border-subtle)]">
                          <span className="font-mono text-[11px] text-[var(--color-accent)] block mb-1 font-medium">
                            {t('projects.impact')}
                          </span>
                          <p className="line-clamp-2 leading-relaxed text-[var(--color-paper-100)]">
                            {isEnglish ? project.impact : (project.impactId || project.impact)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                          to={`${basePath}/projects/${project.id}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-mono font-medium border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-[var(--color-paper-50)] hover:bg-[var(--color-canvas-850)] rounded-lg transition-colors active:scale-[0.98]"
                        >
                          <span>{t('projects.view_details')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono text-[var(--color-accent)] hover:underline"
                          >
                            <span>{t('projects.view_live')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)] rounded-lg transition-colors active:scale-[0.98]"
                            title={isEnglish ? 'View GitHub repository' : 'Buka repositori GitHub'}
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Repo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </>
  );
}
