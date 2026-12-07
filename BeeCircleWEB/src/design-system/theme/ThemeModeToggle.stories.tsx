import { expect, waitFor } from 'storybook/test';
import preview from '#storybook/preview';
import { ThemeModeToggle } from './ThemeModeToggle';

const meta = preview.meta({
  title: 'Foundations/ThemeModeToggle',
  component: ThemeModeToggle,
});

export const Default = meta.story({});

export const Dark = meta.story({ globals: { theme: 'dark' } });

export const SwitchToDark = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Ciemny' }));
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'dark'),
    );
  },
});
