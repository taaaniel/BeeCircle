import Typography from '@mui/material/Typography';
import { expect, fn } from 'storybook/test';
import preview from '#storybook/preview';
import { MessageCard } from '../../molecules';
import { shellProps, viewports } from '../storyFixtures';
import { ApplicationLayout } from './ApplicationLayout';

const meta = preview.meta({
  title: 'Templates/ApplicationLayout',
  component: ApplicationLayout,
  parameters: { layout: 'fullscreen' },
  args: {
    ...shellProps('Dashboard', 'dashboard'),
    children: (
      <>
        <Typography variant="h3" component="h2" gutterBottom>
          Latest messages
        </Typography>
        <MessageCard
          sender="Circle board"
          subject="Members' meeting – reminder"
          preview="We meet on 12 December at 5 pm in the village hall."
          sentAt="2026-12-07T10:24"
          unread
          onClick={fn()}
        />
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
export const SkipLinkFocused = meta.story({
  globals: viewports.desktop,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: 'Skip to content' })).toHaveFocus();
  },
});
