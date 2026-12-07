import { createContext } from 'react';
import type { Locale } from './locales';

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

/** Polish by default, so components work without a provider. */
export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'pl',
  setLocale: () => {},
});
