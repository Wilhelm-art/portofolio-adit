import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Mail, MessageSquare, Linkedin, Github, MapPin, Send, ArrowUpRight, Copy, Check } from 'lucide-react';

export function Contact() {
  const { t } = useTranslation();
  const location = useLocation();
  const isEnglish = location.pathname === '/en' || location.pathname.startsWith('/en/');

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('adithardiansyah091@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenWhatsApp = () => {
    const num = ['62', '856', '5983', '2513'].join('');
    const greeting = encodeURIComponent(
      isEnglish
        ? 'Hi Adit, I found your portfolio and would like to connect.'
        : 'Halo Adit, saya melihat portofolio Anda dan ingin terhubung.'
    );
    window.open(`https://wa.me/${num}?text=${greeting}`, '_blank', 'noopener,noreferrer');
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject
        ? `[Portfolio Inquiry] ${subject}`
        : `[Portfolio Inquiry] ${isEnglish ? 'Message from' : 'Pesan dari'} ${senderName || (isEnglish ? 'Visitor' : 'Pengunjung')}`
    );
    const mailBody = encodeURIComponent(`${isEnglish ? 'Name' : 'Nama'}: ${senderName}\n\n${isEnglish ? 'Message' : 'Pesan'}:\n${message}`);
    window.location.href = `mailto:adithardiansyah091@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <>
      <PageHead title={`${t('contact.title')} | Adit Hardiansyah Surachman`} description={t('contact.subtitle')} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="animate-slideUp">
          {/* Header */}
          <header className="border-b border-[var(--color-border-subtle)] pb-10 mb-12">
            <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">
              {isEnglish ? 'Direct communication' : 'Komunikasi langsung'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold font-display text-[var(--color-paper-50)] mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-base sm:text-lg text-[var(--color-stone-muted)] max-w-2xl leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Direct Channel Cards Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-2xl">
                <span className="font-mono text-xs text-[var(--color-accent)] block mb-5 font-medium">
                  {isEnglish ? 'Primary channels' : 'Saluran utama'}
                </span>

                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono text-[var(--color-stone-subtle)] block mb-1">
                      {t('contact.direct_email')}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="mailto:adithardiansyah091@gmail.com"
                        className="text-sm font-mono text-[var(--color-paper-50)] hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-2 break-all"
                      >
                        <Mail className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                        <span>adithardiansyah091@gmail.com</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Salin alamat email"
                        title={copied ? (isEnglish ? 'Copied' : 'Disalin') : (isEnglish ? 'Copy email' : 'Salin email')}
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center p-1.5 text-xs font-mono text-[var(--color-stone-muted)] hover:text-[var(--color-paper-50)] bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded-lg transition-colors active:scale-95 shrink-0 cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[var(--color-status-ok)]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-[var(--color-stone-subtle)] block mb-1">
                      {t('contact.direct_wa')}
                    </span>
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className="text-sm font-mono text-[var(--color-paper-50)] hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                      <span>{isEnglish ? 'Start WhatsApp chat →' : 'Buka obrolan WhatsApp →'}</span>
                    </button>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-[var(--color-stone-subtle)] block mb-1">
                      {t('contact.location_title')}
                    </span>
                    <div className="text-sm font-mono text-[var(--color-paper-50)] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--color-stone-muted)] shrink-0" aria-hidden="true" />
                      <span>Bandung, Jawa Barat, Indonesia</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 rounded-2xl">
                <span className="font-mono text-xs text-[var(--color-paper-50)] block mb-4 font-medium">
                  {isEnglish ? 'Professional profiles' : 'Jejaring profesional'}
                </span>

                <div className="space-y-3 text-xs font-mono">
                  <a
                    href="https://www.linkedin.com/in/adit-hardiansyah-surachman-b9aab1315/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-[var(--color-canvas-850)] hover:border-[var(--color-accent)] text-[var(--color-paper-50)] rounded-lg border border-[var(--color-border-subtle)] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-stone-muted)]" aria-hidden="true" />
                  </a>

                  <a
                    href="https://github.com/Wilhelm-art"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-[var(--color-canvas-850)] hover:border-[var(--color-accent)] text-[var(--color-paper-50)] rounded-lg border border-[var(--color-border-subtle)] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-[var(--color-stone-muted)]" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-stone-muted)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Functional Email Composer Form Column */}
            <div className="lg:col-span-7">
              <div className="border border-[var(--color-border-subtle)] bg-[var(--color-canvas-900)] p-6 sm:p-8 rounded-2xl">
                <span className="font-mono text-xs text-[var(--color-accent)] block mb-2 font-medium">
                  {isEnglish ? 'Quick draft' : 'Tulis pesan cepat'}
                </span>
                <h2 className="text-xl font-semibold font-display text-[var(--color-paper-50)] mb-6">
                  {isEnglish ? 'Compose a message in your email app' : 'Kirim pesan via aplikasi email Anda'}
                </h2>

                <form onSubmit={handleComposeEmail} className="space-y-5">
                  <div>
                    <label htmlFor="senderName" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-2">
                      {isEnglish ? 'Full name' : 'Nama lengkap'}
                    </label>
                    <input
                      type="text"
                      id="senderName"
                      required
                      maxLength={100}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={isEnglish ? 'Your name' : 'Nama Anda'}
                      className="w-full bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-2">
                      {isEnglish ? 'Subject' : 'Topik pembahasan'}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      maxLength={150}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={isEnglish ? 'Web project, IT role, or collaboration' : 'Diskusi proyek web, posisi IT, atau kolaborasi'}
                      className="w-full bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-[var(--color-stone-muted)] mb-2">
                      {isEnglish ? 'Message' : 'Detail pesan'}
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      maxLength={2500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={isEnglish ? 'Share project scope, role details, or questions' : 'Tuliskan gambaran proyek, posisi kerja, atau pertanyaan Anda'}
                      className="w-full bg-[var(--color-canvas-850)] border border-[var(--color-border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--color-paper-50)] placeholder-[var(--color-stone-subtle)] focus:border-[var(--color-accent)] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[var(--color-paper-50)] text-[var(--color-canvas-950)] hover:opacity-90 py-3 px-6 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-2 transition-opacity active:scale-[0.98] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t('contact.send_email_button')}</span>
                  </button>

                  <p className="text-xs font-mono text-[var(--color-stone-subtle)] text-center leading-relaxed">
                    {isEnglish
                      ? 'Opens a pre-filled draft directly in your default email client.'
                      : 'Membuka draf pesan terisi rapi langsung di aplikasi email Anda.'}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
