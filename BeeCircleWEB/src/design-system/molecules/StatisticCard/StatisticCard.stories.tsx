import GroupOutlined from '@mui/icons-material/GroupOutlined';
import preview from '#storybook/preview';
import { StatisticCard } from './StatisticCard';

const meta = preview.meta({
  title: 'Molecules/StatisticCard',
  component: StatisticCard,
  args: { label: 'Circle members', value: 72, icon: <GroupOutlined /> },
});

export const Default = meta.story({});
export const WithTrend = meta.story({ args: { trend: '+3 this month' } });
export const WithoutIcon = meta.story({
  args: { icon: undefined, label: 'Fees paid', value: '64/72' },
});
export const Dark = meta.story({
  args: { trend: '+3 this month' },
  globals: { theme: 'dark' },
});
