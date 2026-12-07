import preview from '#storybook/preview';
import { CountBadge } from './CountBadge';

const meta = preview.meta({
  title: 'Atoms/CountBadge',
  component: CountBadge,
  args: { count: 3, label: 'nieprzeczytane wiadomości' },
});

export const Default = meta.story({});
export const Overflow = meta.story({ args: { count: 120 } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
