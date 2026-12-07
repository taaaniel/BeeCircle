import { useLocale } from './useLocale';
import { dictionaries } from './messages';

/** Typed dictionary (`t`) and locale of the nearest LocaleProvider. */
export function useMessages() {
  const { locale } = useLocale();
  return { t: dictionaries[locale], locale };
}
