import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { mockViewportWidth } from '../../../test/viewport';
import type { NavItem } from '../../organisms';
import { ApplicationLayout } from './ApplicationLayout';

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Pulpit', shortLabel: 'Start', icon: <HomeOutlined />, href: '/' },
  ...['messages', 'members', 'protocols', 'events', 'documents'].map((id) => ({
    id,
    label: id,
    icon: <MailOutlined />,
    href: `/${id}`,
  })),
];

const header = {
  title: 'Pulpit',
  user: { name: 'Jan Kowalski' },
  notifications: [],
  onMarkAllRead: () => {},
  onSignOut: () => {},
};

let restoreViewport = () => {};
afterEach(() => restoreViewport());

function renderAt(width: number) {
  restoreViewport = mockViewportWidth(width);
  renderWithProviders(
    <ApplicationLayout navItems={navItems} activeId="dashboard" header={header}>
      <p>Treść strony</p>
    </ApplicationLayout>,
  );
}

describe('ApplicationLayout', () => {
  it.each([
    [360, 'mobile (max 5 items)', 'Start', 5],
    [834, 'rail', 'Start', 6],
    [1440, 'sidebar', 'Pulpit', 6],
  ])('at %ipx renders a single %s navigation', (width, _, dashboardLabel, itemCount) => {
    renderAt(width);
    // getByRole throws when more than one navigation landmark is rendered.
    const nav = screen.getByRole('navigation', { name: 'Menu główne' });
    expect(within(nav).getAllByRole('link')).toHaveLength(itemCount);
    expect(screen.getByRole('link', { name: dashboardLabel })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('has a skip link targeting main as the first focusable element', () => {
    renderAt(1440);
    const main = screen.getByRole('main');
    const skip = screen.getByRole('link', { name: 'Przejdź do treści' });
    expect(skip).toHaveAttribute('href', `#${main.id}`);
    expect(main).toHaveAttribute('tabindex', '-1');
    expect(main).toHaveTextContent('Treść strony');
    expect(screen.getAllByRole('link')[0]).toBe(skip);
  });
});
