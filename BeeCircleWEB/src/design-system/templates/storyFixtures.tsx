import EventOutlined from '@mui/icons-material/EventOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import { fn } from 'storybook/test';
import type { ApplicationLayoutProps } from './ApplicationLayout';

/** Story-only: app shell props for templates rendered inside ApplicationLayout. */
export const shellProps = (
  title: string,
  activeId: string,
): Omit<ApplicationLayoutProps, 'children'> => ({
  activeId,
  associationName: '“Nectar” Beekeepers’ Circle',
  navItems: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      shortLabel: 'Home',
      icon: <HomeOutlined />,
      href: '#dashboard',
    },
    { id: 'members', label: 'Members', icon: <GroupOutlined />, href: '#members' },
    {
      id: 'messages',
      label: 'Messages',
      icon: <MailOutlined />,
      href: '#messages',
      badgeCount: 3,
    },
    { id: 'events', label: 'Events', icon: <EventOutlined />, href: '#events' },
    { id: 'chronicle', label: 'Chronicle', icon: <MenuBookOutlined />, href: '#chronicle' },
    { id: 'documents', label: 'Documents', icon: <FolderOutlined />, href: '#documents' },
  ],
  header: {
    title,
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
    ],
  },
});

/** Story globals for the three reference viewports (360 / 834 / 1440). */
export const viewports = {
  mobile: { viewport: { value: 'mobile360', isRotated: false } },
  tablet: { viewport: { value: 'tabletPortrait', isRotated: false } },
  desktop: { viewport: { value: 'desktop', isRotated: false } },
} as const;
