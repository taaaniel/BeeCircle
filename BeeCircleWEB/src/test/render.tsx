import type { ReactElement, ReactNode } from 'react';
import { render } from '@testing-library/react';
import { LocaleProvider, type Locale } from '../design-system/i18n';
import { BeeCircleThemeProvider } from '../design-system/theme';

/** Render UI inside the same providers as the app (kept on rerender); Polish by default. */
export function renderWithProviders(ui: ReactElement, { locale = 'pl' }: { locale?: Locale } = {}) {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <LocaleProvider locale={locale}>
      <BeeCircleThemeProvider>{children}</BeeCircleThemeProvider>
    </LocaleProvider>
  );
  return render(ui, { wrapper: Wrapper });
}
