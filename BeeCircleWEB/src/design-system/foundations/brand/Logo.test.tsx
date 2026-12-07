import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { Logo } from './Logo';

describe('Logo', () => {
  it('shows the wordmark with a decorative mark', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByText('BeeCircle')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('labels the mark when shown alone', () => {
    renderWithProviders(<Logo markOnly />);
    expect(screen.getByRole('img', { name: 'BeeCircle' })).toBeInTheDocument();
  });
});
