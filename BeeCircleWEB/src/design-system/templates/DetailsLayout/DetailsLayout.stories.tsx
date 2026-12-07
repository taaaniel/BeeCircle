import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import preview from '#storybook/preview';
import { MemberStatusBadge } from '../../molecules';
import { ApplicationLayout } from '../ApplicationLayout';
import { shellProps, viewports } from '../storyFixtures';
import { DetailsLayout } from './DetailsLayout';

const meta = preview.meta({
  title: 'Templates/DetailsLayout',
  component: DetailsLayout,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ApplicationLayout {...shellProps('Members', 'members')}>
        <Story />
      </ApplicationLayout>
    ),
  ],
  args: {
    title: 'John Smith',
    backHref: '#members',
    backLabel: 'Back to members',
    meta: (
      <>
        <MemberStatusBadge status="active" />
        <Typography variant="body2" color="textSecondary">
          Member no. KP-0147 · since 15 March 2019
        </Typography>
      </>
    ),
    actions: <Button variant="outlined">Edit</Button>,
    children: (
      <Card>
        <CardContent>
          <Typography variant="h3" component="h3" gutterBottom>
            Contact
          </Typography>
          <Typography>john.smith@example.com · +44 20 7946 0958</Typography>
        </CardContent>
      </Card>
    ),
    aside: (
      <Card>
        <CardContent>
          <Typography variant="h3" component="h3" gutterBottom>
            Roles
          </Typography>
          <Typography>Chairman · Member</Typography>
        </CardContent>
      </Card>
    ),
  },
});

export const Desktop = meta.story({ globals: viewports.desktop });
export const DesktopDark = meta.story({ globals: { ...viewports.desktop, theme: 'dark' } });
export const Tablet = meta.story({ globals: viewports.tablet });
export const TabletDark = meta.story({ globals: { ...viewports.tablet, theme: 'dark' } });
export const Mobile = meta.story({ globals: viewports.mobile });
export const MobileDark = meta.story({ globals: { ...viewports.mobile, theme: 'dark' } });
export const WithoutAside = meta.story({
  args: { aside: undefined },
  globals: viewports.desktop,
});
