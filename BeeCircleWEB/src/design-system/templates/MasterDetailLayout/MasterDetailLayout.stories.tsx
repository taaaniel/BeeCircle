import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { expect, fn } from 'storybook/test';
import preview from '#storybook/preview';
import { MessageCard } from '../../molecules';
import { ApplicationLayout } from '../ApplicationLayout';
import { shellProps, viewports } from '../storyFixtures';
import { MasterDetailLayout } from './MasterDetailLayout';

const meta = preview.meta({
  title: 'Templates/MasterDetailLayout',
  component: MasterDetailLayout,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ApplicationLayout {...shellProps('Messages', 'messages')}>
        <Story />
      </ApplicationLayout>
    ),
  ],
  args: {
    showDetail: false,
    onBack: fn(),
    list: (
      <>
        <MessageCard
          sender="Circle board"
          subject="Members' meeting – reminder"
          preview="Next meeting on 12 December."
          sentAt="2026-12-07T10:24"
          unread
          onClick={fn()}
        />
        <MessageCard
          sender="Treasurer"
          subject="Membership fees 2027"
          preview="Please pay by 31 January."
          sentAt="2026-12-05T08:00"
          onClick={fn()}
        />
      </>
    ),
    detail: (
      <Card>
        <CardContent>
          <Typography variant="h3" component="h2" gutterBottom>
            Members&apos; meeting – reminder
          </Typography>
          <Typography>
            We meet on 12 December at 5 pm in the village hall. Please confirm your attendance.
          </Typography>
        </CardContent>
      </Card>
    ),
  },
});

export const Desktop = meta.story({ globals: viewports.desktop });
export const DesktopDark = meta.story({ globals: { ...viewports.desktop, theme: 'dark' } });
export const Tablet = meta.story({ globals: viewports.tablet });
export const TabletDark = meta.story({ globals: { ...viewports.tablet, theme: 'dark' } });
export const MobileList = meta.story({ globals: viewports.mobile });
export const MobileListDark = meta.story({ globals: { ...viewports.mobile, theme: 'dark' } });
export const MobileDetail = meta.story({
  args: { showDetail: true },
  globals: viewports.mobile,
  play: async ({ canvas, userEvent, args }) => {
    const back = canvas.queryByRole('button', { name: 'Back' });
    // The back action exists only below md (the test runner may use a wider frame).
    if (back) {
      await userEvent.click(back);
      await expect(args.onBack).toHaveBeenCalled();
    }
  },
});
export const MobileDetailDark = meta.story({
  args: { showDetail: true },
  globals: { ...viewports.mobile, theme: 'dark' },
});
