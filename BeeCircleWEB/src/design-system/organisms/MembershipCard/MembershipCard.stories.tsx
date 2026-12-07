import preview from '#storybook/preview';
import { MembershipCard } from './MembershipCard';

const meta = preview.meta({
  title: 'Organisms/MembershipCard',
  component: MembershipCard,
  args: {
    memberName: 'John Smith',
    associationName: '“Nectar” Beekeepers’ Circle',
    memberNumber: 'KP-0147',
    validUntil: '2026-12-31',
    status: 'active',
  },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const Suspended = meta.story({ args: { status: 'suspended' } });
export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile360', isRotated: false } },
});
