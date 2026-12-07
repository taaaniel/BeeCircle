import preview from '#storybook/preview';
import { ColorPalette, RadiusScale, SpacingScale, TypographyScale } from './Foundations';

const meta = preview.meta({
  title: 'Foundations/Tokens',
  component: ColorPalette,
  parameters: { layout: 'padded' },
});

export const ColorsLight = meta.story({ name: 'Colors — Modern Honey', args: { scheme: 'light' } });

export const ColorsDark = meta.story({
  name: 'Colors — Forest Premium',
  args: { scheme: 'dark' },
  globals: { theme: 'dark' },
});

export const Typography = meta.story({ render: () => <TypographyScale /> });

export const Spacing = meta.story({ render: () => <SpacingScale /> });

export const Radius = meta.story({ render: () => <RadiusScale /> });
