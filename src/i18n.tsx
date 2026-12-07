import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import translations from './data/translations.json';

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'kok', label: 'Konkani', native: 'कोंकणी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
] as const;

type LangCode = keyof typeof translations;

interface LanguageContextValue {
  lang: string;
  setLang: (next: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<string>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('rga_lang');
    if (saved && saved in translations) setLangState(saved);
  }, []);

  const setLang = useCallback((next: string) => {
    if (!(next in translations)) return;
    setLangState(next);
    window.localStorage.setItem('rga_lang', next);
  }, []);

  const t = useCallback(
    (key: string) => {
      const dict = translations[lang as LangCode] as Record<string, string> | undefined;
      const enDict = translations.en as Record<string, string>;
      return dict?.[key] ?? enDict?.[key] ?? key;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
