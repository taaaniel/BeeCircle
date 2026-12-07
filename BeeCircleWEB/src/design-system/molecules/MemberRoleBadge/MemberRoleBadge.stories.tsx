import preview from '#storybook/preview';
import { MemberRoleBadge } from './MemberRoleBadge';

const meta = preview.meta({
  title: 'Molecules/MemberRoleBadge',
  component: MemberRoleBadge,
  args: { role: 'Chair' },
});

export const Default = meta.story({});
export const Member = meta.story({ args: { role: 'Member' } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
