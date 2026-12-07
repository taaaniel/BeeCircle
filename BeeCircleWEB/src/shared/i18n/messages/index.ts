import type { Locale } from '../../../design-system/i18n';
import { cs } from './cs';
import { de } from './de';
import { el } from './el';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pl, type AppMessages } from './pl';
import { sk } from './sk';
import { sv } from './sv';
import { uk } from './uk';

export const appDictionaries: Record<Locale, AppMessages> = {
  pl,
  en,
  de,
  cs,
  sk,
  fr,
  es,
  it,
  el,
  uk,
  sv,
};
