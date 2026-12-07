import preview from '#storybook/preview';
import { UserAvatar } from './UserAvatar';

const meta = preview.meta({
  title: 'Atoms/UserAvatar',
  component: UserAvatar,
  args: { name: 'John Smith', size: 44 },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const Large = meta.story({ args: { name: 'Anna Brown', size: 96 } });
