import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  ShieldCheck,
  Award,
  GraduationCap,
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Mail,
  Check,
  Copy,
  X,
  Send,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Database,
  Lock,
  Smartphone,
  ArrowUp,
  CheckCircle2,
  Linkedin,
} from 'lucide-react';
import { projects } from '../data';

export function HomeContent() {
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');
  const basePath = isEnglish ? '/en' : '';

  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [traitIndex, setTraitIndex] = useState(0);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [modalName, setModalName] = useState('');
  const [modalEmail, setModalEmail] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isContactModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsContactModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isContactModalOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredDeck = projects.slice(0, 5);
  const activeProject = featuredDeck[activeCardIdx] || featuredDeck[0];

  const handlePrevCard = useCallback(() => {
    setActiveCardIdx((prev) => (prev > 0 ? prev - 1 : featuredDeck.length - 1));
  }, [featuredDeck.length]);

  const handleNextCard = useCallback(() => {
    setActiveCardIdx((prev) => (prev < featuredDeck.length - 1 ? prev + 1 : 0));
  }, [featuredDeck.length]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('adithardiansyah091@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendModalMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      isEnglish
        ? `[Portfolio Inquiry] Message from ${modalName || 'Visitor'}`
        : `[Portfolio Inquiry] Pesan dari ${modalName || 'Pengunjung'}`
    );
    const mailBody = encodeURIComponent(`Name: ${modalName}\nEmail: ${modalEmail}\n\nMessage:\n${modalMessage}`);
    window.location.href = `mailto:adithardiansyah091@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setIsContactModalOpen(false);
  };

  const traits = [
    {
      title: isEnglish ? 'Problem Solver' : 'Pemecah Masalah',
      desc: isEnglish
        ? 'Focused on practical systems that reduce manual overhead and deliver measurable outcomes.'
        : 'Fokus pada sistem praktis yang memangkas proses manual dan memberi dampak terukur.',
    },
    {
      title: isEnglish ? 'Security-First' : 'Berorientasi Keamanan',
      desc: isEnglish
        ? 'Strict input validation, CSP/HSTS hardening, and defense in depth by default.'
        : 'Validasi input ketat, penguatan CSP/HSTS, dan ketahanan sistem sejak tahap desain.',
    },
    {
      title: isEnglish ? 'Detail-Oriented' : 'Teliti & Terstruktur',
      desc: isEnglish
        ? 'Disciplined engineering habits shaped by software architecture and industrial QC standards.'
        : 'Kebiasaan kerja terukur yang ditempa dari arsitektur perangkat lunak dan standar QC industri.',
    },
    {
      title: isEnglish ? 'Continuous Learner' : 'Adaptif & Terus Belajar',
      desc: isEnglish
        ? 'Quickly adapting to modern web stacks, offline-first mobile engines, and cloud tooling.'
        : 'Cepat beradaptasi dengan stack web modern, aplikasi mobile offline-first, dan perkakas cloud.',
    },
  ];

  const handleShuffleTrait = () => {
    setTraitIndex((prev) => (prev + 1) % traits.length);
  };

  const techIcons = [
    { name: 'TypeScript', icon: Code2 },
    { name: 'Next.js 16', icon: Layers },
    { name: 'React 19', icon: Code2 },
    { name: 'React Native', icon: Smartphone },
    { name: 'Tailwind CSS', icon: Layers },
    { name: 'PostgreSQL', icon: Database },
    { name: 'Prisma ORM', icon: Database },
    { name: 'Laravel 10', icon: Code2 },
    { name: 'Python', icon: Terminal },
    { name: 'Docker', icon: Cpu },
    { name: 'Net Security', icon: Lock },
    { name: 'Linux / Shell', icon: Terminal },
  ];

  const measuredOutcomes = [
    {
      index: '01',
      title: 'SIPK DISDAGIN Kota Bandung',
      context: isEnglish ? 'Municipal Budget System · Bandung' : 'Sistem Anggaran Daerah · Bandung',
      metric: isEnglish ? '40% faster reporting' : '40% lebih cepat',
      summary: isEnglish
        ? 'Automated cross-divisional budget recapitulation with PHP/Laravel and PostgreSQL, achieving 0.3s query latency and audit-ready form validation.'
        : 'Mengotomasi rekapitulasi anggaran lintas bidang dinas dengan latensi kueri 0,3 detik serta validasi formulir siap audit BPK.',
    },
    {
      index: '02',
      title: 'Sistem Kas Masjid AT-Tijaniyah',
      context: isEnglish ? 'Public Financial Ledger · West Bandung' : 'Buku Kas Publik · Bandung Barat',
      metric: isEnglish ? '100% digitalized ledger' : '100% digitalisasi kas',
      summary: isEnglish
        ? 'Replaced manual paper bookkeeping with a transparent cash-basis web ledger, live congregation dashboard, and scheduled database backups.'
        : 'Menggantikan pembukuan kertas manual dengan sistem akuntansi kas transparan, dasbor jamaah, dan pencadangan basis data berkala.',
    },
    {
      index: '03',
      title: 'Surabi Cikal & Meracik Ide',
      context: isEnglish ? 'MSME Web & Offline Mobile · Cimahi' : 'Web & Mobile UMKM · Cimahi',
      metric: isEnglish ? 'Offline-first & direct order' : 'Offline-first & order langsung',
      summary: isEnglish
        ? 'Built a mobile-first storefront with one-tap WhatsApp ordering alongside an offline-first HPP and 3-tier pricing calculator for local entrepreneurs.'
        : 'Membangun storefront kuliner mobile-first dengan pemesanan WhatsApp langsung serta kalkulator HPP dan harga 3-tier offline untuk UMKM.',
    },
  ];

  const resumeDownloadHref = isEnglish
    ? '/resume/CV_Adit_Hardiansyah_Surachman_EN.pdf'
    : '/resume/CV_Adit_Hardiansyah_Surachman_ID.pdf';
  const resumeDownloadName = isEnglish
    ? 'CV_Adit_Hardiansyah_Surachman_EN.pdf'
    : 'CV_Adit_Hardiansyah_Surachman_ID.pdf';

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-28 py-16 sm:py-24">
        {/* ===================================================================== */}
        {/* 2. WORK GALLERY (Interactive Case Study Showcase)                     */}
        {/* ===================================================================== */}
        <section id="work" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-xs text-[var(--color-accent)] block mb-2">
                {isEnglish ? '01 · Selected Work' : '01 · Karya Pilihan'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-[var(--color-paper-50)]">
                {isEnglish ? 'Work Gallery' : 'Galeri Karya'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-stone-muted)] mt-2 max-w-xl">
                {isEnglish
                  ? 'Production systems, mobile applications, and digital storefronts engineered end to end.'
                  : 'Sistem produksi, aplikasi mobile, dan storefront digital yang dirancang dari arsitektur hingga rilis.'}
              </p>
            </div>

            <Link
              to={`${basePath}/projects`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] font-mono text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-opacity shrink-0 self-start sm:self-auto"
            >
              <span>{isEnglish ? 'View all projects' : 'Lihat semua proyek'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Deck Showcase */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 flex items-center justify-center my-4 overflow-hidden">
            {featuredDeck.map((project, idx) => {
              const offset = idx - activeCardIdx;
              const isSelected = idx === activeCardIdx;

              let translateX = 0;
              let scale = 0.65;
              let zIndex = 10;
              let opacity = 0.25;

              if (isSelected) {
                translateX = 0;
                scale = 1;
                zIndex = 30;
                opacity = 1;
              } else if (offset === -1 || (offset > 0 && offset === featuredDeck.length - 1)) {
                translateX = -220;
                scale = 0.78;
                zIndex = 20;
                opacity = 0.72;
              } else if (offset === 1 || (offset < 0 && Math.abs(offset) === featuredDeck.length - 1)) {
                translateX = 220;
                scale = 0.78;
                zIndex = 20;
                opacity = 0.72;
              } else if (offset < -1) {
                translateX = -360;
                scale = 0.58;
                zIndex = 10;
                opacity = 0.25;
              } else {
                translateX = 360;
                scale = 0.58;
                zIndex = 10;
                opacity = 0.25;
              }

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveCardIdx(idx)}
                  aria-label={`${isEnglish ? 'Select project' : 'Pilih proyek'} ${project.title}`}
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className={`absolute w-72 sm:w-96 md:w-[460px] aspect-[16/10] rounded-2xl overflow-hidden border transition-[transform,opacity,border-color] duration-300 ease-out cursor-pointer bg-[var(--color-canvas-900)] ${
                    isSelected
                      ? 'border-[var(--color-accent)] shadow-xl'
                      : 'border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <img
                    src={project.screenshot}
                    alt={project.title}
                    width="640"
                    height="400"
                    className="w-full h-full object-cover object-top"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex items-end p-4">
                    <span className="font-mono text-xs font-medium text-slate-100 truncate">
                      {project.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Deck Controls */}
          <div className="flex items-center justify-center gap-4 mt-4 mb-8">
            <button
              type="button"
              onClick={handlePrevCard}
              aria-label={isEnglish ? 'Previous project' : 'Proyek sebelumnya'}
              className="w-9 h-9 rounded-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] flex items-center justify-center text-[var(--color-paper-50)] transition-colors active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1">
              {featuredDeck.map((proj, dotIdx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveCardIdx(dotIdx)}
                  aria-label={`Slide ${dotIdx + 1}: ${proj.title}`}
                  className="min-h-[40px] min-w-[28px] flex items-center justify-center cursor-pointer p-1"
                >
                  <span
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 block ${
                      dotIdx === activeCardIdx
                        ? 'w-6 bg-[var(--color-accent)]'
                        : 'w-2 bg-[var(--color-stone-faint)] hover:bg-[var(--color-stone-subtle)]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNextCard}
              aria-label={isEnglish ? 'Next project' : 'Proyek berikutnya'}
              className="w-9 h-9 rounded-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] flex items-center justify-center text-[var(--color-paper-50)] transition-colors active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Active Project Highlight Details */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-semibold font-display text-[var(--color-paper-50)]">
              {activeProject.title}
            </h3>

            <p className="text-sm sm:text-base text-[var(--color-stone-muted)] leading-relaxed">
              {isEnglish
                ? activeProject.solution || activeProject.tagline
                : activeProject.solutionId || activeProject.solution}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono text-[var(--color-paper-100)] bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-5">
              <Link
                to={`${basePath}/projects/${activeProject.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--color-accent)] hover:underline"
              >
                <span>{isEnglish ? 'Read case study' : 'Baca studi kasus'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-paper-50)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <span>{isEnglish ? 'Live release' : 'Buka rilis'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEnglish ? 'Source code' : 'Kode sumber'}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 3. CAPABILITIES (Tech Grid + Two Focused Discipline Cards)            */}
        {/* ===================================================================== */}
        <section id="what-i-can-do" className="scroll-mt-24 pt-12 border-t border-[var(--color-border-subtle)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-xs text-[var(--color-accent)] block mb-2">
                  {isEnglish ? '02 · Capabilities' : '02 · Keahlian Teknis'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-[var(--color-paper-50)]">
                  {isEnglish ? 'What I Build & Secure' : 'Fokus Rekayasa & Keamanan'}
                </h2>
                <p className="text-sm sm:text-base text-[var(--color-stone-muted)] mt-3 leading-relaxed">
                  {isEnglish
                    ? 'Combining full-stack software engineering, relational database design, and verified network security practices.'
                    : 'Memadukan rekayasa perangkat lunak full-stack, perancangan basis data relasional, dan praktik keamanan jaringan terverifikasi.'}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2.5 pt-1">
                {techIcons.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex flex-col items-center justify-center p-3 rounded-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)] transition-colors"
                    >
                      <IconComponent className="w-4 h-4 text-[var(--color-stone-muted)] mb-1.5" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-center text-[var(--color-stone-muted)] leading-tight">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 01 */}
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-2xl font-medium text-[var(--color-paper-50)] tabular-nums">01</span>
                    <span className="px-2.5 py-1 rounded-md bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] font-mono text-[11px] text-[var(--color-stone-muted)]">
                      {isEnglish ? 'Software & Systems' : 'Perangkat Lunak'}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] mb-4">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-semibold font-display text-[var(--color-paper-50)] mb-2">
                    {isEnglish ? 'Full-Stack Web & Mobile' : 'Pengembangan Web & Mobile'}
                  </h3>

                  <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed mb-6">
                    {isEnglish
                      ? 'Developing production web and offline-first mobile applications with clean data models, fast queries, and clear interfaces.'
                      : 'Membangun aplikasi web dan mobile offline-first siap produksi dengan pemodelan basis data kokoh, kueri cepat, dan antarmuka rapi.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--color-border-subtle)]">
                  {['Next.js 16', 'React Native', 'TypeScript', 'Laravel 10', 'PostgreSQL', 'Docker'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card 02 */}
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-2xl font-medium text-[var(--color-paper-50)] tabular-nums">02</span>
                    <span className="px-2.5 py-1 rounded-md bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] font-mono text-[11px] text-[var(--color-stone-muted)]">
                      {isEnglish ? 'Security & Infra' : 'Keamanan & Infra'}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] mb-4">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-semibold font-display text-[var(--color-paper-50)] mb-2">
                    {isEnglish ? 'Network Security & Hardening' : 'Keamanan Jaringan & Audit'}
                  </h3>

                  <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed mb-6">
                    {isEnglish
                      ? 'Applying evidence-based threat modeling, HTTP security header hardening (HSTS, CSP), SIEM log review, and LAN/Linux maintenance.'
                      : 'Menerapkan pemodelan ancaman, penguatan HTTP security headers (HSTS, CSP), pemantauan log SIEM, dan pemeliharaan jaringan LAN/Linux.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--color-border-subtle)]">
                  {['Google Cyber', 'BNSP / UKK', 'Threat Modeling', 'CSP & HSTS', 'SIEM', 'Linux'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono text-[var(--color-stone-muted)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 4. ABOUT SNAPSHOT + INTERACTIVE TRAIT DECK                            */}
        {/* ===================================================================== */}
        <section id="about" className="scroll-mt-24 pt-12 border-t border-[var(--color-border-subtle)]">
          <div className="mb-8">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-2">
              {isEnglish ? '03 · About' : '03 · Profil Singkat'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-[var(--color-paper-50)]">
              {isEnglish ? 'Systems-minded engineer from Bandung' : 'Rekayasa sistem berbasis bukti'}
            </h2>
          </div>

          <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 sm:p-8 rounded-2xl space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-[var(--color-border-subtle)]">
              <img
                src="/assets/profile-avatar.webp"
                alt="Adit Hardiansyah Surachman"
                loading="lazy"
                width="80"
                height="80"
                className="w-20 h-20 rounded-full object-cover object-top bg-[var(--color-canvas-850)] border border-[var(--color-border-strong)] shrink-0"
              />

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-semibold font-display text-[var(--color-paper-50)]">
                    Adit Hardiansyah Surachman
                  </h3>
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                  <div>
                    <span className="text-[11px] block text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Projects' : 'Proyek'}
                    </span>
                    <span className="font-medium text-[var(--color-paper-50)] text-sm">
                      {isEnglish ? '8 Systems' : '8 Sistem'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] block text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Credentials' : 'Sertifikasi'}
                    </span>
                    <span className="font-medium text-[var(--color-paper-50)] text-sm">
                      Google &amp; BNSP
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] block text-[var(--color-stone-subtle)]">
                      {isEnglish ? 'Education' : 'Pendidikan'}
                    </span>
                    <span className="font-medium text-[var(--color-paper-50)] text-sm">
                      STMIK Mardira ({isEnglish ? 'GPA 3.62' : 'IPK 3.62'})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 max-w-3xl">
              <p className="text-sm sm:text-base text-[var(--color-stone-muted)] leading-relaxed">
                {isEnglish
                  ? 'I am an Informatics Engineering graduate focused on full-stack web engineering, IT operations, and information security. My background spans municipal budget digitization at the Bandung Department of Trade and Industry, offline-first MSME mobile tools, and industrial machine operations.'
                  : 'Lulusan S1 Teknik Informatika STMIK Mardira Indonesia dengan fokus pada rekayasa web full-stack, operasional IT, dan keamanan informasi. Berpengalaman mendigitalisasi laporan anggaran di Dinas Perdagangan & Perindustrian Kota Bandung, membangun aplikasi UMKM offline-first, serta mengoperasikan sistem utilitas manufaktur.'}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <Link to={`${basePath}/about`} className="text-[var(--color-accent)] hover:underline font-medium">
                  {isEnglish ? 'Read full background →' : 'Baca riwayat lengkap →'}
                </Link>
                <Link to={`${basePath}/resume`} className="text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors">
                  {isEnglish ? 'Open Resume & PDF' : 'Buka Resume & PDF'}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[var(--color-border-subtle)] items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs text-[var(--color-accent)] block">
                  {isEnglish ? 'Current focus' : 'Fokus saat ini'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block mb-1">
                      {isEnglish ? 'Building' : 'Membangun'}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-paper-50)] font-medium block">
                      Lacakin &amp; Meracik Ide
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block mb-1">
                      {isEnglish ? 'Exploring' : 'Mendalami'}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-paper-50)] font-medium block">
                      Threat Modeling
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block mb-1">
                      {isEnglish ? 'Learning' : 'Mempelajari'}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-paper-50)] font-medium block">
                      Distributed Systems
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Trait Card Deck */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <button
                  type="button"
                  onClick={handleShuffleTrait}
                  aria-label={isEnglish ? 'Show next working principle' : 'Tampilkan prinsip kerja berikutnya'}
                  className="relative w-64 h-36 cursor-pointer select-none text-left"
                >
                  {traits.map((trait, tIdx) => {
                    const isActiveTrait = tIdx === traitIndex;
                    const nextTrait = (traitIndex + 1) % traits.length;
                    const isNext = tIdx === nextTrait;

                    let cardStyle = 'translate-x-4 translate-y-2 opacity-30 z-10';
                    if (isActiveTrait) {
                      cardStyle = 'translate-x-0 translate-y-0 opacity-100 z-30 border-[var(--color-accent)]';
                    } else if (isNext) {
                      cardStyle = 'translate-x-2 translate-y-1 opacity-65 z-20';
                    }

                    return (
                      <div
                        key={trait.title}
                        className={`absolute inset-0 p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-strong)] transition-[transform,opacity,border-color] duration-200 flex flex-col justify-between ${cardStyle}`}
                      >
                        <div>
                          <span className="font-mono text-[10px] text-[var(--color-accent)] block mb-1">
                            {isEnglish ? `Principle 0${tIdx + 1}` : `Prinsip 0${tIdx + 1}`}
                          </span>
                          <h4 className="font-display font-semibold text-base text-[var(--color-paper-50)]">
                            {trait.title}
                          </h4>
                        </div>
                        <p className="text-xs text-[var(--color-stone-muted)] leading-snug">
                          {trait.desc}
                        </p>
                      </div>
                    );
                  })}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 5. CREDENTIALS & RECOGNITION                                          */}
        {/* ===================================================================== */}
        <section id="awards" className="scroll-mt-24 pt-12 border-t border-[var(--color-border-subtle)]">
          <div className="mb-8">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-2">
              {isEnglish ? '04 · Credentials' : '04 · Kredensial & Sertifikasi'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-[var(--color-paper-50)]">
              {isEnglish ? 'Academic & Verified Certifications' : 'Pendidikan & Sertifikasi Resmi'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-7 flex flex-col justify-between space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-muted)] border border-[var(--color-accent-border)] flex items-center justify-center text-[var(--color-accent)]">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold font-display text-[var(--color-paper-50)] tabular-nums">
                  {isEnglish ? 'GPA 3.62 / 4.00' : 'IPK 3.62 / 4.00'}
                </h3>
                <p className="font-mono text-xs text-[var(--color-accent)] mt-1">
                  {isEnglish ? 'B.S. in Informatics Engineering · 2021–2025' : 'S1 Teknik Informatika · 2021–2025'}
                </p>
              </div>
              <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed">
                {isEnglish
                  ? 'Graduated from STMIK Mardira Indonesia with Honors (Sangat Memuaskan), focusing on software engineering, relational databases, and network security.'
                  : 'Menyelesaikan jenjang Sarjana Teknik Informatika di STMIK Mardira Indonesia dengan predikat Sangat Memuaskan.'}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="p-5 rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold font-display text-[var(--color-paper-50)]">
                      {isEnglish ? 'Bachelor of Computer Science (S.Kom.)' : 'Sarjana Komputer (S.Kom.)'}
                    </h4>
                    <p className="text-xs text-[var(--color-stone-muted)] mt-0.5 tabular-nums">
                      STMIK Mardira Indonesia · 2021–2025 · {isEnglish ? 'GPA 3.62 / 4.00' : 'IPK 3.62 / 4.00'}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/LQ1NNIQRM3Q1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent)] transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold font-display text-[var(--color-paper-50)] group-hover:text-[var(--color-accent)] transition-colors">
                      Google Cybersecurity Professional Certificate
                    </h4>
                    <p className="text-xs text-[var(--color-stone-muted)] mt-0.5">
                      {isEnglish
                        ? 'Google Career Certificates / Coursera · 2026 (Verify credential)'
                        : 'Google Career Certificates / Coursera · 2026 (Lihat verifikasi)'}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[var(--color-stone-muted)] group-hover:text-[var(--color-paper-50)] transition-colors shrink-0" aria-hidden="true" />
              </a>

              <div className="p-5 rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold font-display text-[var(--color-paper-50)]">
                      {isEnglish ? 'National Competency Certification (BNSP / UKK)' : 'Sertifikasi Kompetensi BNSP / UKK'}
                    </h4>
                    <p className="text-xs text-[var(--color-stone-muted)] mt-0.5">
                      {isEnglish
                        ? 'Precision Machining Engineering · PT. Indo Integral Sekawan · 2021'
                        : 'Teknik Pemesinan · PT. Indo Integral Sekawan · 2021'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 5b. MEASURED ENGINEERING OUTCOMES (Honest Evidence, No Fake Quotes)   */}
        {/* ===================================================================== */}
        <section id="endorsements" className="scroll-mt-24 pt-12 border-t border-[var(--color-border-subtle)]">
          <div className="mb-8">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-2">
              {isEnglish ? '05 · Outcomes' : '05 · Dampak Terukur'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-[var(--color-paper-50)]">
              {isEnglish ? 'Real-World Deployment Impact' : 'Hasil Implementasi Nyata'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {measuredOutcomes.map((item) => (
              <div
                key={item.index}
                className="p-6 rounded-2xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--color-stone-subtle)] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-accent)]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold font-display text-[var(--color-paper-50)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                  <span className="font-mono text-[11px] text-[var(--color-stone-subtle)]">
                    {item.context}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 6. CONTACT SECTION                                                    */}
        {/* ===================================================================== */}
        <section id="contact" className="scroll-mt-24 pt-12 border-t border-[var(--color-border-subtle)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs text-[var(--color-accent)] block">
                {isEnglish ? '06 · Contact' : '06 · Kontak'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-semibold font-display tracking-tight text-[var(--color-paper-50)] leading-[1.08]">
                {isEnglish ? 'Let’s work together' : 'Mari berkolaborasi'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-stone-muted)] leading-relaxed max-w-xl">
                {isEnglish
                  ? 'Open to full-time software engineering, IT support, web/mobile contract engagements, and security auditing roles.'
                  : 'Terbuka untuk peluang kerja full-time, kontrak rekayasa software, pengembangan web/mobile, IT support, dan audit keamanan sistem.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={resumeDownloadHref}
                  download={resumeDownloadName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] font-mono text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEnglish ? 'Download Resume (PDF)' : 'Unduh Resume (PDF)'}</span>
                </a>
                <Link
                  to={`${basePath}/resume`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas-900)] hover:bg-[var(--color-canvas-850)] text-[var(--color-paper-50)] font-mono text-xs font-medium transition-colors"
                >
                  <span>{isEnglish ? 'Resume Details →' : 'Detail Resume →'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {/* 01 Email */}
              <div className="p-4 rounded-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block">Email</span>
                    <span className="font-mono text-xs sm:text-sm font-medium text-[var(--color-paper-50)] block truncate">
                      adithardiansyah091@gmail.com
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg hover:bg-[var(--color-surface-ghost-hover)] text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors cursor-pointer"
                    aria-label={isEnglish ? 'Copy email' : 'Salin email'}
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-[var(--color-status-ok)]" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] tabular-nums">01</span>
                </div>
              </div>

              {/* 02 GitHub */}
              <a
                href="https://github.com/Wilhelm-art"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent)] flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block">GitHub</span>
                    <span className="font-mono text-xs sm:text-sm font-medium text-[var(--color-paper-50)] block truncate">
                      github.com/Wilhelm-art
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-stone-muted)] group-hover:text-[var(--color-paper-50)] transition-colors" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] tabular-nums">02</span>
                </div>
              </a>

              {/* 03 LinkedIn */}
              <a
                href="https://www.linkedin.com/in/adit-hardiansyah-surachman-b9aab1315/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent)] flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] block">LinkedIn</span>
                    <span className="font-mono text-xs sm:text-sm font-medium text-[var(--color-paper-50)] block truncate">
                      Adit Hardiansyah Surachman
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-stone-muted)] group-hover:text-[var(--color-paper-50)] transition-colors" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[var(--color-stone-subtle)] tabular-nums">03</span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setIsContactModalOpen(true)}
                className="w-full py-3 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-canvas-900)] hover:bg-[var(--color-paper-50)] hover:text-[var(--color-canvas-950)] text-[var(--color-paper-50)] font-mono text-xs font-medium transition-colors active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isEnglish ? 'Send a direct message →' : 'Kirim pesan langsung →'}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Scroll To Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={isEnglish ? 'Scroll to top' : 'Kembali ke atas'}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] text-[var(--color-paper-50)] flex items-center justify-center shadow-lg active:scale-95 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Interactive Contact Modal */}
      {isContactModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsContactModalOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={isEnglish ? 'Send a message' : 'Kirim pesan'}
        >
          <div className="relative w-full max-w-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] rounded-2xl p-6 sm:p-8 shadow-2xl animate-slideUp">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-[var(--color-surface-ghost)] hover:bg-[var(--color-surface-ghost-hover)] flex items-center justify-center text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors cursor-pointer"
              aria-label={isEnglish ? 'Close dialog' : 'Tutup dialog'}
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono text-xs text-[var(--color-accent)] block mb-1">
              {isEnglish ? 'Direct message' : 'Komunikasi langsung'}
            </span>
            <h3 className="text-2xl font-semibold font-display text-[var(--color-paper-50)] mb-2">
              {isEnglish ? 'Send a message' : 'Kirim pesan'}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-stone-muted)] mb-6">
              {isEnglish
                ? 'Fill in the details below to open a pre-filled email draft.'
                : 'Isi rincian di bawah untuk membuka draf email siap kirim.'}
            </p>

            <form onSubmit={handleSendModalMessage} className="space-y-4">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-1.5">
                  {isEnglish ? 'Full name' : 'Nama lengkap'}
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  maxLength={100}
                  value={modalName}
                  onChange={(e) => setModalName(e.target.value)}
                  placeholder={isEnglish ? 'Your name' : 'Nama Anda'}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-1.5">
                  {isEnglish ? 'Email address' : 'Alamat email'}
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  maxLength={120}
                  value={modalEmail}
                  onChange={(e) => setModalEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="modal-message" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-1.5">
                  {isEnglish ? 'Message' : 'Pesan'}
                </label>
                <textarea
                  id="modal-message"
                  required
                  rows={4}
                  maxLength={2500}
                  value={modalMessage}
                  onChange={(e) => setModalMessage(e.target.value)}
                  placeholder={isEnglish ? 'Project scope, role, or inquiry' : 'Gambaran proyek, posisi kerja, atau pertanyaan'}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(false)}
                  className="px-4 py-2 text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors cursor-pointer"
                >
                  {isEnglish ? 'Cancel' : 'Batal'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:opacity-90 text-xs font-mono font-medium transition-opacity active:scale-[0.98] flex items-center gap-2 cursor-pointer"
                >
                  <span>{isEnglish ? 'Send message' : 'Kirim pesan'}</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
