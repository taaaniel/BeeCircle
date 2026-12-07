import { useLocale } from '../../design-system/i18n';
import { appDictionaries } from './messages';

/** App-level dictionary (`t`) for the locale of the nearest LocaleProvider. */
export function useAppMessages() {
  const { locale } = useLocale();
  return { t: appDictionaries[locale], locale };
}
