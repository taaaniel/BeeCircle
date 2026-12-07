import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';
import EventOutlined from '@mui/icons-material/EventOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import MailOutlined from '@mui/icons-material/MailOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined';
import preview from '#storybook/preview';
import { Sidebar } from './Sidebar';

const meta = preview.meta({
  title: 'Organisms/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'desktop', isRotated: false } },
  args: {
    subtitle: '“Nectar” Beekeepers’ Circle',
    activeId: 'dashboard',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <HomeOutlined />, href: '#dashboard' },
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
      {
        id: 'payments',
        label: 'Fees and payments',
        icon: <PaymentsOutlined />,
        href: '#fees',
      },
      { id: 'documents', label: 'Documents', icon: <FolderOutlined />, href: '#documents' },
      {
        id: 'admin',
        label: 'Administration',
        icon: <AdminPanelSettingsOutlined />,
        href: '#administration',
      },
    ],
  },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const MessagesActive = meta.story({ args: { activeId: 'messages' } });
