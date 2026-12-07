import EventOutlined from '@mui/icons-material/EventOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import MoreHoriz from '@mui/icons-material/MoreHoriz';
import preview from '#storybook/preview';
import { MobileWebNavigation } from './MobileWebNavigation';

const meta = preview.meta({
  title: 'Organisms/MobileWebNavigation',
  component: MobileWebNavigation,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile360', isRotated: false } },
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
      { id: 'more', label: 'More', icon: <MoreHoriz />, href: '#more' },
    ],
  },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
