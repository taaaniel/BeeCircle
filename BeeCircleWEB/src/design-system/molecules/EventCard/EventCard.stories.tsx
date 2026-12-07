import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { EventCard } from './EventCard';

const meta = preview.meta({
  title: 'Molecules/EventCard',
  component: EventCard,
  args: {
    title: "Members' meeting",
    startsAt: '2026-12-12T17:00',
    place: 'Village hall',
    onConfirmAttendance: fn(),
  },
});

export const WithAction = meta.story({});
export const Confirmed = meta.story({ args: { attendanceConfirmed: true } });
export const InfoOnly = meta.story({ args: { onConfirmAttendance: undefined } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
