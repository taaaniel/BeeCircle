import { useEffect, useState, type ReactNode } from 'react';
import { LocaleProvider, type Locale } from '../../design-system/i18n';
import { readStoredLocale, storeLocale } from '../../shared/i18n';

interface AppLocaleProviderProps {
  /** Overrides the stored choice (tests); default: localStorage or Polish. */
  initialLocale?: Locale;
  children: ReactNode;
}

/** App language state: persisted in localStorage and mirrored to `<html lang>`. */
export function AppLocaleProvider({ initialLocale, children }: AppLocaleProviderProps) {
  const [locale, setLocale] = useState(() => initialLocale ?? readStoredLocale());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const changeLocale = (next: Locale) => {
    storeLocale(next);
    setLocale(next);
  };

  return (
    <LocaleProvider locale={locale} onLocaleChange={changeLocale}>
      {children}
    </LocaleProvider>
  );
}
