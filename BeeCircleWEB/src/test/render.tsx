import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { BeeCircleThemeProvider } from '../design-system/theme';

/** Render UI inside the same providers as the app (kept on rerender). */
export function renderWithProviders(ui: ReactElement) {
  return render(ui, { wrapper: BeeCircleThemeProvider });
}
