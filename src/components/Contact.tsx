import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import CvDownload from './CvDownload';
import SocialLinks from './SocialLinks';

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Contact() {
  const { t } = useI18n();
  const { subject, body } = t.contact;
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsappNumber = profile.whatsapp.replace(/\D/g, '');
  const whatsapp = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.contact.whatsappText)}`
    : '';

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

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
            <div
              ref={root}
              className={`w-max min-w-64 overflow-hidden rounded-[1.75rem] bg-paper text-ink transition-shadow duration-500 ${
                open ? 'shadow-[0_18px_44px_rgba(0,0,0,0.18)]' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={menuId}
                className="relative flex w-full items-center justify-center px-12 py-4 text-base font-semibold"
              >
                {t.contact.write}
                <ChevronDown
                  size={16}
                  className={`absolute right-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'rotate-180' : ''}`}
                />
              </button>
              <div className={`menu-reveal ${open ? 'is-open' : ''}`}>
                <div className="menu-reveal-body">
                  <div id={menuId} role="menu" aria-hidden={!open} className="border-t border-ink/10 px-1.5 pb-1.5 pt-1">
                    {whatsapp && (
                      <a
                        role="menuitem"
                        href={whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setOpen(false)}
                        className="grid grid-cols-[2rem_1fr_2rem] items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-ink/[0.06] focus:bg-ink/[0.06] focus:outline-none"
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink/[0.06] text-copper">
                          <WhatsAppIcon />
                        </span>
                        <span className="text-center">
                          <span className="block font-medium">{t.contact.whatsapp}</span>
                          <span className="block text-[11px] text-ink/45">{t.contact.whatsappHint}</span>
                        </span>
                        <span className="h-8 w-8" aria-hidden />
                      </a>
                    )}
                    <a
                      role="menuitem"
                      href={mailto}
                      onClick={() => setOpen(false)}
                      className="grid grid-cols-[2rem_1fr_2rem] items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-ink/[0.06] focus:bg-ink/[0.06] focus:outline-none"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink/[0.06] text-copper">
                        <Mail size={16} />
                      </span>
                      <span className="text-center">
                        <span className="block font-medium">{t.contact.email}</span>
                        <span className="block text-[11px] text-ink/45">{t.contact.emailHint}</span>
                      </span>
                      <span className="h-8 w-8" aria-hidden />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <button type="button" onClick={copy} className="btn-ghost gap-2 px-6 py-4">
              {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
              {copied ? t.contact.copied : profile.email}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-4">
            <CvDownload variant="contact" />
            <SocialLinks size="sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
