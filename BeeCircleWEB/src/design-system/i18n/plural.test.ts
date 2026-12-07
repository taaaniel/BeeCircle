import { describe, expect, it } from 'vitest';
import { plural } from './plural';

describe('plural', () => {
  it('pl: one / few / many / other (fractions)', () => {
    const forms = { one: 'koło', few: 'koła', many: 'kół', other: 'koła' };
    expect([1, 2, 4, 5, 12, 22, 25, 0, 1.5].map((n) => plural('pl', n, forms))).toEqual([
      'koło',
      'koła',
      'koła',
      'kół',
      'kół',
      'koła',
      'kół',
      'kół',
      'koła',
    ]);
  });

  it('uk: 1 and 21 are "one", 11 is "many"', () => {
    const forms = { one: 'товариство', few: 'товариства', many: 'товариств', other: 'товариства' };
    expect([1, 21, 2, 24, 5, 11, 111].map((n) => plural('uk', n, forms))).toEqual([
      'товариство',
      'товариство',
      'товариства',
      'товариства',
      'товариств',
      'товариств',
      'товариств',
    ]);
  });

  it('cs: one / few (2–4) / other (5+), many only for fractions', () => {
    const forms = { one: 'spolek', few: 'spolky', many: 'spolku', other: 'spolků' };
    expect([1, 2, 4, 5, 21, 1.5].map((n) => plural('cs', n, forms))).toEqual([
      'spolek',
      'spolky',
      'spolky',
      'spolků',
      'spolků',
      'spolku',
    ]);
  });

  it('falls back to "other" for a missing category', () => {
    expect(plural('pl', 5, { one: 'koło', other: 'koła' })).toBe('koła');
  });
});
