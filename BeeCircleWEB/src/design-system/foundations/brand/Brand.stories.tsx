import preview from '#storybook/preview';
import { BeeMark } from './BeeMark';
import { HoneycombPattern } from './HoneycombPattern';
import { Logo } from './Logo';

const meta = preview.meta({
  title: 'Foundations/Brand',
  component: Logo,
  args: { size: 40, markOnly: false },
});

export const Default = meta.story({});

export const Dark = meta.story({ globals: { theme: 'dark' } });

export const Large = meta.story({ args: { size: 64 } });

export const MarkOnly = meta.story({ args: { markOnly: true } });

export const Mark = meta.story({ render: () => <BeeMark size={96} title="BeeCircle" /> });

export const Honeycomb = meta.story({ render: () => <HoneycombPattern /> });
