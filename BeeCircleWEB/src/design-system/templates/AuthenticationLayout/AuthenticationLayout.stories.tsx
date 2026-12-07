import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import preview from '#storybook/preview';
import { FormField, PasswordField } from '../../molecules';
import { viewports } from '../storyFixtures';
import { AuthenticationLayout } from './AuthenticationLayout';

const meta = preview.meta({
  title: 'Templates/AuthenticationLayout',
  component: AuthenticationLayout,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Sign in',
    description: 'Use the e-mail address registered by your circle.',
    children: (
      <>
        <FormField label="E-mail" type="email" autoComplete="email" />
        <PasswordField label="Password" autoComplete="current-password" />
        <Button variant="contained" fullWidth>
          Sign in
        </Button>
        <Link href="#reset-password">Forgot your password?</Link>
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
