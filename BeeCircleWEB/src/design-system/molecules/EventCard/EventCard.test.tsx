import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { EventCard } from './EventCard';

const props = { title: 'Zebranie członków koła', startsAt: '2026-12-12T17:00', place: 'Świetlica' };

describe('EventCard', () => {
  it('confirms attendance via a button described by the event title', async () => {
    const onConfirm = vi.fn();
    renderWithProviders(<EventCard {...props} onConfirmAttendance={onConfirm} />);
    expect(screen.getByText('17:00 · Świetlica')).toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'Potwierdź obecność' });
    expect(button).toHaveAccessibleDescription('Zebranie członków koła');
    await userEvent.click(button);
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('shows the confirmed status instead of the action', () => {
    renderWithProviders(<EventCard {...props} attendanceConfirmed onConfirmAttendance={vi.fn()} />);
    expect(screen.getByText('Obecność potwierdzona')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
