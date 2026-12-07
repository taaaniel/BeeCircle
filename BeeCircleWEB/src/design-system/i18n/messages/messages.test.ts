import { describe, expect, it } from 'vitest';
import { dictionaryShape, dictionaryValues } from '../../../test/dictionaryShape';
import { locales } from '../locales';
import { dictionaries } from '.';

describe('design-system dictionaries', () => {
  const reference = dictionaryShape(dictionaries.pl);

  it.each(locales)('%s has the same keys and value kinds as pl', (locale) => {
    expect(dictionaryShape(dictionaries[locale])).toEqual(reference);
  });

  it.each(locales)('%s has no empty strings', (locale) => {
    expect(dictionaryValues(dictionaries[locale]).filter((text) => !text.trim())).toEqual([]);
  });
});
