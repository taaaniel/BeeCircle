import type { ReactNode } from 'react';
import { LocaleContext, type Locale } from './LocaleContext';

interface LocaleProviderProps {
  locale?: Locale;
  children: ReactNode;
}

/** Selects the language of built-in design-system strings (app: pl, Storybook: en). */
export function LocaleProvider({ locale = 'pl', children }: LocaleProviderProps) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}
