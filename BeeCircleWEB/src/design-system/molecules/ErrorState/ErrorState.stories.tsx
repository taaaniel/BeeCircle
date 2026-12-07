import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { ErrorState } from './ErrorState';

const meta = preview.meta({
  title: 'Molecules/ErrorState',
  component: ErrorState,
  args: { onRetry: fn() },
});

export const Default = meta.story({});
export const CustomMessage = meta.story({
  args: {
    title: 'Could not load members',
    description: 'The server is not responding at the moment.',
  },
});
export const Dark = meta.story({ globals: { theme: 'dark' } });
