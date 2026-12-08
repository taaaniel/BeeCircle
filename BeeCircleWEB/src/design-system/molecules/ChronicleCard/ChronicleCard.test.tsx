import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { ChronicleCard } from './ChronicleCard';

describe('ChronicleCard', () => {
  it('links to the entry and renders the cover with alt text', () => {
    renderWithProviders(
      <ChronicleCard
        title="Podsumowanie sezonu"
        date="2026-12-12"
        excerpt="Relacja ze spotkania."
        cover={{ src: '/okladka.jpg', alt: 'Członkowie koła przy pasiece' }}
        href="/chronicle/1"
      />,
    );
    expect(screen.getByRole('link', { name: /Podsumowanie sezonu/ })).toHaveAttribute(
      'href',
      '/chronicle/1',
    );
    expect(screen.getByRole('img', { name: 'Członkowie koła przy pasiece' })).toBeInTheDocument();
    expect(screen.getByText('12 grudnia 2026')).toBeInTheDocument();
  });
});
