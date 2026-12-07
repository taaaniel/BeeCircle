import { useState } from 'react';
import Button from '@mui/material/Button';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { mockViewportWidth } from '../../../test/viewport';
import { MasterDetailLayout } from './MasterDetailLayout';

function Demo() {
  const [selected, setSelected] = useState(false);
  return (
    <MasterDetailLayout
      list={<Button onClick={() => setSelected(true)}>Zebranie koła</Button>}
      detail={<p>Szczegóły wiadomości</p>}
      showDetail={selected}
      onBack={() => setSelected(false)}
    />
  );
}

let restoreViewport = () => {};
afterEach(() => restoreViewport());

describe('MasterDetailLayout', () => {
  it('on phones shows one pane at a time and goes back to the list', async () => {
    restoreViewport = mockViewportWidth(360);
    const user = userEvent.setup();
    renderWithProviders(<Demo />);
    expect(screen.queryByText('Szczegóły wiadomości')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Zebranie koła' }));
    expect(screen.getByText('Szczegóły wiadomości')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Zebranie koła' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Wstecz' }));
    expect(screen.getByRole('button', { name: 'Zebranie koła' })).toBeInTheDocument();
    expect(screen.queryByText('Szczegóły wiadomości')).not.toBeInTheDocument();
  });

  it('from md shows both panes without a back action', () => {
    restoreViewport = mockViewportWidth(1440);
    renderWithProviders(<Demo />);
    expect(screen.getByRole('button', { name: 'Zebranie koła' })).toBeInTheDocument();
    expect(screen.getByText('Szczegóły wiadomości')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Wstecz' })).not.toBeInTheDocument();
  });
});
