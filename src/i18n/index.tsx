import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import es, { type Dict } from './es';
import en from './en';
import de from './de';

export type Lang = 'es' | 'en' | 'de';

export const languages: { id: Lang; short: string; name: string }[] = [
  { id: 'es', short: 'ES', name: 'Español' },
  { id: 'en', short: 'EN', name: 'English' },
  { id: 'de', short: 'DE', name: 'Deutsch' },
];

const dicts: Record<Lang, Dict> = { es, en, de };
const STORAGE_KEY = 'lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en' || saved === 'de') return saved;
  } catch {
    /* storage unavailable */
  }
  const browser = (navigator.languages?.[0] ?? navigator.language ?? 'es').slice(0, 2).toLowerCase();
  return browser === 'en' || browser === 'de' ? browser : 'es';
}

type Ctx = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

const I18nContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = dicts[lang];

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
