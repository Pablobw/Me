import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '../i18n';
import CvDownload from './CvDownload';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: t.nav.experience, href: '#experiencia' },
    { name: t.nav.projects, href: '#trabajo' },
    { name: t.nav.stack, href: '#stack' },
    { name: t.nav.contact, href: '#contacto' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled ? 'border-b border-paper/10 bg-ink/95 py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-paper">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-paper text-xs font-bold text-ink">PB</span>
          <span className="hidden leading-tight sm:block">
            Pablo Barrera
            <span className="block font-sans text-[11px] font-normal text-paper/45">{t.profile.role}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-paper/65 transition-colors hover:text-paper">
              {link.name}
            </a>
          ))}
          <LanguageSwitcher />
          <CvDownload variant="header" />
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="text-paper"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-5 mt-4 rounded-2xl border border-paper/10 bg-ink p-6 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-lg text-paper" onClick={() => setOpen(false)}>
                {link.name}
              </a>
            ))}
            <CvDownload variant="menu" />
          </div>
        </nav>
      )}
    </header>
  );
}
