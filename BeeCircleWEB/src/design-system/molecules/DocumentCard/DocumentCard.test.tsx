import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { DocumentCard } from './DocumentCard';

describe('DocumentCard', () => {
  it('exposes an open link described by the document name', () => {
    renderWithProviders(
      <DocumentCard
        name="Statut koła"
        category="Dokument organizacyjny"
        fileType="PDF"
        sizeBytes={1258291}
        addedAt="2026-11-20"
        href="/pliki/statut.pdf"
      />,
    );
    expect(screen.getByText('PDF · 1,2 MB')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'Otwórz dokument' });
    expect(link).toHaveAttribute('href', '/pliki/statut.pdf');
    expect(link).toHaveAccessibleDescription('Statut koła');
  });
});
