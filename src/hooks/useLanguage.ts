import { useState, useEffect, useCallback } from 'react';
import { translations } from '@/constants/translations';
import type { Language } from '@/types';

const LANG_KEY = 'techland_language';

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem(LANG_KEY);
    return (stored as Language) || 'en';
  });

  const t = translations[language];

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_KEY, lang);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', language);
    html.setAttribute('dir', t.dir);
    document.body.setAttribute('dir', t.dir);
  }, [language, t.dir]);

  const isRTL = t.dir === 'rtl';

  return { language, setLanguage, t, isRTL };
}
