import PersonAddOutlined from '@mui/icons-material/PersonAddOutlined';
import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { QuickActionCard } from './QuickActionCard';

const meta = preview.meta({
  title: 'Molecules/QuickActionCard',
  component: QuickActionCard,
  args: {
    icon: <PersonAddOutlined />,
    label: 'Add member',
    description: 'Manage the circle',
    onClick: fn(),
  },
});

export const Default = meta.story({});
export const LabelOnly = meta.story({ args: { description: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
