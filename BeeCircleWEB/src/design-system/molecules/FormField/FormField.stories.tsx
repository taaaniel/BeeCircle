import preview from '#storybook/preview';
import { FormField } from './FormField';

const meta = preview.meta({
  title: 'Molecules/FormField',
  component: FormField,
  args: {
    label: 'Full name',
    defaultValue: 'John Smith',
    helperText: 'As on your ID card',
  },
});

export const Default = meta.story({});
export const Error = meta.story({
  args: { label: 'Email', defaultValue: 'john@', error: 'Enter a valid email address' },
});
export const Required = meta.story({ args: { required: true, defaultValue: '' } });
export const Disabled = meta.story({ args: { disabled: true, helperText: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const DarkError = meta.story({
  args: { label: 'Email', defaultValue: 'john@', error: 'Enter a valid email address' },
  globals: { theme: 'dark' },
});
