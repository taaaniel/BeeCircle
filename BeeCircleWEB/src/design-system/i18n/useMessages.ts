import { use } from 'react';
import { LocaleContext } from './LocaleContext';
import { en } from './messages/en';
import { pl } from './messages/pl';

const dictionaries = { pl, en };

/** Typed dictionary (`t`) and locale of the nearest LocaleProvider. */
export function useMessages() {
  const locale = use(LocaleContext);
  return { t: dictionaries[locale], locale };
}
