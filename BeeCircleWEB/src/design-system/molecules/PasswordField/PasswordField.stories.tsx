import preview from '#storybook/preview';
import { PasswordField } from './PasswordField';

const meta = preview.meta({
  title: 'Molecules/PasswordField',
  component: PasswordField,
  args: { label: 'Password', defaultValue: 'honeybee123' },
});

export const Default = meta.story({});
export const Error = meta.story({ args: { error: 'Password must be at least 8 characters' } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
