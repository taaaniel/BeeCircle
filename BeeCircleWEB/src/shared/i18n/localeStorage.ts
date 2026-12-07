import { isLocale, type Locale } from '../../design-system/i18n';

export const LOCALE_STORAGE_KEY = 'beecircle.locale';
export const DEFAULT_LOCALE: Locale = 'pl';

/** Stored language choice; Polish when missing, invalid or storage is unavailable. */
export function readStoredLocale(): Locale {
  try {
    const value = localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(value) ? value : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function storeLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage blocked (private mode): the choice lasts until reload.
  }
}
