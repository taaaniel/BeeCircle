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
    await userEvent.click(await canvas.findByRole('button', { name: 'Dark' }));
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'dark'),
    );
  },
});

/** Toolbar "Language: Polski" renders the built-in Polish labels used by the app. */
export const PolishLocale = meta.story({
  globals: { locale: 'pl' },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('group', { name: 'Motyw' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Jasny' })).toBeVisible();
  },
});
