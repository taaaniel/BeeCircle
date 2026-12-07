import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import preview from '#storybook/preview';
import { StatusChip } from './StatusChip';

const meta = preview.meta({
  title: 'Atoms/StatusChip',
  component: StatusChip,
  args: { label: 'Active', tone: 'success' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'warning', 'error', 'neutral'] },
  },
});

export const Success = meta.story({ args: { icon: <CheckCircleOutlined /> } });
export const Warning = meta.story({ args: { label: 'Draft', tone: 'warning' } });
export const Error = meta.story({ args: { label: 'Overdue', tone: 'error' } });
export const Neutral = meta.story({ args: { label: 'Archived', tone: 'neutral' } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const DarkWarning = meta.story({
  args: { label: 'Draft', tone: 'warning' },
  globals: { theme: 'dark' },
});
