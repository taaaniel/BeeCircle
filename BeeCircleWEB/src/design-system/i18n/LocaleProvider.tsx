import type { ReactNode } from 'react';
import { LocaleContext } from './LocaleContext';
import type { Locale } from './locales';

interface LocaleProviderProps {
  locale?: Locale;
  /** Called by `setLocale`; the owner (app) stores the choice. Omitted: switching is a no-op. */
  onLocaleChange?: (locale: Locale) => void;
  children: ReactNode;
}

const noop = () => {};

/** Selects the language of UI strings (controlled: app state or Storybook toolbar). */
export function LocaleProvider({
  locale = 'pl',
  onLocaleChange = noop,
  children,
}: LocaleProviderProps) {
  return <LocaleContext value={{ locale, setLocale: onLocaleChange }}>{children}</LocaleContext>;
}
