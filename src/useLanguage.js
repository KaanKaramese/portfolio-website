import { useCallback, useEffect, useState } from 'react';

const KEY = 'language';
const known = (value) => (value === 'tr' || value === 'en' ? value : null);

// Storage can throw when the browser blocks it; the site works without it.
function saved() {
  try {
    return known(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

/** A `?lang=en` link wins, then the visitor's last choice, then their browser's language. */
function firstLanguage() {
  return (
    known(new URLSearchParams(window.location.search).get('lang')) ??
    saved() ??
    (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en')
  );
}

export function useLanguage() {
  const [language, setLanguage] = useState(firstLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggle = useCallback(() => {
    const next = language === 'tr' ? 'en' : 'tr';
    setLanguage(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Not remembered, but still switched for this visit.
    }
  }, [language]);

  return { language, toggle };
}
