import { describe, expect, it } from 'vitest';
import { locales } from '../../i18n';
import { renderWithProviders } from '../../../test/render';
import { LanguageFlag } from './LanguageFlag';

describe('LanguageFlag', () => {
  it.each(locales)('renders a decorative svg flag for %s', (locale) => {
    const { container } = renderWithProviders(<LanguageFlag locale={locale} size={20} />);
    const frame = container.querySelector(`[data-locale="${locale}"]`);
    expect(frame).toHaveAttribute('aria-hidden', 'true');
    expect(frame?.querySelector('svg')?.childElementCount).toBeGreaterThan(0);
  });
});
