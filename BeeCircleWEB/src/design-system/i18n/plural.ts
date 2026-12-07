import { intlLocales, type Locale } from './locales';

/** Word forms per CLDR plural category; `other` is the fallback. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** Picks the word form for `count`, e.g. uk/pl/cs one/few/many forms. */
export function plural(locale: Locale, count: number, forms: PluralForms): string {
  return forms[new Intl.PluralRules(intlLocales[locale]).select(count)] ?? forms.other;
}
