import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { MessageCard } from './MessageCard';

const props = {
  sender: 'Zarząd koła',
  subject: 'Zebranie członków',
  preview: 'Zapraszamy na najbliższe spotkanie.',
  sentAt: '2026-12-07T09:30',
};

describe('MessageCard', () => {
  it('announces the unread state in the accessible name', async () => {
    const onClick = vi.fn();
    renderWithProviders(<MessageCard {...props} unread onClick={onClick} />);
    const card = screen.getByRole('button', { name: /^Nieprzeczytana: Zebranie członków/ });
    await userEvent.click(card);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not announce read messages as unread', () => {
    renderWithProviders(<MessageCard {...props} href="/wiadomosci/1" />);
    const link = screen.getByRole('link', { name: /Zebranie członków/ });
    expect(link).not.toHaveAccessibleName(/Nieprzeczytana/);
    expect(link).toHaveAttribute('href', '/wiadomosci/1');
  });
});
