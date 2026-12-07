import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { ConfirmDialog } from './ConfirmDialog';

const meta = preview.meta({
  title: 'Molecules/ConfirmDialog',
  component: ConfirmDialog,
  args: {
    open: true,
    title: 'Archive member?',
    description: 'Membership history will remain available to authorised people.',
    confirmLabel: 'Archive',
    onConfirm: fn(),
    onCancel: fn(),
  },
});

export const Default = meta.story({});
export const Destructive = meta.story({
  args: {
    title: 'Delete document?',
    description: 'This action cannot be undone.',
    confirmLabel: 'Delete',
    destructive: true,
  },
});
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const DarkDestructive = meta.story({
  args: {
    title: 'Delete document?',
    description: 'This action cannot be undone.',
    confirmLabel: 'Delete',
    destructive: true,
  },
  globals: { theme: 'dark' },
});
