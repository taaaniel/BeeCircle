import { describe, expect, it } from 'vitest';
import { formatDate, formatFileSize, formatMoney } from './format';

const longDate = { day: 'numeric', month: 'long', year: 'numeric' } as const;

describe('formatDate', () => {
  it('formats date-only ISO strings without a timezone shift', () => {
    expect(formatDate('2026-12-12', 'pl', longDate)).toBe('12 grudnia 2026');
  });

  it('uses the given locale', () => {
    expect(formatDate('2026-12-12', 'en', longDate)).toBe('12 December 2026');
  });

  it('formats time of an ISO date-time', () => {
    expect(formatDate('2026-12-12T17:00', 'pl', { hour: '2-digit', minute: '2-digit' })).toBe(
      '17:00',
    );
  });
});

describe('formatFileSize', () => {
  it('picks a readable unit with locale decimals', () => {
    expect(formatFileSize(512, 'pl')).toBe('512 B');
    expect(formatFileSize(1258291, 'pl')).toBe('1,2 MB');
    expect(formatFileSize(1258291, 'en')).toBe('1.2 MB');
  });
});

describe('formatMoney', () => {
  it('formats grosz as PLN in the locale', () => {
    expect(formatMoney(60000, 'pl').replace(/\s/g, ' ')).toBe('600,00 zł');
    expect(formatMoney(15050, 'en').replace(/\s/g, ' ')).toBe('PLN 150.50');
  });
});
