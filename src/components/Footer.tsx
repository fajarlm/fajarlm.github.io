import React from 'react';
import { translations, socialLinks } from '../data/portfolioData';
import { Globe, User, Camera, Mail, Phone, ArrowUpRight } from 'lucide-react';
import type { Language } from '../types';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang].footer;
  const nav = translations[lang].nav;

  const socials = [
    {
      icon: <Globe size={15} />,
      url: socialLinks.github,
      label: 'GitHub',
      hoverClass: 'hover:text-[#333] hover:border-[#333] dark:hover:text-white dark:hover:border-white'
    },
    {
      icon: <User size={15} />,
      url: socialLinks.linkedin,
      label: 'LinkedIn',
      hoverClass: 'hover:text-[#0077B5] hover:border-[#0077B5]'
    },
    {
      icon: <Camera size={15} />,
      url: socialLinks.instagram,
      label: 'Instagram',
      hoverClass: 'hover:text-[#E1306C] hover:border-[#E1306C]'
    },
    {
      icon: <Phone size={15} />,
      url: socialLinks.whatsapp,
      label: 'WhatsApp',
      hoverClass: 'hover:text-[#25D366] hover:border-[#25D366]'
    },
    {
      icon: <Mail size={15} />,
      url: 'mailto:kusumafajar080802@gmail.com',
      label: 'Email',
      hoverClass: 'hover:text-[#EA4335] hover:border-[#EA4335]'
    }
  ];

  const navLinks = [
    { name: lang === 'en' ? 'Home' : 'Beranda', href: '#home' },
    { name: nav.about, href: '#tentang' },
    { name: lang === 'en' ? 'Skills' : 'Keahlian', href: '#keahlian' },
    { name: nav.projects, href: '#proyek' },
    { name: nav.certificates, href: '#sertifikat' },
    { name: nav.reviews, href: '#reviews' },
    { name: nav.contact, href: '#contact' }
  ];

  const handleSecretHeartClick = () => {
    const win = window as unknown as {
      __secretHeartCount?: number;
      __secretHeartTimer?: ReturnType<typeof setTimeout>;
    };
    win.__secretHeartCount = (win.__secretHeartCount || 0) + 1;
    if (win.__secretHeartTimer) clearTimeout(win.__secretHeartTimer);
    if (win.__secretHeartCount >= 3) {
      win.__secretHeartCount = 0;
      window.dispatchEvent(new CustomEvent('open-owner-moderation'));
    } else {
      win.__secretHeartTimer = setTimeout(() => {
        win.__secretHeartCount = 0;
      }, 1500);
    }
  };

  return (
    <footer className="border-t border-[var(--border)] mt-auto bg-[var(--card)] text-[var(--text)] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-24 md:pb-12">
        {/* Top Row: Brand & Navigation + Socials */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-[var(--border)]">
          <div className="space-y-3 max-w-sm">
            <a href="#home" className="text-2xl font-black tracking-tighter text-[var(--text)] inline-block">
              fajarlm<span className="accent-text">.</span>
            </a>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {lang === 'en'
                ? 'Fullstack Web & Mobile Developer crafting fast, clean, and interactive digital products.'
                : 'Fullstack Web & Mobile Developer yang membangun produk digital cepat, rapi, dan interaktif.'}
            </p>
            <a
              href="mailto:kusumafajar080802@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span>kusumafajar080802@gmail.com</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex flex-col lg:items-end gap-5">
            {/* Compact Navigation Links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Social Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--icon-bg)] border border-[var(--border)] text-[11px] font-semibold text-[var(--text-muted)] hover:-translate-y-0.5 transition-all duration-300 ${s.hoverClass}`}
                >
                  {s.icon}
                  <span className="hidden sm:inline">{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant Editorial Display Wordmark */}
        <div className="py-8 md:py-12 select-none overflow-hidden flex items-center justify-center">
          <p
            aria-hidden="true"
            className="w-full text-center font-black uppercase tracking-[-0.04em] leading-[0.88] text-[10.5vw] sm:text-[9.5vw] lg:text-[8.5vw] whitespace-nowrap text-[var(--text)]/[0.06] hover:text-[var(--text)]/[0.12] transition-colors duration-500"
          >
            FAJAR KUSUMA
          </p>
        </div>

        {/* Bottom Bar (Safe right/bottom clearance from floating Fajar AI button) */}
        <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-3 lg:pr-56">
          <p className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] text-center sm:text-left">
            {t.copyright}
          </p>

          <p className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] select-none text-center sm:text-right">
            {lang === 'en' ? 'Made with ' : 'Dibuat dengan '}
            <span
              onClick={handleSecretHeartClick}
              className="cursor-pointer text-rose-500 hover:scale-125 inline-block transition-transform duration-200"
              title=""
            >
              ♥
            </span>
            {lang === 'en' ? ' in Bogor, Indonesia' : ' di Bogor, Indonesia'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
