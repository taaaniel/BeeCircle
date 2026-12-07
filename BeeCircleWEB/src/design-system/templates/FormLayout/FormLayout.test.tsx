import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { FormLayout } from './FormLayout';

describe('FormLayout', () => {
  it('renders a labelled form with fields and actions; submit calls onSubmit', async () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    const user = userEvent.setup();
    renderWithProviders(
      <FormLayout
        title="Edytuj dane"
        onSubmit={onSubmit}
        submitAction={<Button type="submit">Zapisz zmiany</Button>}
        cancelAction={<Button href="/profil">Anuluj</Button>}
      >
        <TextField label="Nazwa" />
      </FormLayout>,
    );

    const form = screen.getByRole('form', { name: 'Edytuj dane' });
    expect(form).toContainElement(screen.getByRole('textbox', { name: 'Nazwa' }));
    expect(screen.getByRole('link', { name: 'Anuluj' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Zapisz zmiany' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
