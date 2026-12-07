import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { useLocale } from '../../design-system/i18n';
import { LOCALE_STORAGE_KEY } from '../../shared/i18n';
import { AppLocaleProvider } from './AppLocaleProvider';

const wrapper = ({ children }: { children: ReactNode }) => (
  <AppLocaleProvider>{children}</AppLocaleProvider>
);

describe('AppLocaleProvider', () => {
  it('defaults to Polish and sets <html lang>', () => {
    const { result } = renderHook(() => useLocale(), { wrapper });
    expect(result.current.locale).toBe('pl');
    expect(document.documentElement.lang).toBe('pl');
  });

  it('restores the stored locale and ignores invalid values', () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, 'de');
    expect(renderHook(() => useLocale(), { wrapper }).result.current.locale).toBe('de');

    localStorage.setItem(LOCALE_STORAGE_KEY, 'xx');
    expect(renderHook(() => useLocale(), { wrapper }).result.current.locale).toBe('pl');
  });

  it('setLocale persists the choice and updates <html lang>', () => {
    const { result } = renderHook(() => useLocale(), { wrapper });
    act(() => result.current.setLocale('uk'));
    expect(result.current.locale).toBe('uk');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('uk');
    expect(document.documentElement.lang).toBe('uk');
  });
});
