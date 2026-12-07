import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import preview from '#storybook/preview';
import { NavigationItem } from './NavigationItem';

const meta = preview.meta({
  title: 'Molecules/NavigationItem',
  component: NavigationItem,
  args: { icon: <HomeOutlined />, label: 'Dashboard', href: '#dashboard' },
});

export const Default = meta.story({});
export const Active = meta.story({ args: { active: true } });
export const WithBadge = meta.story({
  args: {
    icon: <MailOutlined />,
    label: 'Messages',
    href: '#messages',
    badge: { count: 3, label: 'unread messages' },
  },
});
export const Dark = meta.story({ args: { active: true }, globals: { theme: 'dark' } });
