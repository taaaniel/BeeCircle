import { use } from 'react';
import { LocaleContext } from './LocaleContext';

/** Current locale and `setLocale` of the nearest LocaleProvider. */
export function useLocale() {
  return use(LocaleContext);
}
