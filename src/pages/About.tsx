import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { ArrowUpRight, GraduationCap, ShieldCheck } from 'lucide-react';

export function About() {
  const { t } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');

  const skills = [
    {
      category: isEnglish ? 'Full-Stack Development' : 'Pengembangan Web & Mobile',
      items: ['React 19', 'Next.js 16', 'React Native & Expo', 'TypeScript', 'Tailwind CSS', 'Laravel 10 & PHP', 'Python', 'PostgreSQL & MySQL', 'Prisma ORM'],
    },
    {
      category: isEnglish ? 'Network Security & Systems' : 'Keamanan Jaringan & Sistem',
      items: ['Threat Modeling', 'SIEM & Log Monitoring', 'HTTP Hardening (CSP/HSTS)', 'LAN / WAN Configuration', 'Linux Administration', 'Docker'],
    },
    {
      category: isEnglish ? 'Operations & Industrial Standards' : 'Operasional & Standar Kerja',
      items: isEnglish
        ? ['Technical Documentation', 'Google Workspace & Excel', 'SOP & System Testing', 'Financial Accountability', 'OHS (K3) & 5S Discipline']
        : ['Manajemen Dokumen Teknis', 'Google Workspace & Excel', 'SOP & Pengujian Sistem', 'Akuntabilitas Laporan Keuangan', 'K3 Industri & Budaya 5S'],
    },
  ];

  const experience = [
    {
      role: isEnglish ? 'Lead Full-Stack Developer (Capstone Project)' : 'Lead Full-Stack Developer (Proyek Skripsi)',
      organization: isEnglish ? 'DKM AT-Tijaniyah Mosque' : 'DKM Masjid AT-Tijaniyah',
      period: isEnglish ? 'Mar – Aug 2025' : 'Mar – Agt 2025',
      location: isEnglish ? 'West Bandung' : 'Bandung Barat',
      description: isEnglish
        ? 'Designed and deployed an accountable cash-basis web ledger (Laravel 10, Tailwind CSS, MySQL) with live public transparency reports, prayer-time schedule, and scheduled database backups.'
        : 'Merancang dan mengimplementasikan sistem pembukuan kas digital masjid (Laravel 10, Tailwind CSS, MySQL) dengan laporan transparansi publik, jadwal salat otomatis, serta backup basis data berkala.',
    },
    {
      role: isEnglish ? 'IT Support & Data Administration Staff' : 'Staf IT Support & Administrasi Data',
      organization: isEnglish ? 'Department of Trade and Industry, Bandung City' : 'Dinas Perdagangan dan Perindustrian Kota Bandung',
      period: isEnglish ? 'Oct 2024 – Jan 2025' : 'Okt 2024 – Jan 2025',
      location: 'Bandung',
      description: isEnglish
        ? 'Engineered a web-based budget recapitulation ledger (PHP & MySQL) that accelerated financial reporting by 40% ahead of official audits (BPK), alongside daily IT helpdesk and LAN troubleshooting.'
        : 'Mengembangkan aplikasi rekapitulasi anggaran berbasis web (PHP & MySQL) yang mempercepat penyusunan laporan hingga 40% menjelang audit BPK, serta menangani IT helpdesk dan jaringan LAN kantor.',
    },
    {
      role: isEnglish ? 'Industrial Steam Boiler Operator' : 'Operator Boiler & Sistem Utilitas',
      organization: 'PT. Lestari Makaroni',
      period: isEnglish ? 'Jun – Aug 2023' : 'Jun – Agt 2023',
      location: isEnglish ? 'West Bandung' : 'Bandung Barat',
      description: isEnglish
        ? 'Operated and monitored industrial steam boiler pressure gauges, water levels, and preventive maintenance protocols under strict OHS (K3) standards with a 100% Zero Accident record.'
        : 'Mengoperasikan dan memantau tekanan manometer, level air, suhu burner, serta SOP perawatan preventif ketel uap industri sesuai standar K3 dengan rekor 100% Zero Accident.',
    },
    {
      role: isEnglish ? 'Production & Machining Operator' : 'Operator Produksi & Pemesinan',
      organization: 'PT. Bahagia Sejahtera Metalindo',
      period: isEnglish ? 'Aug – Sep 2020' : 'Agt – Sep 2020',
      location: isEnglish ? 'West Bandung' : 'Bandung Barat',
      description: isEnglish
        ? 'Operated industrial metal fabrication machines according to engineering drawings and conducted in-process Quality Control using vernier calipers under 5S workplace standards.'
        : 'Menjalankan operasional mesin pemesinan logam presisi sesuai gambar teknik serta inspeksi mutu (QC) menggunakan jangka sorong berdasarkan standar kerja 5S.',
    },
  ];

  return (
    <>
      <PageHead title={`${t('about.title')} | Adit Hardiansyah Surachman`} description={t('about.summary')} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="animate-slideUp">
          {/* Header */}
          <header className="border-b border-[var(--color-border-subtle)] pb-10 mb-12">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">
              {isEnglish ? 'Biographical overview' : 'Ringkasan profil'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-5">
              {t('about.title')}
            </h1>
            <p className="text-base sm:text-lg text-[var(--color-stone-muted)] leading-relaxed max-w-3xl">
              {t('about.summary')}
            </p>
          </header>

          <div className="space-y-16">
            {/* Experience Section */}
            <section className="border-b border-[var(--color-border-subtle)] pb-14">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold font-display text-[var(--color-paper-50)]">
                  {t('about.experience')}
                </h2>
                <span className="font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                  2020 – 2025
                </span>
              </div>

              <div className="divide-y divide-[var(--color-border-subtle)]">
                {experience.map((item) => (
                  <div key={`${item.organization}-${item.period}`} className="py-7 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-4">
                      <span className="font-mono text-xs text-[var(--color-accent)] block mb-1 tabular-nums">
                        {item.period}
                      </span>
                      <h3 className="text-base font-semibold font-display text-[var(--color-paper-50)]">
                        {item.role}
                      </h3>
                      <p className="text-xs font-mono text-[var(--color-stone-muted)] mt-1">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    <div className="md:col-span-8">
                      <p className="text-sm text-[var(--color-stone-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Certifications Section */}
            <section className="border-b border-[var(--color-border-subtle)] pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Education */}
                <div>
                  <h2 className="text-2xl font-semibold font-display text-[var(--color-paper-50)] mb-6 flex items-center gap-2.5">
                    <GraduationCap className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{t('about.education')}</span>
                  </h2>

                  <div className="space-y-4">
                    <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold text-[var(--color-paper-50)]">
                          STMIK Mardira Indonesia
                        </span>
                        <span className="font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                          2021 – 2025
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-stone-muted)] mb-3 leading-relaxed">
                        {isEnglish ? 'B.S. in Informatics Engineering · Bandung, Indonesia' : 'S1 Teknik Informatika · Bandung, Indonesia'}
                      </p>
                      <div className="inline-block px-3 py-1 text-xs font-mono bg-[var(--color-canvas-850)] text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] rounded-md font-medium tabular-nums">
                        {isEnglish ? 'GPA: 3.62 / 4.00 (Honors)' : 'IPK: 3.62 / 4.00 (Sangat Memuaskan)'}
                      </div>
                    </div>

                    <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold text-[var(--color-paper-50)]">
                          SMK Mahardhika Batujajar
                        </span>
                        <span className="font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                          2018 – 2021
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-stone-muted)] mb-3 leading-relaxed">
                        {isEnglish ? 'Mechanical Machining Engineering · West Bandung' : 'Teknik Pemesinan · Bandung Barat'}
                      </p>
                      <div className="inline-block px-3 py-1 text-xs font-mono bg-[var(--color-canvas-850)] text-[var(--color-paper-50)] border border-[var(--color-border-subtle)] rounded-md font-medium tabular-nums">
                        {isEnglish ? 'Average Score: 81.79 / 100' : 'Nilai Rata-rata: 81,79 / 100'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h2 className="text-2xl font-semibold font-display text-[var(--color-paper-50)] mb-6 flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{t('about.certifications')}</span>
                  </h2>

                  <div className="space-y-4">
                    <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold text-[var(--color-paper-50)]">
                          Google Cybersecurity Certificate
                        </span>
                        <span className="font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                          2026
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-stone-muted)] mb-4 leading-relaxed">
                        {isEnglish
                          ? 'Issued by Google (Coursera Verified) · Network Defense, Threat Detection, SIEM & Python.'
                          : 'Penerbit: Google (Coursera Verified) · Keamanan Jaringan, Deteksi Ancaman, SIEM & Python.'}
                      </p>
                      <a
                        href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/LQ1NNIQRM3Q1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-accent)] hover:underline"
                      >
                        <span>{isEnglish ? 'Verify credential' : 'Verifikasi sertifikat'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl">
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold text-[var(--color-paper-50)]">
                          {isEnglish ? 'BNSP / UKK Competency Certificate' : 'Sertifikasi BNSP / UKK'}
                        </span>
                        <span className="font-mono text-xs text-[var(--color-stone-muted)] tabular-nums">
                          2021
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-stone-muted)] leading-relaxed">
                        {isEnglish
                          ? 'National Competency Certification in Precision Machining · PT. Indo Integral Sekawan.'
                          : 'Uji Kompetensi Keahlian Teknik Pemesinan · PT. Indo Integral Sekawan (Standar SKKNI).'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Technical Skills Section */}
            <section>
              <h2 className="text-2xl font-semibold font-display text-[var(--color-paper-50)] mb-8">
                {t('about.skills')}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skills.map((group) => (
                  <div
                    key={group.category}
                    className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-xl"
                  >
                    <h3 className="text-xs font-mono text-[var(--color-paper-50)] pb-3 mb-4 border-b border-[var(--color-border-subtle)] font-medium">
                      {group.category}
                    </h3>
                    <ul className="space-y-2">
                      {group.items.map((skill) => (
                        <li key={skill} className="text-xs font-mono text-[var(--color-stone-muted)] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" aria-hidden="true" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
