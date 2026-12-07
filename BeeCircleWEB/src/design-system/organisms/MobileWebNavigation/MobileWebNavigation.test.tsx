import HomeOutlined from '@mui/icons-material/HomeOutlined';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import type { NavItem } from '../types';
import { MobileWebNavigation } from './MobileWebNavigation';

const item = (n: number): NavItem => ({
  id: `i${n}`,
  label: `Pozycja ${n}`,
  icon: <HomeOutlined />,
  href: `/p${n}`,
});

describe('MobileWebNavigation', () => {
  it('shows at most 5 items', () => {
    renderWithProviders(<MobileWebNavigation items={[1, 2, 3, 4, 5, 6, 7].map(item)} />);
    expect(screen.getAllByRole('link')).toHaveLength(5);
    expect(screen.queryByRole('link', { name: 'Pozycja 6' })).not.toBeInTheDocument();
  });

  it('marks the active item, prefers the short label and shows the badge', () => {
    renderWithProviders(
      <MobileWebNavigation
        items={[{ ...item(1), shortLabel: 'Start', badgeCount: 2 }, item(2)]}
        activeId="i1"
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Menu główne' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start/ })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Pozycja 2' })).not.toHaveAttribute('aria-current');
    expect(screen.getByLabelText('2 nowe')).toBeInTheDocument();
  });
});
