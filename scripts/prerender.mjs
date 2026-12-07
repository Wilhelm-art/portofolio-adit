import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SITE_ORIGIN = 'https://www.portfolio-adit.web.id';

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[prerender] dist/index.html not found! Run vite build first.');
  process.exit(1);
}

let baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

// Inline built CSS into HTML to eliminate render-blocking stylesheet requests
const cssMatch = baseHtml.match(/<link\s+rel=["']stylesheet["']\s+crossorigin\s+href=["'](\/assets\/[^"']+\.css)["']\s*\/?>/i);
if (cssMatch) {
  const cssRelativePath = cssMatch[1].replace(/^\//, '');
  const cssDiskPath = path.join(DIST_DIR, cssRelativePath);
  if (fs.existsSync(cssDiskPath)) {
    const cssContent = fs.readFileSync(cssDiskPath, 'utf8');
    baseHtml = baseHtml.replace(cssMatch[0], `<style id="inline-app-css">${cssContent}</style>`);
    fs.writeFileSync(BASE_HTML_PATH, baseHtml, 'utf8');
    console.log(`[prerender] Inlined ${cssRelativePath} (${(cssContent.length / 1024).toFixed(1)} KB) directly into HTML.`);
  }
}

const projectRoutes = [
  {
    id: 'disdagin-keuangan-web',
    title: 'SIPK DISDAGIN Kota Bandung',
    descId: 'Sistem pengelolaan anggaran daerah & kas dinas pemerintahan dengan Laravel 10 dan Supabase PostgreSQL.',
    descEn: 'Regional budget & municipal treasury management system built with Laravel 10 and Supabase PostgreSQL.',
  },
  {
    id: 'gadget-vault',
    title: 'GadgetVault',
    descId: 'Marketplace terverifikasi untuk perangkat gadget flagship dengan KYC admin dan keamanan CSP/HSTS.',
    descEn: 'Verified marketplace for flagship gadgets featuring OTP registration, KYC admin dashboard, and CSP/HSTS.',
  },
  {
    id: 'lacakin',
    title: 'Lacakin',
    descId: 'Aplikasi keuangan pribadi offline-first & pemindai struk OCR on-device dengan React Native dan SQLite.',
    descEn: 'Offline-first personal finance & on-device Google ML Kit OCR receipt scanner built with React Native.',
  },
  {
    id: 'meracik-ide',
    title: 'Meracik Ide',
    descId: 'Aplikasi kalkulasi bisnis, HPP, harga 3-tier, dan BEP harian untuk pelaku UMKM Indonesia.',
    descEn: 'Mobile business calculation engine (HPP, 3-tier pricing, daily BEP) for Indonesian MSMEs.',
  },
  {
    id: 'surabi-cikal-cisangkan',
    title: 'Surabi Cikal Cisangkan',
    descId: 'Storefront digital mobile-first dengan menu digital dan pemesanan WhatsApp untuk UMKM kuliner Cimahi.',
    descEn: 'Mobile-first digital storefront with WhatsApp ordering for a traditional culinary business in Cimahi.',
  },
  {
    id: 'sistem-kas-masjid',
    title: 'Sistem Kas Masjid AT-Tijaniyah',
    descId: 'Sistem transparansi keuangan publik, laporan kas real-time, dan jadwal salat otomatis untuk Masjid AT-Tijaniyah.',
    descEn: 'Public financial transparency ledger and automated prayer-time dashboard built with Laravel 10 and MySQL.',
  },
  {
    id: 'komik-zynqtoon',
    title: 'Zynqtoon',
    descId: 'Platform baca komik dan webtoon responsif berbasis Next.js teroptimasi SSR.',
    descEn: 'Responsive SSR-optimized comic and webtoon reading platform built with Next.js.',
  },
  {
    id: 'savetok',
    title: 'SaveTok',
    descId: 'Utilitas unduh video HD tanpa watermark multibahasa berarsitektur stateless.',
    descEn: 'Stateless multilingual HD video downloader utility built with React, Vite, and Express.js.',
  },
];

const routes = [
  {
    path: 'resume',
    lang: 'id',
    idPath: '/resume',
    enPath: '/en/resume',
    title: 'Dokumen Resume & CV Asli | Adit Hardiansyah Surachman',
    description: 'Unduh dan pratinjau CV asli resmi Adit Hardiansyah Surachman (ID & EN) format ATS Harvard terverifikasi.',
  },
  {
    path: 'en/resume',
    lang: 'en',
    idPath: '/resume',
    enPath: '/en/resume',
    title: 'Curriculum Vitae & Authentic Resume | Adit Hardiansyah Surachman',
    description: 'Preview and download verified Indonesian and English Harvard ATS resume PDFs for Adit Hardiansyah Surachman.',
  },
  {
    path: 'projects',
    lang: 'id',
    idPath: '/projects',
    enPath: '/en/projects',
    title: 'Arsip Proyek | Adit Hardiansyah Surachman',
    description: 'Portofolio 8 sistem web, aplikasi mobile offline-first, dan keamanan jaringan karya Adit Hardiansyah Surachman.',
  },
  {
    path: 'en/projects',
    lang: 'en',
    idPath: '/projects',
    enPath: '/en/projects',
    title: 'Selected Projects | Adit Hardiansyah Surachman',
    description: 'Case studies of 8 deployed full-stack web, offline-first mobile, and treasury systems by Adit Hardiansyah Surachman.',
  },
  {
    path: 'about',
    lang: 'id',
    idPath: '/about',
    enPath: '/en/about',
    title: 'Tentang & Latar Belakang | Adit Hardiansyah Surachman',
    description: 'Profil teknis, pendidikan S1 Teknik Informatika STMIK Mardira Indonesia (IPK 3.62), Google Cybersecurity, dan pengalaman kerja.',
  },
  {
    path: 'en/about',
    lang: 'en',
    idPath: '/about',
    enPath: '/en/about',
    title: 'Profile & Background | Adit Hardiansyah Surachman',
    description: 'Technical profile, B.S. in Computer Science (GPA 3.62), Google Cybersecurity certificate, and engineering work history.',
  },
  {
    path: 'contact',
    lang: 'id',
    idPath: '/contact',
    enPath: '/en/contact',
    title: 'Hubungi Saya | Adit Hardiansyah Surachman',
    description: 'Terhubung langsung melalui Email, LinkedIn, atau GitHub dengan Adit Hardiansyah Surachman.',
  },
  {
    path: 'en/contact',
    lang: 'en',
    idPath: '/contact',
    enPath: '/en/contact',
    title: 'Contact | Adit Hardiansyah Surachman',
    description: 'Reach out directly via Email, LinkedIn, or GitHub to discuss software engineering or IT roles.',
  },
  {
    path: 'en',
    lang: 'en',
    idPath: '/',
    enPath: '/en',
    title: 'Adit Hardiansyah Surachman | Software Engineer & Network Security',
    description: 'Official portfolio of Adit Hardiansyah Surachman. Bachelor of Computer Science (GPA 3.62), Google Cybersecurity & BNSP certified.',
  },
  ...projectRoutes.flatMap((p) => [
    {
      path: `projects/${p.id}`,
      lang: 'id',
      idPath: `/projects/${p.id}`,
      enPath: `/en/projects/${p.id}`,
      title: `${p.title} | Adit Hardiansyah Surachman`,
      description: p.descId,
    },
    {
      path: `en/projects/${p.id}`,
      lang: 'en',
      idPath: `/projects/${p.id}`,
      enPath: `/en/projects/${p.id}`,
      title: `${p.title} | Adit Hardiansyah Surachman`,
      description: p.descEn,
    },
  ]),
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function generateHtml(route) {
  const canonical = `${SITE_ORIGIN}/${route.path}`;
  const title = escapeAttr(route.title);
  const desc = escapeAttr(route.description);

  let html = baseHtml;
  html = html.replace(/<html\s+lang=["'][^"']*["']>/i, `<html lang="${route.lang}">`);
  html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(/<meta\s+name=["']title["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="title" content="${title}" />`);
  html = html.replace(/<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="description" content="${desc}" />`);
  html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i, `<link rel="canonical" href="${canonical}" />`);
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["']id["']\s+href=["'][^"']*["']\s*\/?>/i, `<link rel="alternate" hreflang="id" href="${SITE_ORIGIN}${route.idPath}" />`);
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'][^"']*["']\s*\/?>/i, `<link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${route.enPath}" />`);
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'][^"']*["']\s*\/?>/i, `<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${route.idPath}" />`);
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:url" content="${canonical}" />`);
  html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:title" content="${title}" />`);
  html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:description" content="${desc}" />`);
  html = html.replace(/<meta\s+name=["']twitter:url["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="twitter:url" content="${canonical}" />`);
  html = html.replace(/<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="twitter:title" content="${title}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="twitter:description" content="${desc}" />`);
  return html;
}

for (const route of routes) {
  const content = generateHtml(route);
  const routeDir = path.join(DIST_DIR, route.path);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), content, 'utf8');
}

console.log(`[prerender] Generated ${routes.length} localized route shells + homepage.`);
