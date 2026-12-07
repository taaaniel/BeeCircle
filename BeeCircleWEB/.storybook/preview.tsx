import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonMsw from 'msw-storybook-addon';
import { isLocale, localeNames, locales, LocaleProvider } from '../src/design-system/i18n';
import { BeeCircleThemeProvider } from '../src/design-system/theme';

const viewport = (
  name: string,
  width: number,
  height: number,
  type: 'mobile' | 'tablet' | 'desktop',
) => ({
  name,
  styles: { width: `${width}px`, height: `${height}px` },
  type,
});

export default definePreview({
  addons: [
    addonA11y(),
    addonDocs(),
    // App handlers are initial handlers; override per story with `beforeEach({ msw }) { msw.use(...) }`.
    addonMsw(async () => {
      const { worker } = await import('../src/mocks/browser');
      await worker.start({ quiet: true, onUnhandledFrame: 'bypass' });
      return worker;
    }),
  ],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'BeeCircle theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Modern Honey (light)' },
          { value: 'dark', title: 'Forest Premium (dark)' },
        ],
      },
    },
    locale: {
      description: 'Language of built-in component strings',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        dynamicTitle: true,
        items: locales.map((value) => ({ value, title: localeNames[value] })),
      },
    },
  },
  initialGlobals: { theme: 'light', locale: 'en' },
  decorators: [
    // Toolbar theme drives the scheme; remount on change, no persistence between stories.
    (Story, { globals }) => {
      const scheme = globals.theme === 'dark' ? 'dark' : 'light';
      return (
        <BeeCircleThemeProvider key={scheme} defaultMode={scheme} storageManager={null}>
          <Story />
        </BeeCircleThemeProvider>
      );
    },
    // Toolbar locale (EN default, the app defaults to Polish); remount on change like the theme.
    (Story, { globals }) => {
      const locale = isLocale(globals.locale) ? globals.locale : 'en';
      return (
        <LocaleProvider key={locale} locale={locale}>
          <Story />
        </LocaleProvider>
      );
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    a11y: { test: 'error' },
    viewport: {
      options: {
        mobile360: viewport('Phone 360', 360, 780, 'mobile'),
        mobile430: viewport('Phone 430', 430, 932, 'mobile'),
        tabletPortrait: viewport('Tablet portrait 834', 834, 1194, 'tablet'),
        tabletLandscape: viewport('Tablet landscape 1194', 1194, 834, 'tablet'),
        laptop: viewport('Laptop 1280', 1280, 800, 'desktop'),
        desktop: viewport('Desktop 1440', 1440, 900, 'desktop'),
      },
    },
  },
});
