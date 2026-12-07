import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { NotificationCenter, type NotificationItem } from './NotificationCenter';

const notifications: NotificationItem[] = [
  { id: 'a', title: 'Ogłoszenie zarządu', meta: 'Dziś', href: '/w/1', unread: true },
  { id: 'b', title: 'Termin składki', meta: '31 stycznia', href: '/s', unread: false },
];

describe('NotificationCenter', () => {
  it('opens a panel listing notifications and marks all as read', async () => {
    const onMarkAllRead = vi.fn();
    renderWithProviders(
      <NotificationCenter notifications={notifications} onMarkAllRead={onMarkAllRead} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Powiadomienia, nieprzeczytane: 1' }));
    const panel = screen.getByRole('dialog', { name: 'Powiadomienia' });
    const links = within(panel).getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAccessibleName(/Nieprzeczytane:\s*Ogłoszenie zarządu/);
    expect(links[0]).toHaveAttribute('href', '/w/1');
    await userEvent.click(
      within(panel).getByRole('button', { name: 'Oznacz wszystkie jako przeczytane' }),
    );
    expect(onMarkAllRead).toHaveBeenCalledOnce();
  });

  it('shows the empty state without the mark-all action', async () => {
    renderWithProviders(<NotificationCenter notifications={[]} onMarkAllRead={vi.fn()} />);
    await userEvent.click(screen.getByRole('button', { name: 'Powiadomienia' }));
    const panel = screen.getByRole('dialog', { name: 'Powiadomienia' });
    expect(within(panel).getByText('Brak powiadomień')).toBeInTheDocument();
    expect(within(panel).queryByRole('button', { name: /Oznacz/ })).not.toBeInTheDocument();
  });
});
