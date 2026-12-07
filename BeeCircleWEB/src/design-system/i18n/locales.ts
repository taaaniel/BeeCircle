/** Supported UI languages (order = language picker order). */
export const locales = ['pl', 'en', 'de', 'cs', 'sk', 'fr', 'es', 'it', 'el', 'uk', 'sv'] as const;

export type Locale = (typeof locales)[number];

/** Intl locale used for dates, numbers and plural rules. */
export const intlLocales: Record<Locale, string> = {
  pl: 'pl-PL',
  en: 'en-GB',
  de: 'de-DE',
  cs: 'cs-CZ',
  sk: 'sk-SK',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  el: 'el-GR',
  uk: 'uk-UA',
  sv: 'sv-SE',
};

/** Native language names for the language picker (never translated). */
export const localeNames: Record<Locale, string> = {
  pl: 'Polski',
  en: 'English',
  de: 'Deutsch',
  cs: 'Čeština',
  sk: 'Slovenčina',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano',
  el: 'Ελληνικά',
  uk: 'Українська',
  sv: 'Svenska',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
