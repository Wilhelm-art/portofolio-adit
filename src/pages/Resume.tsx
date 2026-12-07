import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageHead } from '../components/PageHead';
import {
  Download,
  ExternalLink,
  FileText,
  ListChecks,
  GraduationCap,
  ShieldCheck,
  Briefcase,
  Code2,
  Copy,
  Check,
  Mail,
  MapPin,
  Github,
  Globe,
} from 'lucide-react';

export function Resume() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/') || Boolean(i18n?.language?.startsWith('en'));

  const [activeTab, setActiveTab] = useState<'pdf' | 'ats'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'ats';
    }
    return 'pdf';
  });

  const [pdfLang, setPdfLang] = useState<'id' | 'en'>(isEnglish ? 'en' : 'id');

  useEffect(() => {
    setPdfLang(isEnglish ? 'en' : 'id');
  }, [isEnglish]);

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const cvVersion = 'v=20261207';
  const cvIdFile = `/resume/CV_Adit_Hardiansyah_Surachman_ID.pdf?${cvVersion}`;
  const cvEnFile = `/resume/CV_Adit_Hardiansyah_Surachman_EN.pdf?${cvVersion}`;

  const activePdfUrl = pdfLang === 'en' ? cvEnFile : cvIdFile;
  const activePdfName = pdfLang === 'en' ? 'CV_Adit_Hardiansyah_Surachman_EN.pdf' : 'CV_Adit_Hardiansyah_Surachman_ID.pdf';
  const activePdfSize = pdfLang === 'en' ? '100.4 KB' : '98.1 KB';

  const resumeIdUrl = 'https://drive.google.com/file/d/1PPRLUeM_r5TaoEL6X1iz0uMx1xJ3EwNo/view?usp=sharing';
  const resumeEnUrl = 'https://drive.google.com/file/d/1w6BHPLNlXkpx9VXiTWjowLf6KCGfDGH3/view?usp=sharing';

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <>
      <PageHead title={`${t('resume.title')} | Adit Hardiansyah Surachman`} description={t('resume.subtitle')} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="animate-slideUp">
          {/* Header */}
          <header className="border-b border-[var(--color-border-subtle)] pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs text-[var(--color-accent)] flex items-center gap-1.5 mb-3">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEnglish ? 'Verified Harvard ATS CV' : 'Dokumen CV Asli · Format ATS Harvard'}</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-3">
                {t('resume.title')}
              </h1>
              <p className="text-sm sm:text-base text-[var(--color-stone-muted)] max-w-xl leading-relaxed">
                {t('resume.subtitle')}
              </p>
            </div>

            {/* Primary & Secondary Download Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={cvIdFile}
                download="CV_Adit_Hardiansyah_Surachman_ID.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium bg-[var(--color-accent-btn)] text-white hover:bg-[var(--color-accent-btn-hover)] rounded-lg transition-colors active:scale-[0.98]"
                title="Unduh CV Asli Bahasa Indonesia"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEnglish ? 'Download CV (ID)' : 'Unduh CV (ID)'}</span>
              </a>

              <a
                href={cvEnFile}
                download="CV_Adit_Hardiansyah_Surachman_EN.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium border border-[var(--color-border-strong)] bg-[var(--color-canvas-900)] hover:bg-[var(--color-canvas-850)] text-[var(--color-paper-50)] rounded-lg transition-colors active:scale-[0.98]"
                title="Download Authentic English CV"
              >
                <Download className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Download CV (EN)</span>
              </a>

              <a
                href={pdfLang === 'en' ? resumeEnUrl : resumeIdUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] transition-colors"
                title="Google Drive Mirror"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Drive</span>
              </a>
            </div>
          </header>

          {/* View Mode Tabs & Document Language Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="inline-flex p-1 rounded-xl bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)]">
              <button
                type="button"
                onClick={() => setActiveTab('pdf')}
                aria-pressed={activeTab === 'pdf'}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === 'pdf'
                    ? 'bg-[var(--color-accent-btn)] text-white font-medium'
                    : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEnglish ? 'Authentic PDF Preview' : 'Pratinjau PDF Asli'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ats')}
                aria-pressed={activeTab === 'ats'}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === 'ats'
                    ? 'bg-[var(--color-accent-btn)] text-white font-medium'
                    : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEnglish ? 'Interactive ATS View' : 'Format ATS Interaktif'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[var(--color-stone-muted)] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{isEnglish ? 'Document:' : 'Dokumen:'}</span>
              </span>
              <div className="inline-flex p-0.5 rounded-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-subtle)]">
                <button
                  type="button"
                  onClick={() => setPdfLang('id')}
                  aria-pressed={pdfLang === 'id'}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    pdfLang === 'id'
                      ? 'bg-[var(--color-accent-btn)] text-white font-medium'
                      : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
                  }`}
                >
                  Indonesia
                </button>
                <button
                  type="button"
                  onClick={() => setPdfLang('en')}
                  aria-pressed={pdfLang === 'en'}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    pdfLang === 'en'
                      ? 'bg-[var(--color-accent-btn)] text-white font-medium'
                      : 'text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* TAB 1: Native Local PDF Viewer */}
          {activeTab === 'pdf' && (
            <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas-850)] text-xs font-mono text-[var(--color-stone-muted)] gap-2">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-status-ok)] shrink-0" aria-hidden="true" />
                  <span className="truncate font-medium text-[var(--color-paper-50)]">{activePdfName}</span>
                  <span className="hidden md:inline text-[var(--color-stone-subtle)] tabular-nums">· {activePdfSize}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={activePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-paper-50)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{isEnglish ? 'Open tab' : 'Buka tab'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <span className="text-[var(--color-border-strong)]">|</span>
                  <a
                    href={activePdfUrl}
                    download={activePdfName}
                    className="text-[var(--color-accent)] hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    <span>{isEnglish ? 'Download' : 'Unduh'}</span>
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Desktop Embedded PDF */}
              <div className="hidden sm:flex relative w-full h-[840px] bg-[var(--color-canvas-950)] flex-col items-center justify-center">
                <object
                  key={activePdfUrl}
                  data={`${activePdfUrl}#view=FitH&toolbar=0&navpanes=0`}
                  type="application/pdf"
                  className="w-full h-full border-0"
                  aria-label={`Curriculum Vitae Adit Hardiansyah Surachman (${pdfLang.toUpperCase()})`}
                >
                  <iframe
                    src={`${activePdfUrl}#view=FitH`}
                    className="w-full h-full border-0"
                    title={`Resume PDF Adit Hardiansyah Surachman (${pdfLang.toUpperCase()})`}
                  >
                    <div className="p-8 text-center max-w-md mx-auto">
                      <FileText className="w-10 h-10 text-[var(--color-accent)] mx-auto mb-3" />
                      <h3 className="text-base font-semibold text-[var(--color-paper-50)] mb-1">
                        {isEnglish ? 'PDF preview unavailable' : 'Pratinjau PDF tidak didukung'}
                      </h3>
                      <p className="text-xs text-[var(--color-stone-muted)] mb-4">
                        {isEnglish
                          ? 'Download the PDF directly or switch to the Interactive ATS View.'
                          : 'Silakan unduh file PDF langsung atau buka tab Format ATS Interaktif.'}
                      </p>
                      <a
                        href={activePdfUrl}
                        download={activePdfName}
                        className="inline-block px-4 py-2 text-xs font-mono font-medium bg-[var(--color-accent-btn)] text-white rounded-lg"
                      >
                        {isEnglish ? 'Download PDF' : 'Unduh PDF'}
                      </a>
                    </div>
                  </iframe>
                </object>
              </div>

              {/* Mobile Document Card */}
              <div className="sm:hidden p-6 bg-[var(--color-canvas-950)] text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-14 h-14 rounded-xl bg-[var(--color-accent-muted)] border border-[var(--color-accent-border)] flex items-center justify-center text-[var(--color-accent)]">
                  <FileText className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 max-w-xs">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[var(--color-status-ok-bg)] text-[var(--color-status-ok)] border border-[var(--color-status-ok-border)] text-[11px] font-mono tabular-nums">
                    <span>{isEnglish ? 'Official PDF' : 'PDF Resmi'} · {activePdfSize}</span>
                  </div>
                  <h3 className="text-base font-semibold font-display text-[var(--color-paper-50)]">
                    {activePdfName}
                  </h3>
                  <p className="text-xs text-[var(--color-stone-muted)] leading-relaxed">
                    {isEnglish
                      ? 'Open the PDF full screen or read the structured ATS version below.'
                      : 'Buka dokumen PDF di layar penuh atau baca versi teks ATS di bawah.'}
                  </p>
                </div>

                <div className="w-full max-w-xs space-y-2.5 pt-1">
                  <a
                    href={activePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-lg bg-[var(--color-accent-btn)] text-white text-xs font-mono font-medium flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{isEnglish ? 'Open PDF full screen' : 'Buka PDF layar penuh'}</span>
                  </a>

                  <a
                    href={activePdfUrl}
                    download={activePdfName}
                    className="w-full py-2.5 px-4 rounded-lg bg-[var(--color-canvas-900)] border border-[var(--color-border-strong)] text-[var(--color-paper-50)] text-xs font-mono font-medium flex items-center justify-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{isEnglish ? 'Download PDF' : 'Unduh PDF'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveTab('ats')}
                    className="w-full py-2.5 px-4 rounded-lg bg-[var(--color-surface-ghost)] border border-[var(--color-border-subtle)] text-[var(--color-accent)] text-xs font-mono font-medium flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEnglish ? 'Read ATS text view' : 'Baca format ATS'}</span>
                  </button>
                </div>
              </div>

              <div className="hidden sm:block p-3 bg-[var(--color-canvas-850)] border-t border-[var(--color-border-subtle)] text-center text-xs text-[var(--color-stone-muted)]">
                <span>{isEnglish ? 'Prefer structured HTML text?' : 'Ingin membaca versi teks terstruktur?'} </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('ats')}
                  className="text-[var(--color-accent)] font-medium hover:underline cursor-pointer"
                >
                  {isEnglish ? 'Read structured text version' : 'Lihat versi teks terstruktur'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Interactive ATS Web CV (100% Synced with Authentic PDF) */}
          {activeTab === 'ats' && (
            <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] rounded-2xl p-6 sm:p-10 space-y-8">
              <div className="border-b border-[var(--color-border-subtle)] pb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold font-display text-[var(--color-paper-50)] tracking-tight">
                  ADIT HARDIANSYAH SURACHMAN
                </h2>
                <p className="text-sm font-mono text-[var(--color-accent)] font-medium mt-1">
                  {pdfLang === 'en'
                    ? 'IT Support Specialist · Software Engineer · Manufacturing Operations'
                    : 'IT Support · Software Engineer · Operasional Manufaktur'}
                </p>

                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-4 text-xs font-mono text-[var(--color-stone-muted)]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    {pdfLang === 'en' ? 'West Bandung, West Java, Indonesia' : 'Bandung Barat, Jawa Barat, Indonesia'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('adithardiansyah091@gmail.com', 'email')}
                    className="flex items-center gap-1.5 hover:text-[var(--color-paper-50)] transition-colors cursor-pointer"
                    title="Copy email"
                  >
                    <Mail className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>adithardiansyah091@gmail.com</span>
                    {copiedField === 'email' ? (
                      <Check className="w-3 h-3 text-[var(--color-status-ok)]" />
                    ) : (
                      <Copy className="w-3 h-3 opacity-60" />
                    )}
                  </button>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://www.linkedin.com/in/adit-hardiansyah-surachman-b9aab1315/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-accent)] hover:underline"
                  >
                    LinkedIn
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://github.com/Wilhelm-art"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[var(--color-accent)] hover:underline"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>github.com/Wilhelm-art</span>
                  </a>
                </div>
              </div>

              {/* 1. Profile */}
              <div>
                <h3 className="font-mono text-xs text-[var(--color-accent)] font-medium mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>{pdfLang === 'en' ? 'PROFILE' : 'PROFIL'}</span>
                </h3>
                <p className="text-sm text-[var(--color-paper-50)] leading-relaxed bg-[var(--color-canvas-850)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
                  {pdfLang === 'en'
                    ? 'Bachelor of Computer Science in Informatics Engineering (GPA 3.62/4.00) from STMIK Mardira Indonesia with a vocational background in Mechanical Machining. Experienced as an IT Support Staff at the Department of Trade and Industry of Bandung City digitizing budget reporting, and as an industrial boiler and production machinery operator. Proficient in full-stack web development (PHP, Laravel, React, MySQL), LAN troubleshooting, Google Cybersecurity certified, and disciplined in OHS (K3) & 5S standards.'
                    : 'Lulusan S1 Teknik Informatika (IPK 3,62/4,00) STMIK Mardira Indonesia berlatar belakang kejuruan SMK Teknik Pemesinan. Berpengalaman sebagai Staf IT di Dinas Perdagangan dan Perindustrian Kota Bandung dalam digitalisasi pelaporan anggaran, serta operator boiler dan mesin produksi industri manufaktur. Menguasai pengembangan web (PHP, Laravel, React, MySQL), troubleshooting jaringan LAN, bersertifikasi Google Cybersecurity, serta disiplin menerapkan SOP K3 & 5S.'}
                </p>
              </div>

              {/* 2. Education */}
              <div>
                <h3 className="font-mono text-xs text-[var(--color-accent)] font-medium mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>{pdfLang === 'en' ? 'EDUCATION' : 'PENDIDIKAN'}</span>
                </h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        STMIK Mardira Indonesia — Bandung, Jawa Barat
                      </h4>
                      <p className="text-xs text-[var(--color-stone-muted)] mt-0.5 tabular-nums">
                        {pdfLang === 'en' ? 'Bachelor of Informatics Engineering · Jul 2021 – Oct 2025' : 'Sarjana Teknik Informatika · Jul 2021 – Okt 2025'}
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-status-ok-bg)] text-[var(--color-status-ok)] border border-[var(--color-status-ok-border)] self-start sm:self-auto font-medium tabular-nums">
                      {pdfLang === 'en' ? 'GPA: 3.62 / 4.00' : 'IPK: 3,62 / 4,00'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        SMK Mahardhika Batujajar — Bandung Barat, Jawa Barat
                      </h4>
                      <p className="text-xs text-[var(--color-stone-muted)] mt-0.5 tabular-nums">
                        {pdfLang === 'en' ? 'Mechanical Machining Engineering · Jul 2018 – Jun 2021' : 'Teknik Pemesinan · Jul 2018 – Jun 2021'}
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-canvas-900)] text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] self-start sm:self-auto tabular-nums">
                      {pdfLang === 'en' ? 'Score: 81.79 / 100' : 'Nilai: 81,79 / 100'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Work Experience */}
              <div>
                <h3 className="font-mono text-xs text-[var(--color-accent)] font-medium mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>{pdfLang === 'en' ? 'WORK EXPERIENCE' : 'PENGALAMAN KERJA'}</span>
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        {pdfLang === 'en' ? 'IT Support & Data Administrator' : 'Staf IT Support & Administrasi Data'}
                      </h4>
                      <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                        {pdfLang === 'en' ? 'Oct 2024 – Jan 2025' : 'Okt 2024 – Jan 2025'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--color-stone-muted)] mb-2.5">
                      {pdfLang === 'en' ? 'Department of Trade and Industry of Bandung City · Bandung, West Java' : 'Dinas Perdagangan dan Perindustrian Kota Bandung · Bandung, Jawa Barat'}
                    </p>
                    <ul className="text-xs text-[var(--color-stone-muted)] leading-relaxed list-disc list-inside space-y-1">
                      <li>
                        {pdfLang === 'en'
                          ? 'Developed a web-based budget data recapitulation application (PHP & MySQL), automating cross-divisional calculations and accelerating report preparation by 40%.'
                          : 'Mengembangkan aplikasi rekapitulasi data anggaran berbasis web (PHP & MySQL), mengotomasi kalkulasi manual lintas bidang dinas dan mempercepat penyusunan laporan keuangan hingga 40%.'}
                      </li>
                      <li>
                        {pdfLang === 'en'
                          ? 'Eliminated potential financial reporting discrepancies ahead of official state audits (BPK) via automated form validation and centralized database reconciliation.'
                          : 'Mengeliminasi potensi deviasi data anggaran menjelang audit resmi BPK melalui validasi formulir otomatis dan rekonsiliasi basis data terpusat.'}
                      </li>
                      <li>
                        {pdfLang === 'en'
                          ? 'Delivered IT Helpdesk support: resolved workstation hardware/software issues, managed LAN networks, and maintained 99%+ equipment uptime.'
                          : 'Menangani IT Helpdesk: pemeliharaan workstation staf (hardware/software), konfigurasi jaringan lokal (LAN), dan memastikan 99%+ uptime perangkat kerja.'}
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        {pdfLang === 'en' ? 'Lead Full-Stack Developer (Thesis Project)' : 'Lead Full-Stack Developer (Proyek Skripsi)'}
                      </h4>
                      <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                        {pdfLang === 'en' ? 'Mar 2025 – Aug 2025' : 'Mar 2025 – Agt 2025'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--color-stone-muted)] mb-2.5">
                      {pdfLang === 'en' ? 'DKM AT-Tijaniyah Mosque · West Bandung, West Java' : 'DKM Masjid AT-Tijaniyah · Bandung Barat, Jawa Barat'}
                    </p>
                    <ul className="text-xs text-[var(--color-stone-muted)] leading-relaxed list-disc list-inside space-y-1">
                      <li>
                        {pdfLang === 'en'
                          ? 'Designed a web financial platform (Laravel 10, Tailwind CSS, MySQL) digitizing manual bookkeeping into cash-basis accounting with automated database backups.'
                          : 'Merancang sistem kas web (Laravel 10, Tailwind CSS, MySQL) yang mendigitalisasi 100% pembukuan manual menjadi akuntansi berbasis kas dengan backup database berkala.'}
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        {pdfLang === 'en' ? 'Boiler Operator' : 'Operator Boiler'}
                      </h4>
                      <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                        {pdfLang === 'en' ? 'Jun 2023 – Aug 2023' : 'Jun 2023 – Agt 2023'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--color-stone-muted)] mb-2.5">
                      {pdfLang === 'en' ? 'PT. Lestari Makaroni · West Bandung, West Java' : 'PT. Lestari Makaroni · Bandung Barat, Jawa Barat'}
                    </p>
                    <ul className="text-xs text-[var(--color-stone-muted)] leading-relaxed list-disc list-inside space-y-1">
                      <li>
                        {pdfLang === 'en'
                          ? 'Operated and monitored industrial steam boiler pressure gauges, water levels, and burner temperatures in compliance with OHS (K3) standards.'
                          : 'Mengoperasikan dan memantau tekanan kerja, level air ketel, dan suhu burner sistem ketel uap industri sesuai standar keselamatan kerja (K3).'}
                      </li>
                      <li>
                        {pdfLang === 'en'
                          ? 'Executed scheduled preventive maintenance (routine blowdown, burner cleaning, safety valve inspections) with a 100% Zero Accident record.'
                          : 'Menjalankan SOP perawatan preventif berkala (blowdown rutin, pembersihan burner, inspeksi valve) dengan rekor 100% Zero Accident.'}
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        {pdfLang === 'en' ? 'Production Operator (Machining)' : 'Operator Produksi (Pemesinan)'}
                      </h4>
                      <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                        {pdfLang === 'en' ? 'Aug 2020 – Sep 2020' : 'Agt 2020 – Sep 2020'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--color-stone-muted)] mb-2.5">
                      {pdfLang === 'en' ? 'PT. Bahagia Sejahtera Metalindo · West Bandung, West Java' : 'PT. Bahagia Sejahtera Metalindo · Bandung Barat, Jawa Barat'}
                    </p>
                    <ul className="text-xs text-[var(--color-stone-muted)] leading-relaxed list-disc list-inside space-y-1">
                      <li>
                        {pdfLang === 'en'
                          ? 'Operated metal cutting and plate forming machinery and conducted in-process Quality Control using vernier calipers under 5S workplace standards.'
                          : 'Mengoperasikan mesin pemotongan dan pembentukan pelat baja serta inspeksi Quality Control menggunakan jangka sorong berdasarkan budaya kerja 5S.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4. Featured Technical Projects (Synced with Authentic PDF) */}
              <div>
                <h3 className="font-mono text-xs text-[var(--color-accent)] font-medium mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  <span>{pdfLang === 'en' ? 'KEY TECHNICAL PROJECTS' : 'PROYEK TEKNIS UNGGULAN'}</span>
                </h3>
                <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                      {pdfLang === 'en' ? 'Meracik-Ide, Lacakin & SaveTok — Mobile & Web Applications' : 'Meracik-Ide, Lacakin & SaveTok — Aplikasi Mobile & Web'}
                    </h4>
                    <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                      2024 – 2026
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[var(--color-stone-muted)] mb-2.5">
                    github.com/Wilhelm-art · Bandung, Jawa Barat
                  </p>
                  <ul className="text-xs text-[var(--color-stone-muted)] leading-relaxed list-disc list-inside space-y-1">
                    <li>
                      <strong className="text-[var(--color-paper-50)]">Meracik-Ide:</strong>{' '}
                      {pdfLang === 'en'
                        ? 'Built an offline-first business calculation mobile engine for MSMEs using React Native & TypeScript featuring COGS (HPP), 3-tier pricing, asset amortization, and daily BEP tracking.'
                        : 'Membangun aplikasi mobile kalkulasi bisnis UMKM dengan React Native & TypeScript mencakup HPP, harga jual 3-tier, penyusutan aset, dan pelacakan BEP harian.'}
                    </li>
                    <li>
                      <strong className="text-[var(--color-paper-50)]">Lacakin:</strong>{' '}
                      {pdfLang === 'en'
                        ? 'Engineered a 100% offline personal finance app with Google ML Kit on-device OCR receipt scanning, SQLite atomic ledger, and biometric app lock.'
                        : 'Merancang aplikasi keuangan pribadi 100% offline dengan pemindaian struk Google ML Kit OCR on-device, buku besar SQLite, dan kunci biometrik.'}
                    </li>
                    <li>
                      <strong className="text-[var(--color-paper-50)]">SaveTok:</strong>{' '}
                      {pdfLang === 'en'
                        ? 'Developed a stateless, watermark-free HD media downloader web utility using React 19, Vite, and Express.js.'
                        : 'Mengembangkan utilitas web pengunduh video HD tanpa watermark berarsitektur stateless menggunakan React 19, Vite, dan Express.js.'}
                    </li>
                  </ul>
                </div>
              </div>

              {/* 5. Certifications */}
              <div>
                <h3 className="font-mono text-xs text-[var(--color-accent)] font-medium mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{pdfLang === 'en' ? 'CERTIFICATIONS & LICENSES' : 'SERTIFIKASI & LISENSI'}</span>
                </h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        Google Cybersecurity Professional Certificate
                      </h4>
                      <p className="text-xs text-[var(--color-stone-muted)] mt-0.5 tabular-nums">
                        Google Career Certificates / Coursera · 2026
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-accent-muted)] text-[var(--color-accent)] border border-[var(--color-accent-border)] self-start sm:self-auto font-medium">
                      Verified
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--color-paper-50)]">
                        {pdfLang === 'en'
                          ? 'National Competency Certification (UKK) in Machining Engineering'
                          : 'Sertifikat Uji Kompetensi Keahlian (UKK) Teknik Pemesinan'}
                      </h4>
                      <p className="text-xs text-[var(--color-stone-muted)] mt-0.5 tabular-nums">
                        PT. Indo Integral Sekawan · 2021
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-canvas-900)] text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] self-start sm:self-auto font-medium">
                      {pdfLang === 'en' ? 'Certified' : 'UKK Resmi'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
