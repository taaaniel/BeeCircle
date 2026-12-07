import { expect, fn, waitFor, within } from 'storybook/test';
import preview from '#storybook/preview';
import { NotificationCenter } from './NotificationCenter';

const meta = preview.meta({
  title: 'Organisms/NotificationCenter',
  component: NotificationCenter,
  args: {
    onMarkAllRead: fn(),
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
        title: "Members' meeting",
        meta: 'Tomorrow, 17:00 · Events',
        href: '#events/2',
        unread: true,
      },
      {
        id: 'n3',
        title: 'Membership fee due',
        meta: '31 January · Fees',
        href: '#fees',
        unread: false,
      },
    ],
  },
});

export const Default = meta.story({});

export const Open = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Notifications/ }));
    const body = within(document.body);
    const panel = await body.findByRole('dialog', { name: 'Notifications' });
    await waitFor(() => expect(panel).toBeVisible());
    await userEvent.click(body.getByRole('button', { name: 'Mark all as read' }));
    await expect(args.onMarkAllRead).toHaveBeenCalled();
  },
});

export const OpenDark = meta.story({
  globals: { theme: 'dark' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Notifications/ }));
  },
});

export const Empty = meta.story({
  args: { notifications: [] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Notifications' }));
    const empty = await within(document.body).findByText('No notifications');
    await waitFor(() => expect(empty).toBeVisible());
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile360', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Notifications/ }));
  },
});
