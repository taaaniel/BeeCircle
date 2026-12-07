import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { MessageCard } from './MessageCard';

const meta = preview.meta({
  title: 'Molecules/MessageCard',
  component: MessageCard,
  args: {
    sender: 'Circle board',
    subject: "Members' meeting",
    preview: 'You are invited to our next meeting.',
    sentAt: '2026-12-07T09:30',
    onClick: fn(),
  },
});

export const Read = meta.story({});
export const Unread = meta.story({ args: { unread: true } });
export const LongPreview = meta.story({
  args: {
    preview:
      "You are invited to the next circle members' meeting. We will discuss the season plan, fees and buying foundation wax for spring.",
  },
});
export const Dark = meta.story({ args: { unread: true }, globals: { theme: 'dark' } });
