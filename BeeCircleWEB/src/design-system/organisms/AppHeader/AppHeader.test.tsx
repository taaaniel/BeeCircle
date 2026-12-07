import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { AppHeader } from './AppHeader';

describe('AppHeader', () => {
  it('is a banner with the page title, notifications and search slot', () => {
    renderWithProviders(
      <AppHeader
        title="Pulpit"
        user={{ name: 'Jan Kowalski' }}
        notifications={[]}
        onMarkAllRead={vi.fn()}
        onSignOut={vi.fn()}
        search={<input aria-label="Szukaj" />}
      />,
    );
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('heading', { level: 1, name: 'Pulpit' })).toBeInTheDocument();
    expect(within(banner).getByRole('button', { name: 'Powiadomienia' })).toBeInTheDocument();
    expect(within(banner).getByRole('textbox', { name: 'Szukaj' })).toBeInTheDocument();
  });

  it('shows the module icon instead of the BeeCircle mark when given', () => {
    const { rerender } = renderWithProviders(
      <AppHeader
        title="Wydarzenia"
        user={{ name: 'Jan Kowalski' }}
        notifications={[]}
        onMarkAllRead={vi.fn()}
        onSignOut={vi.fn()}
      />,
    );
    expect(screen.getByRole('img', { name: 'BeeCircle' })).toBeInTheDocument();
    rerender(
      <AppHeader
        title="Wydarzenia"
        icon={<svg data-testid="module-icon" />}
        user={{ name: 'Jan Kowalski' }}
        notifications={[]}
        onMarkAllRead={vi.fn()}
        onSignOut={vi.fn()}
      />,
    );
    expect(screen.getByTestId('module-icon')).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'BeeCircle' })).not.toBeInTheDocument();
  });

  it('user menu exposes the theme toggle and sign out', async () => {
    const onSignOut = vi.fn();
    renderWithProviders(
      <AppHeader
        title="Pulpit"
        user={{ name: 'Jan Kowalski' }}
        notifications={[]}
        onMarkAllRead={vi.fn()}
        onSignOut={onSignOut}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: /Menu użytkownika/ }));
    const panel = screen.getByRole('dialog', { name: 'Jan Kowalski' });
    expect(within(panel).getByRole('group', { name: 'Motyw' })).toBeInTheDocument();
    await userEvent.click(within(panel).getByRole('button', { name: 'Wyloguj' }));
    expect(onSignOut).toHaveBeenCalledOnce();
  });

  it('shows the current language as a flag badge and in the menu button name', () => {
    renderWithProviders(
      <AppHeader
        title="Übersicht"
        user={{ name: 'Jan Kowalski' }}
        notifications={[]}
        onMarkAllRead={vi.fn()}
        onSignOut={vi.fn()}
      />,
      { locale: 'de' },
    );
    const button = screen.getByRole('button', { name: /Benutzermenü, Sprache: Deutsch/ });
    expect(button.querySelector('[data-locale="de"]')).toHaveAttribute('aria-hidden', 'true');
  });
});
