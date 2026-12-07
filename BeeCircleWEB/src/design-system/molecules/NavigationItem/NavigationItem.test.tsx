import HomeOutlined from '@mui/icons-material/HomeOutlined';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { NavigationItem } from './NavigationItem';

describe('NavigationItem', () => {
  it('renders a link marked as the current page when active', () => {
    renderWithProviders(<NavigationItem icon={<HomeOutlined />} label="Pulpit" href="/" active />);
    expect(screen.getByRole('link', { name: 'Pulpit' })).toHaveAttribute('aria-current', 'page');
  });

  it('is not marked current when inactive and shows the count', () => {
    renderWithProviders(
      <NavigationItem
        icon={<HomeOutlined />}
        label="Wiadomości"
        href="/wiadomosci"
        badge={{ count: 2, label: 'nowe' }}
      />,
    );
    const link = screen.getByRole('link', { name: /Wiadomości/ });
    expect(link).not.toHaveAttribute('aria-current');
    expect(screen.getByLabelText('2 nowe')).toBeInTheDocument();
  });
});
