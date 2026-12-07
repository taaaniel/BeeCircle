import type { FormEvent } from 'react';
import Button from '@mui/material/Button';
import { expect, fn } from 'storybook/test';
import preview from '#storybook/preview';
import { FormField } from '../../molecules';
import { ApplicationLayout } from '../ApplicationLayout';
import { shellProps, viewports } from '../storyFixtures';
import { FormLayout } from './FormLayout';

const meta = preview.meta({
  title: 'Templates/FormLayout',
  component: FormLayout,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ApplicationLayout {...shellProps('My profile', 'dashboard')}>
        <Story />
      </ApplicationLayout>
    ),
  ],
  args: {
    title: 'Edit details',
    description: 'The board sees these details in the member register.',
    onSubmit: fn((event: FormEvent<HTMLFormElement>) => event.preventDefault()),
    submitAction: (
      <Button type="submit" variant="contained">
        Save changes
      </Button>
    ),
    cancelAction: (
      <Button variant="outlined" href="#profile">
        Cancel
      </Button>
    ),
    children: (
      <>
        <FormField label="First name" defaultValue="John" />
        <FormField label="Last name" defaultValue="Smith" />
        <FormField label="E-mail" type="email" defaultValue="john.smith@example.com" />
        <FormField label="Phone" type="tel" />
        <FormField label="Address" />
        <FormField label="Number of hives" type="number" helperText="Used for the annual report." />
      </>
    ),
  },
});

export const Desktop = meta.story({ globals: viewports.desktop });
export const DesktopDark = meta.story({ globals: { ...viewports.desktop, theme: 'dark' } });
export const Tablet = meta.story({ globals: viewports.tablet });
export const TabletDark = meta.story({ globals: { ...viewports.tablet, theme: 'dark' } });
export const Mobile = meta.story({ globals: viewports.mobile });
export const MobileDark = meta.story({ globals: { ...viewports.mobile, theme: 'dark' } });
export const Submit = meta.story({
  globals: viewports.desktop,
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(args.onSubmit).toHaveBeenCalled();
  },
});
