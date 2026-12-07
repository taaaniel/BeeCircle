import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { FormField } from './FormField';

describe('FormField', () => {
  it('shows the error instead of the hint and marks the field invalid', () => {
    renderWithProviders(<FormField label="E-mail" helperText="Podpowiedź" error="Błędny adres" />);
    const input = screen.getByLabelText('E-mail');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Błędny adres');
    expect(screen.queryByText('Podpowiedź')).not.toBeInTheDocument();
  });
});
