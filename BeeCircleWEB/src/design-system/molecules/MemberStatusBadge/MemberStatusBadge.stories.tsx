import preview from '#storybook/preview';
import { MemberStatusBadge } from './MemberStatusBadge';

const meta = preview.meta({
  title: 'Molecules/MemberStatusBadge',
  component: MemberStatusBadge,
  args: { status: 'active' },
  argTypes: {
    status: { control: 'inline-radio', options: ['active', 'pending', 'suspended', 'archived'] },
  },
});

export const Active = meta.story({});
export const Pending = meta.story({ args: { status: 'pending' } });
export const Suspended = meta.story({ args: { status: 'suspended' } });
export const Archived = meta.story({ args: { status: 'archived' } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
