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

const placement: Record<Exclude<Variant, 'menu'>, string> = {
  header: 'right-0 top-full mt-2',
  hero: 'left-0 top-full mt-2',
  contact: 'left-1/2 bottom-full mb-2 -translate-x-1/2',
};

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

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className={`inline-flex items-center gap-2 rounded-full bg-paper font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 ${
          compact ? 'px-3.5 py-2 text-sm' : 'px-6 py-3 text-sm'
        }`}
      >
        <Download size={compact ? 14 : 16} />
        {compact ? t.cv.short : t.cv.download}
        <ChevronDown size={14} className={`text-ink/50 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className={`absolute z-50 w-56 overflow-hidden rounded-2xl border border-paper/10 bg-[#171513] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${placement[variant]}`}
        >
          <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/40">{t.cv.choose}</p>
          {files.map((f) => (
            <a
              key={f.lang}
              role="menuitem"
              href={f.href}
              download={f.name}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-paper transition-colors hover:bg-paper/[0.07] focus:bg-paper/[0.07] focus:outline-none"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-paper/[0.06] text-[11px] font-bold text-copper">
                {f.lang}
              </span>
              <span className="flex-1">
                <span className="block font-medium">{f.label}</span>
                <span className="flex items-center gap-1 text-[11px] text-paper/45">
                  <FileText size={11} /> PDF
                </span>
              </span>
              <Download size={15} className="text-paper/40" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
