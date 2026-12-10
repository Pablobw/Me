import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Download, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n, type Lang } from '../i18n';

type Variant = 'header' | 'menu' | 'hero' | 'contact';

const allFiles: { id: Lang; lang: string; label: string; href: string; name: string }[] = [
  { id: 'es', lang: 'ES', label: 'Español', href: profile.links.cvEs, name: 'CV-Pablo-Barrera-ES.pdf' },
  { id: 'en', lang: 'EN', label: 'English', href: profile.links.cvEn, name: 'CV-Pablo-Barrera-EN.pdf' },
  { id: 'de', lang: 'DE', label: 'Deutsch', href: profile.links.cvDe, name: 'CV-Pablo-Barrera-DE.pdf' },
];

export default function CvDownload({ variant = 'hero' }: { variant?: Variant }) {
  const { lang, t } = useI18n();
  const files = [...allFiles].sort((a, b) => Number(b.id === lang) - Number(a.id === lang));
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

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

  if (variant === 'menu') {
    return (
      <div className="mt-2">
        <p className="text-xs uppercase tracking-[0.2em] text-paper/40">{t.cv.download}</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {files.map((f) => (
            <a
              key={f.lang}
              href={f.href}
              download={f.name}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-paper py-3 text-sm font-semibold text-ink"
            >
              <Download size={15} /> {f.label}
            </a>
          ))}
        </div>
      </div>
    );
  }

  const compact = variant === 'header';

  const options = (
    <div
      id={menuId}
      role="menu"
      className={`px-1.5 pb-1.5 ${compact ? 'pt-1.5' : 'border-t border-ink/10 pt-1'}`}
    >
      <p className="px-3 pb-1 pt-1.5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40">{t.cv.choose}</p>
      {files.map((f) => (
        <a
          key={f.lang}
          role="menuitem"
          href={f.href}
          download={f.name}
          onClick={() => setOpen(false)}
          className="grid grid-cols-[2rem_1fr_2rem] items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink transition-colors hover:bg-ink/[0.06] focus:bg-ink/[0.06] focus:outline-none"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink/[0.06] text-[11px] font-bold text-copper">
            {f.lang}
          </span>
          <span className="text-center">
            <span className="block font-medium">{f.label}</span>
            <span className="flex items-center justify-center gap-1 text-[11px] text-ink/45">
              <FileText size={11} /> PDF
            </span>
          </span>
          <Download size={15} className="justify-self-center text-ink/40" />
        </a>
      ))}
    </div>
  );

  const trigger = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={menuId}
      className={`relative flex w-full items-center justify-center font-semibold ${
        compact ? 'px-9 py-2 text-sm' : 'px-11 py-3 text-sm'
      }`}
    >
      <Download size={compact ? 14 : 16} className={`absolute ${compact ? 'left-3' : 'left-5'}`} />
      {compact ? t.cv.short : t.cv.download}
      <ChevronDown
        size={14}
        className={`absolute text-ink/50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${compact ? 'right-3' : 'right-5'} ${open ? 'rotate-180' : ''}`}
      />
    </button>
  );

  if (compact) {
    return (
      <div ref={root} className="relative">
        <div className="rounded-full bg-paper text-ink">{trigger}</div>
        <div
          className={`menu-drop absolute right-0 top-[calc(100%+8px)] z-50 w-56 rounded-2xl bg-paper text-ink shadow-[0_18px_44px_rgba(0,0,0,0.18)] ${
            open ? 'is-open' : 'pointer-events-none'
          }`}
          aria-hidden={!open}
        >
          {options}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={root}
      className={`w-max min-w-56 self-start overflow-hidden rounded-[1.75rem] bg-paper text-ink transition-shadow duration-500 ${
        open ? 'shadow-[0_18px_44px_rgba(0,0,0,0.18)]' : ''
      }`}
    >
      {trigger}
      <div className={`menu-reveal ${open ? 'is-open' : ''}`}>
        <div className="menu-reveal-body" aria-hidden={!open}>
          {options}
        </div>
      </div>
    </div>
  );
}
