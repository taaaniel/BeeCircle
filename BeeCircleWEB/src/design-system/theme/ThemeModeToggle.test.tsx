import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/render';
import { ThemeModeToggle } from './ThemeModeToggle';

const scheme = () => document.documentElement.getAttribute('data-mui-color-scheme');

describe('ThemeModeToggle', () => {
  it('follows the system preference by default', async () => {
    renderWithProviders(<ThemeModeToggle />);
    expect(await screen.findByRole('button', { name: 'Systemowy' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(scheme()).toBe('light');
  });

  it('switches to dark and back to light', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ThemeModeToggle />);

    await user.click(await screen.findByRole('button', { name: 'Ciemny' }));
    await waitFor(() => expect(scheme()).toBe('dark'));
    expect(screen.getByRole('button', { name: 'Ciemny' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Jasny' }));
    await waitFor(() => expect(scheme()).toBe('light'));
  });
});
