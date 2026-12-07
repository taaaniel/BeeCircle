import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { ProtocolCard } from './ProtocolCard';

const meta = preview.meta({
  title: 'Molecules/ProtocolCard',
  component: ProtocolCard,
  args: {
    title: 'Minutes no. 12/2026',
    meetingName: 'Board meeting',
    meetingDate: '2026-12-12',
    status: 'approved',
    onClick: fn(),
  },
});

export const Approved = meta.story({});
export const Draft = meta.story({ args: { status: 'draft' } });
export const Submitted = meta.story({ args: { status: 'submitted' } });
export const Locked = meta.story({ args: { status: 'locked' } });
export const Static = meta.story({ args: { onClick: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
