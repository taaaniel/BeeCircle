import EventOutlined from '@mui/icons-material/EventOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import preview from '#storybook/preview';
import { NavigationRail } from './NavigationRail';

const meta = preview.meta({
  title: 'Organisms/NavigationRail',
  component: NavigationRail,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'tabletPortrait', isRotated: false } },
  args: {
    activeId: 'dashboard',
    items: [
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
        shortLabel: 'Inbox',
        icon: <MailOutlined />,
        href: '#messages',
        badgeCount: 3,
      },
      {
        id: 'events',
        label: 'Events',
        shortLabel: 'Calendar',
        icon: <EventOutlined />,
        href: '#events',
      },
      {
        id: 'payments',
        label: 'Fees and payments',
        shortLabel: 'Fees',
        icon: <PaymentsOutlined />,
        href: '#fees',
      },
      { id: 'documents', label: 'Documents', icon: <FolderOutlined />, href: '#documents' },
    ],
  },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
