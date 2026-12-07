import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { CountBadge } from './CountBadge';

describe('CountBadge', () => {
  it('announces the count with its meaning', () => {
    renderWithProviders(<CountBadge count={3} label="nieprzeczytane wiadomości" />);
    expect(screen.getByLabelText('3 nieprzeczytane wiadomości')).toHaveTextContent('3');
  });

  it('caps large values and hides zero', () => {
    const { rerender } = renderWithProviders(<CountBadge count={150} label="powiadomienia" />);
    expect(screen.getByText('99+')).toBeInTheDocument();
    rerender(<CountBadge count={0} label="powiadomienia" />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });
});
