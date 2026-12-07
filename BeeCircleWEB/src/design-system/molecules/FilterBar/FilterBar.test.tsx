import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { FilterBar } from './FilterBar';

const options = [
  { value: 'active', label: 'Aktywni' },
  { value: 'pending', label: 'Oczekujący' },
] as const;

describe('FilterBar', () => {
  it('marks selected chips and adds a value on click', async () => {
    const onChange = vi.fn();
    renderWithProviders(
      <FilterBar label="Filtry" options={options} selected={['active']} onChange={onChange} />,
    );
    expect(screen.getByRole('group', { name: 'Filtry' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Aktywni' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Oczekujący' }));
    expect(onChange).toHaveBeenCalledWith(['active', 'pending']);
  });

  it('removes a selected value on click', async () => {
    const onChange = vi.fn();
    renderWithProviders(
      <FilterBar label="Filtry" options={options} selected={['active']} onChange={onChange} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Aktywni' }));
    expect(onChange).toHaveBeenCalledWith([]);
  });
});
