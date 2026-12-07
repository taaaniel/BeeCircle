import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { FilterChip } from './FilterChip';

const meta = preview.meta({
  title: 'Molecules/FilterChip',
  component: FilterChip,
  args: { label: 'All (42)', selected: true, onClick: fn() },
});

export const Selected = meta.story({});
export const Unselected = meta.story({ args: { selected: false } });
export const Dark = meta.story({ globals: { theme: 'dark' } });
export const DarkUnselected = meta.story({ args: { selected: false }, globals: { theme: 'dark' } });
