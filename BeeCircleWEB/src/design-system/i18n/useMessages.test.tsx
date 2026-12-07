import { renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from './LocaleProvider';
import { useMessages } from './useMessages';

describe('useMessages', () => {
  it('defaults to Polish without a provider', () => {
    const { result } = renderHook(() => useMessages());
    expect(result.current.locale).toBe('pl');
    expect(result.current.t.confirmDialog.cancel).toBe('Anuluj');
  });

  it('returns the English dictionary inside LocaleProvider locale="en"', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <LocaleProvider locale="en">{children}</LocaleProvider>
    );
    const { result } = renderHook(() => useMessages(), { wrapper });
    expect(result.current.locale).toBe('en');
    expect(result.current.t.confirmDialog.cancel).toBe('Cancel');
    expect(result.current.t.notificationCenter.trigger(3)).toBe('Notifications, unread: 3');
  });
});
