import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { ChronicleCard } from './ChronicleCard';

const coverSvg = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160"><rect width="320" height="160" fill="#E9B949"/><circle cx="160" cy="80" r="40" fill="#30251C"/></svg>',
)}`;

const meta = preview.meta({
  title: 'Molecules/ChronicleCard',
  component: ChronicleCard,
  args: {
    title: 'Season summary',
    date: '2026-12-12',
    excerpt: "A report from the circle members' meeting.",
    onClick: fn(),
  },
});

export const Default = meta.story({});
export const WithCover = meta.story({
  args: { cover: { src: coverSvg, alt: 'Circle members at the apiary' } },
});
export const Dark = meta.story({
  args: { cover: { src: coverSvg, alt: 'Circle members at the apiary' } },
  globals: { theme: 'dark' },
});
