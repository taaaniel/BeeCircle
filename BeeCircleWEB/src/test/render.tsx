import type { ElementType, ReactElement, ReactNode } from 'react';
import { render } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { AppLocaleProvider, QueryProvider } from '../app/providers';
import type { Locale } from '../design-system/i18n';
import { BeeCircleThemeProvider } from '../design-system/theme';

/** Fresh QueryClient per test: no retries, no cache sharing between tests. */
export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });
}

/**
 * Render UI inside the same providers as the app (kept on rerender); Polish by default,
 * language switching persists like in the app.
 * Pass `linkComponent` (RouterLinkBehavior) when rendering inside a router.
 */
export function renderWithProviders(
  ui: ReactElement,
  {
    locale = 'pl',
    queryClient = createTestQueryClient(),
    linkComponent,
  }: { locale?: Locale; queryClient?: QueryClient; linkComponent?: ElementType } = {},
) {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryProvider client={queryClient}>
      <AppLocaleProvider initialLocale={locale}>
        <BeeCircleThemeProvider linkComponent={linkComponent}>{children}</BeeCircleThemeProvider>
      </AppLocaleProvider>
    </QueryProvider>
  );
  return { ...render(ui, { wrapper: Wrapper }), queryClient };
}
