import { describe, expect, it } from 'vitest';
import { locales } from '../../../design-system/i18n';
import { dictionaryShape, dictionaryValues } from '../../../test/dictionaryShape';
import { appDictionaries } from '.';

describe('app dictionaries', () => {
  const reference = dictionaryShape(appDictionaries.pl);

  it.each(locales)('%s has the same keys and value kinds as pl', (locale) => {
    expect(dictionaryShape(appDictionaries[locale])).toEqual(reference);
  });

  it.each(locales)('%s has no empty strings', (locale) => {
    expect(dictionaryValues(appDictionaries[locale]).filter((text) => !text.trim())).toEqual([]);
  });

  it('uses plural forms in the association count', () => {
    expect(appDictionaries.pl.auth.association.description(2)).toMatch(/^Masz 2 koła /);
    expect(appDictionaries.pl.auth.association.description(5)).toMatch(/^Masz 5 kół /);
    expect(appDictionaries.uk.auth.association.description(5)).toMatch(/5 товариств /);
    expect(appDictionaries.en.auth.association.description(1)).toMatch(/1 association /);
  });
});
