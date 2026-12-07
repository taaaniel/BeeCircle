import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { SearchField } from './SearchField';

describe('SearchField', () => {
  it('reports typed text', async () => {
    const onChange = vi.fn();
    renderWithProviders(<SearchField value="" onChange={onChange} label="Szukaj członka" />);
    expect(screen.queryByRole('button', { name: 'Wyczyść wyszukiwanie' })).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole('searchbox', { name: 'Szukaj członka' }), 'J');
    expect(onChange).toHaveBeenCalledWith('J');
  });

  it('clears the value', async () => {
    const onChange = vi.fn();
    renderWithProviders(<SearchField value="Jan" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Wyczyść wyszukiwanie' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});
