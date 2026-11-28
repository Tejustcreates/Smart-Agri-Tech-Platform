import React, { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import {
  LANGUAGES,
  applyGoogleLanguage,
  getStoredLanguage,
  hasTranslateCookie,
  setTranslateCookie,
  shouldReloadForTranslation,
  storeLanguage,
} from '../i18n/languages';

interface LanguageSwitcherProps {
  variant?: 'header' | 'menu';
}

export default function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const [current, setCurrent] = useState(getStoredLanguage);

  useEffect(() => {
    const hadCookie = hasTranslateCookie();
    setTranslateCookie(current);
    applyGoogleLanguage(current);

    if (current !== 'en' && !hadCookie && shouldReloadForTranslation()) {
      window.location.reload();
    }
  }, [current]);

  const isHeader = variant === 'header';

  const handleChange = (code: string) => {
    storeLanguage(code);
    setTranslateCookie(code);
    setCurrent(code);
    window.location.reload();
  };

  return (
    <label
      className={`inline-flex items-center gap-1.5 rounded-full cursor-pointer transition-all ${
        isHeader
          ? 'bg-white/10 border border-white/15 pl-2.5 pr-1 hover:bg-white/20 min-h-[32px]'
          : 'bg-emerald-50 border border-emerald-200 pl-3 pr-1 w-full min-h-[44px]'
      }`}
    >
      <Globe size={14} className={isHeader ? 'text-white/70' : 'text-emerald-600'} />
      <select
        aria-label="Select language"
        value={current}
        onChange={(event) => handleChange(event.target.value)}
        className={`language-select appearance-none bg-transparent outline-none cursor-pointer font-semibold pr-1 ${
          isHeader ? 'text-white text-xs' : 'text-emerald-700 text-sm flex-1'
        }`}
      >
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.native}
          </option>
        ))}
      </select>
    </label>
  );
}
