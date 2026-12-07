import { createContext } from 'react';

export type Locale = 'pl' | 'en';

/** Intl locale used for dates and numbers. */
export const intlLocales: Record<Locale, string> = { pl: 'pl-PL', en: 'en-GB' };

/** Polish by default, so components work without a provider. */
export const LocaleContext = createContext<Locale>('pl');
