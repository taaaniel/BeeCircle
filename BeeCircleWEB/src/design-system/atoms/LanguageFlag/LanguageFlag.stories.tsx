import { styled } from '@mui/material/styles';
import preview from '#storybook/preview';
import { localeNames, locales } from '../../i18n';
import { LanguageFlag } from './LanguageFlag';

const Grid = styled('ul')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(11rem, 1fr))',
  gap: theme.spacing(1.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  color: theme.vars.palette.text.primary,
}));

const Item = styled('li')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const meta = preview.meta({
  title: 'Atoms/LanguageFlag',
  component: LanguageFlag,
  args: { locale: 'pl', size: 24 },
  argTypes: { locale: { control: 'select', options: locales } },
});

export const Default = meta.story({});

/** All 11 UI languages with native names (flags are decorative, names carry meaning). */
const renderAll = ({ size }: { size?: number }) => (
  <Grid>
    {locales.map((locale) => (
      <Item key={locale}>
        <LanguageFlag locale={locale} size={size} />
        <span lang={locale}>{localeNames[locale]}</span>
      </Item>
    ))}
  </Grid>
);

export const AllFlags = meta.story({ render: renderAll });

export const AllFlagsDark = meta.story({ render: renderAll, globals: { theme: 'dark' } });

export const Sizes = meta.story({
  render: ({ locale }) => (
    <Grid>
      {[12, 16, 20, 24].map((size) => (
        <Item key={size}>
          <LanguageFlag locale={locale} size={size} />
          <span>{size}px</span>
        </Item>
      ))}
    </Grid>
  ),
});
