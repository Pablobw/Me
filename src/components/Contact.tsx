import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import CvDownload from './CvDownload';
import SocialLinks from './SocialLinks';

export default function Contact() {
  const { t } = useI18n();
  const { subject, body } = t.contact;
  const [copied, setCopied] = useState(false);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contacto" className="relative scroll-mt-0 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div
          data-reveal
          className="contact-card glow-border spot relative overflow-hidden rounded-[36px] border border-paper/10 px-6 py-16 text-center md:px-16 md:py-24"
        >
          <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.28em] text-mint">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
            {t.contact.badge}
          </p>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-paper md:text-7xl">
            {t.contact.titleA} <span className="font-serif font-normal italic text-copper">{t.contact.titleB}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-paper/60">
            {t.contact.lead}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={gmail} target="_blank" rel="noreferrer" className="btn-primary gap-2 px-8 py-4 text-base">
              {t.contact.write} <ArrowUpRight size={18} />
            </a>
            <button type="button" onClick={copy} className="btn-ghost gap-2 px-6 py-4">
              {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
              {copied ? t.contact.copied : profile.email}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <CvDownload variant="contact" />
            <SocialLinks size="sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
