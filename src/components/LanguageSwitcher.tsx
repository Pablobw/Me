import { languages, useI18n } from '../i18n';

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`inline-flex items-center rounded-full border border-paper/15 bg-paper/[0.04] p-0.5 ${className}`}
    >
      {languages.map((l) => {
        const active = l.id === lang;
        return (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            title={l.name}
            aria-pressed={active}
            onClick={() => setLang(l.id)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider transition-colors ${
              active ? 'bg-paper text-ink' : 'text-paper/55 hover:text-paper'
            }`}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
