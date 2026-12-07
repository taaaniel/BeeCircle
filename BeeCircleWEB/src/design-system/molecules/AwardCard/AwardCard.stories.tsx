import preview from '#storybook/preview';
import { AwardCard } from './AwardCard';

const meta = preview.meta({
  title: 'Molecules/AwardCard',
  component: AwardCard,
  args: {
    name: 'Gold badge',
    description: 'For many years of contribution to the circle and to promoting beekeeping.',
    awardedAt: '2026-05-20',
    memberName: 'John Smith',
  },
});

export const Default = meta.story({});
export const OwnProfile = meta.story({ args: { memberName: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
