import { Project } from './types';

export const projects: Project[] = [
  {
    id: 'disdagin-keuangan-web',
    title: 'SIPK DISDAGIN Kota Bandung',
    tagline: 'Regional budget & municipal treasury management system',
    taglineId: 'Sistem pengelolaan anggaran daerah & kas dinas pemerintahan',
    problem:
      'The Municipal Department of Trade and Industry needed a centralized, sub-second financial system to track budgeting, revenue, and municipal expenditures with strict role-based access control (RBAC).',
    problemId:
      'Dinas Perdagangan dan Perindustrian Kota Bandung membutuhkan sistem keuangan terpusat yang cepat untuk melacak realisasi anggaran, pendapatan, dan belanja dinas dengan kontrol akses berbasis peran (RBAC).',
    solution:
      'Architected a cloud ledger with Laravel 10, Supabase PostgreSQL, role-based access control (Admin & Department Head), sub-second query execution (0.3s), and official PDF/Excel report exports.',
    solutionId:
      'Membangun buku besar cloud dengan Laravel 10, Supabase PostgreSQL, kontrol akses peran (Admin & Kadis), eksekusi kueri sub-detik (0,3 detik), serta ekspor laporan resmi PDF/Excel.',
    stack: ['Laravel 10', 'Supabase PostgreSQL', 'Tailwind CSS', 'PHP 8.2'],
    impact:
      'Cut cross-divisional budget reporting turnaround by 40% with sub-second query latency (0.3s) and audit-ready validation.',
    impactId:
      'Mempercepat penyusunan laporan anggaran lintas bidang hingga 40% dengan latensi kueri 0,3 detik dan validasi siap audit BPK.',
    repoUrl: 'https://github.com/Wilhelm-art/disdagin-keuangan-web',
    screenshot: '/projects/disdagin.webp',
    category: 'system',
    featured: true,
  },
  {
    id: 'gadget-vault',
    title: 'GadgetVault',
    tagline: 'Verified marketplace for flagship gadgets',
    taglineId: 'Marketplace terverifikasi untuk perangkat gadget flagship',
    problem:
      'Buying and selling high-value electronics locally lacked a verified platform with structured seller KYC checks and modern web security controls.',
    problemId:
      'Transaksi jual beli gadget bernilai tinggi secara lokal belum memiliki platform terverifikasi dengan alur KYC penjual dan pengamanan web yang ketat.',
    solution:
      'Built a full-stack marketplace with OTP-verified registration, admin KYC review dashboard, strict Zod schema validation, and hardened HTTP security headers (HSTS, CSP).',
    solutionId:
      'Membangun marketplace full-stack dengan registrasi OTP, dasbor verifikasi KYC admin, validasi skema Zod ketat, serta penguatan HTTP security headers (HSTS, CSP).',
    stack: ['Next.js 16', 'Prisma', 'PostgreSQL', 'NextAuth v5', 'Zustand', 'Zod', 'Tailwind CSS'],
    impact:
      'Delivered an end-to-end verified trading workflow with role-isolated admin KYC controls and hardened transport security.',
    impactId:
      'Menghadirkan alur transaksi aman dengan kontrol verifikasi KYC terisolasi dan standar keamanan header produksi.',
    repoUrl: 'https://github.com/Wilhelm-art/gadget-vault',
    screenshot: '/projects/gadget-vault.webp',
    category: 'web',
    featured: true,
  },
  {
    id: 'lacakin',
    title: 'Lacakin',
    tagline: 'Offline-first personal finance & on-device OCR receipt scanner',
    taglineId: 'Aplikasi keuangan pribadi offline-first & pemindai struk OCR on-device',
    problem:
      'Users needed a private, zero-cloud personal finance tracker capable of digitizing physical receipts without exposing financial records or requiring internet connectivity.',
    problemId:
      'Pengguna membutuhkan pencatat keuangan pribadi tanpa cloud yang mampu mendigitalisasi struk fisik secara instan tanpa mengirim data sensitif ke server luar.',
    solution:
      'Engineered an offline-first Android application with on-device Google ML Kit OCR receipt scanning, multi-wallet atomic SQLite ledger, recurring bill reminders, and biometric app lock.',
    solutionId:
      'Merancang aplikasi Android offline-first dengan pemindaian struk Google ML Kit OCR on-device, buku besar SQLite multi-dompet, pengingat tagihan berkala, dan kunci biometrik.',
    stack: ['React Native', 'Expo', 'Google ML Kit OCR', 'SQLite', 'TypeScript', 'Tailwind CSS'],
    impact:
      'Delivered 100% local data privacy with sub-second on-device receipt parsing and zero cloud telemetry.',
    impactId:
      'Menjamin 100% privasi data lokal dengan pembacaan struk sub-detik langsung di perangkat tanpa telemetri cloud.',
    liveUrl: 'https://github.com/Wilhelm-art/lacakin/releases/latest',
    repoUrl: 'https://github.com/Wilhelm-art/lacakin',
    screenshot: '/projects/lacakin.webp',
    category: 'mobile',
    featured: true,
  },
  {
    id: 'meracik-ide',
    title: 'Meracik Ide',
    tagline: 'Mobile business calculation engine for Indonesian MSMEs (UMKM)',
    taglineId: 'Aplikasi kalkulasi bisnis & HPP untuk pelaku UMKM Indonesia',
    problem:
      'Indonesian MSMEs often struggle with inaccurate Cost of Goods Sold (HPP), fragmented pricing across delivery/marketplace commissions, and cash flow risk.',
    problemId:
      'Pelaku UMKM kerap kesulitan menghitung HPP secara presisi, menentukan harga jual lintas komisi marketplace, dan memantau batas aman arus kas harian.',
    solution:
      'Developed an offline-first mobile business engine with an itemized HPP calculator, 3-tier multi-channel pricing simulator, asset amortization, and daily BEP survival meter.',
    solutionId:
      'Mengembangkan aplikasi bisnis offline-first berisi kalkulator HPP terperinci, simulator harga jual 3-tier lintas kanal, penyusutan aset, dan indikator BEP harian.',
    stack: ['React Native', 'Expo SDK 57', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    impact:
      'Equipped local entrepreneurs with exact unit-economics calculations to protect profit margins across offline and online channels.',
    impactId:
      'Membantu pelaku usaha lokal menghitung margin secara presisi dan menjaga keberlanjutan laba di kanal offline maupun online.',
    repoUrl: 'https://github.com/Wilhelm-art/meracik-ide',
    screenshot: '/projects/meracik-ide.webp',
    category: 'mobile',
    featured: true,
  },
  {
    id: 'surabi-cikal-cisangkan',
    title: 'Surabi Cikal Cisangkan',
    tagline: 'Digital storefront for a traditional culinary business in Cimahi',
    taglineId: 'Storefront digital untuk UMKM kuliner tradisional di Cimahi',
    problem:
      'A local traditional culinary stall had zero online discoverability and relied entirely on walk-in customers and repetitive manual menu inquiries.',
    problemId:
      'Usaha kuliner tradisional lokal belum memiliki kehadiran digital sehingga sepenuhnya bergantung pada pelanggan langsung dan tanya menu manual berulang.',
    solution:
      'Built a fast, mobile-first storefront featuring a structured digital menu, embedded location map, customer reviews, and one-tap WhatsApp ordering.',
    solutionId:
      'Membangun storefront mobile-first yang cepat berisi katalog menu digital, peta lokasi, ulasan pelanggan, dan pemesanan langsung satu ketukan ke WhatsApp.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    impact:
      'Brought an offline-only local culinary business online and streamlined repeat customer orders directly into WhatsApp.',
    impactId:
      'Membawa UMKM kuliner offline ke ranah digital dan menyederhanakan alur pemesanan pelanggan langsung melalui WhatsApp.',
    liveUrl: 'https://surabi-cikal.web.id',
    repoUrl: 'https://github.com/Wilhelm-art/surabi-cikal-cisangkan',
    screenshot: '/projects/surabi.webp',
    category: 'web',
    featured: true,
  },
  {
    id: 'sistem-kas-masjid',
    title: 'Sistem Kas Masjid AT-Tijaniyah',
    tagline: 'Public financial transparency & mosque treasury system',
    taglineId: 'Sistem transparansi keuangan publik & kas Masjid AT-Tijaniyah',
    problem:
      'The mosque committee relied on manual paper bookkeeping, making monthly cash-flow reporting slow and difficult for congregation members to verify.',
    problemId:
      'Pengurus masjid masih mengandalkan pembukuan kertas manual sehingga rekapitulasi kas bulanan lambat dan sulit diverifikasi secara terbuka oleh jamaah.',
    solution:
      'Engineered a cash-basis accounting platform with public live balance reports, automated prayer-time widget, scheduled database backups, and a role-guarded admin panel.',
    solutionId:
      'Merancang platform akuntansi kas dengan laporan saldo publik real-time, widget jadwal salat otomatis, backup database berkala, dan panel admin terlindungi.',
    stack: ['Laravel 10', 'Alpine.js', 'MySQL', 'Docker'],
    impact:
      'Digitized 100% of manual mosque bookkeeping into an auditable public ledger and simplified treasurer workflows.',
    impactId:
      'Mendigitalisasi 100% pembukuan fisik masjid menjadi buku kas publik yang transparan serta memudahkan rekapitulasi bendahara.',
    repoUrl: 'https://github.com/Wilhelm-art/sistem-kas-masjid',
    screenshot: '/projects/masjid.webp',
    category: 'system',
    featured: true,
  },
  {
    id: 'komik-zynqtoon',
    title: 'Zynqtoon',
    tagline: 'Responsive comic and webtoon reading platform',
    taglineId: 'Platform baca komik dan webtoon responsif',
    problem:
      'Readers needed a fast, clutter-free web reader capable of serving long-strip comic chapters smoothly on both mobile and desktop screens.',
    problemId:
      'Pembaca membutuhkan platform baca komik web yang cepat dan bersih untuk memuat gambar chapter panjang dengan mulus di ponsel maupun desktop.',
    solution:
      'Developed an SSR-optimized Next.js reading application with responsive image delivery and distraction-free chapter navigation.',
    solutionId:
      'Mengembangkan aplikasi baca berbasis Next.js teroptimasi SSR dengan pemuatan gambar responsif dan navigasi chapter bebas gangguan.',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    impact:
      'Delivered fast chapter transitions and consistent mobile readability across viewport sizes.',
    impactId:
      'Menghadirkan perpindahan chapter yang cepat dan kenyamanan baca konsisten di berbagai ukuran layar.',
    liveUrl: 'https://zynqtoon.web.id',
    repoUrl: 'https://github.com/Wilhelm-art/zqyntoon',
    screenshot: '/projects/komik.webp',
    category: 'web',
    featured: false,
  },
  {
    id: 'savetok',
    title: 'SaveTok',
    tagline: 'Stateless, no-watermark HD video downloader utility',
    taglineId: 'Utilitas unduh video HD tanpa watermark berarsitektur stateless',
    problem:
      'Users wanted a lightweight, ad-free web utility to download public videos without watermarks or intrusive tracking scripts.',
    problemId:
      'Pengguna membutuhkan utilitas web ringan tanpa iklan mengganggu untuk mengunduh video publik tanpa watermark dan tanpa pelacakan berlebihan.',
    solution:
      'Built a stateless, multilingual (ID/EN/ES) web utility using React, Vite, and Express.js with structured Schema.org JSON-LD metadata.',
    solutionId:
      'Membangun utilitas web stateless multibahasa (ID/EN/ES) memakai React, Vite, dan Express.js dengan metadata terstruktur Schema.org JSON-LD.',
    stack: ['React', 'Vite', 'Express.js', 'Tailwind CSS'],
    impact:
      'Achieved strong organic discoverability through technical SEO while keeping zero user session storage on the server.',
    impactId:
      'Meraih visibilitas organik melalui SEO teknis sekaligus menjaga arsitektur stateless tanpa menyimpan sesi pengguna di server.',
    liveUrl: 'https://savetok.web.id',
    repoUrl: 'https://github.com/Wilhelm-art/savetok',
    screenshot: '/projects/savetok.webp',
    category: 'web',
    featured: false,
  },
];
