import { useState } from 'react';
import EventOutlined from '@mui/icons-material/EventOutlined';
import { expect, fn, waitFor, within } from 'storybook/test';
import preview from '#storybook/preview';
import { SearchField } from '../../molecules';
import { AppHeader } from './AppHeader';

function DemoSearch() {
  const [value, setValue] = useState('');
  return <SearchField label="Search" value={value} onChange={setValue} />;
}

const meta = preview.meta({
  title: 'Organisms/AppHeader',
  component: AppHeader,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Dashboard',
    user: { name: 'John Smith' },
    onMarkAllRead: fn(),
    onSignOut: fn(),
    notifications: [
      {
        id: 'n1',
        title: 'Board announcement',
        meta: 'Today, 10:24 · Messages',
        href: '#messages/1',
        unread: true,
      },
      {
        id: 'n2',
        title: 'Membership fee due',
        meta: '31 January · Fees',
        href: '#fees',
        unread: false,
      },
    ],
  },
});

export const Desktop = meta.story({
  args: { search: <DemoSearch /> },
  globals: { viewport: { value: 'desktop', isRotated: false } },
});
export const WithModuleIcon = meta.story({
  args: { title: 'Events', icon: <EventOutlined /> },
  globals: { viewport: { value: 'desktop', isRotated: false } },
});
export const DesktopDark = meta.story({
  args: { search: <DemoSearch /> },
  globals: { theme: 'dark', viewport: { value: 'desktop', isRotated: false } },
});
export const Tablet = meta.story({
  args: { search: <DemoSearch /> },
  globals: { viewport: { value: 'tabletPortrait', isRotated: false } },
});
export const Mobile = meta.story({
  args: { search: <DemoSearch /> },
  globals: { viewport: { value: 'mobile360', isRotated: false } },
});
export const UserMenuOpen = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /User menu/ }));
    const panel = await within(document.body).findByRole('dialog', { name: 'John Smith' });
    await waitFor(() => expect(within(panel).getByRole('group', { name: 'Theme' })).toBeVisible());
    await userEvent.click(within(panel).getByRole('button', { name: 'Sign out' }));
    await expect(args.onSignOut).toHaveBeenCalled();
  },
});
