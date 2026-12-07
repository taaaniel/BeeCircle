import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { BeeCircleThemeProvider } from '../design-system/theme';

/** Render UI inside the same providers as the app. */
export function renderWithProviders(ui: ReactElement) {
  return render(<BeeCircleThemeProvider>{ui}</BeeCircleThemeProvider>);
}
