import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { EmptyState } from './EmptyState';

const meta = preview.meta({
  title: 'Molecules/EmptyState',
  component: EmptyState,
  args: {
    title: 'No documents',
    description: 'Add the first document to share it with members.',
    action: { label: 'Add document', onClick: fn() },
  },
});

export const Default = meta.story({});
export const WithoutAction = meta.story({ args: { action: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
