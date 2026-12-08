import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { ProtocolCard } from './ProtocolCard';

const props = {
  title: 'Protokół nr 12/2026',
  meetingName: 'Zebranie zarządu',
  meetingDate: '2026-12-12',
  status: 'approved',
} as const;

describe('ProtocolCard', () => {
  it('is a button with the title and status in its name', async () => {
    const onClick = vi.fn();
    renderWithProviders(<ProtocolCard {...props} onClick={onClick} />);
    const card = screen.getByRole('button', {
      name: /Protokół nr 12\/2026.*12\.12\.2026.*Zatwierdzony/,
    });
    await userEvent.click(card);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is a link when href is given', () => {
    renderWithProviders(<ProtocolCard {...props} href="/protocols/12" />);
    expect(screen.getByRole('link', { name: /Protokół nr 12\/2026/ })).toHaveAttribute(
      'href',
      '/protocols/12',
    );
  });

  it('is static without href or onClick', () => {
    renderWithProviders(<ProtocolCard {...props} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
