import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { NavigationRail } from '../NavigationRail';
import type { NavItem } from '../types';
import { Sidebar } from './Sidebar';

const items: NavItem[] = [
  { id: 'dashboard', label: 'Pulpit', shortLabel: 'Start', icon: <HomeOutlined />, href: '/' },
  {
    id: 'messages',
    label: 'Wiadomości',
    icon: <MailOutlined />,
    href: '/wiadomosci',
    badgeCount: 3,
  },
];

describe.each([
  ['Sidebar', Sidebar, 'Pulpit'],
  ['NavigationRail', NavigationRail, 'Start'],
] as const)('%s', (_, Nav, dashboardLabel) => {
  it('is a labelled nav marking the active item with aria-current', () => {
    renderWithProviders(<Nav items={items} activeId="dashboard" />);
    const nav = screen.getByRole('navigation', { name: 'Menu główne' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: dashboardLabel })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: /Wiadomości/ })).not.toHaveAttribute('aria-current');
  });

  it('renders badge counts', () => {
    renderWithProviders(<Nav items={items} activeId="dashboard" />);
    expect(screen.getByLabelText('3 nowe')).toHaveTextContent('3');
  });
});
