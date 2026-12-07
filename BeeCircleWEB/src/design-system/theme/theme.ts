import type { ElementType } from 'react';
import { createTheme, type PaletteOptions } from '@mui/material/styles';
import {
  breakpoints,
  colors,
  fontFamily,
  radius,
  spacingUnit,
  touchTarget,
  typeScale,
  type ColorTokens,
} from '../tokens';

const rem = (px: number) => `${px / 16}rem`;

const variant = (key: keyof typeof typeScale) => {
  const [size, lineHeight, fontWeight] = typeScale[key];
  return { fontSize: rem(size), lineHeight: `${lineHeight / size}`, fontWeight };
};

const palette = (c: ColorTokens): PaletteOptions => ({
  primary: { main: c.primary, dark: c.primaryHover, contrastText: c.onPrimary },
  secondary: { main: c.icon },
  success: { main: c.success },
  error: { main: c.error },
  background: { default: c.background, paper: c.surface, secondary: c.surfaceSecondary },
  text: { primary: c.textPrimary, secondary: c.textSecondary },
  divider: c.border,
});

export interface BeeCircleThemeOptions {
  /**
   * Renders every MUI link-capable component (`href` on ButtonBase/ListItemButton) with this
   * component, e.g. an adapter to React Router `Link`. The design system stays router-agnostic.
   */
  linkComponent?: ElementType;
}

/** Single BeeCircle theme: both color schemes exposed as CSS variables (`--mui-*`). */
export const createBeeCircleTheme = ({ linkComponent }: BeeCircleThemeOptions = {}) =>
  createTheme({
    cssVariables: { colorSchemeSelector: 'data-mui-color-scheme' },
    colorSchemes: {
      light: { palette: palette(colors.light) },
      dark: { palette: palette(colors.dark) },
    },
    breakpoints: { values: breakpoints },
    spacing: spacingUnit,
    shape: { borderRadius: radius.md },
    typography: {
      fontFamily,
      h1: variant('h1'),
      h2: variant('h2'),
      h3: variant('h3'),
      h4: variant('h4'),
      h5: variant('h4'),
      h6: variant('body1'),
      subtitle1: variant('subtitle1'),
      subtitle2: variant('subtitle2'),
      body1: variant('body1'),
      body2: variant('body2'),
      caption: variant('caption'),
      button: { ...variant('button'), textTransform: 'none' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': { animationDuration: '0.01ms', transitionDuration: '0.01ms' },
          },
        },
      },
      MuiTypography: {
        // Subtitles are emphasized text, not headings (keeps heading order valid).
        defaultProps: { variantMapping: { subtitle1: 'p', subtitle2: 'p' } },
      },
      MuiButtonBase: {
        defaultProps: linkComponent ? { LinkComponent: linkComponent } : {},
        styleOverrides: {
          root: ({ theme }) => ({
            '&.Mui-focusVisible': {
              outline: `3px solid ${theme.vars.palette.secondary.main}`,
              outlineOffset: 2,
            },
          }),
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: touchTarget, borderRadius: radius.md, paddingInline: 20 },
          // Honey on cream fails contrast: text buttons use body text color.
          text: ({ theme }) => ({ color: theme.vars.palette.text.primary }),
          outlined: ({ theme }) => ({
            borderColor: theme.vars.palette.primary.main,
            color: theme.vars.palette.text.primary,
          }),
        },
      },
      MuiIconButton: {
        styleOverrides: { root: { minWidth: touchTarget, minHeight: touchTarget } },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            gap: theme.spacing(1),
            minHeight: touchTarget,
            '&.Mui-selected, &.Mui-selected:hover': {
              backgroundColor: theme.vars.palette.primary.main,
              color: theme.vars.palette.primary.contrastText,
            },
          }),
        },
      },
      MuiAvatar: {
        styleOverrides: {
          colorDefault: ({ theme }) => ({
            backgroundColor: `rgb(${theme.vars.palette.primary.mainChannel} / 0.22)`,
            color: theme.vars.palette.text.primary,
            fontWeight: 700,
          }),
        },
      },
      MuiLink: {
        defaultProps: { underline: 'hover' },
        styleOverrides: {
          root: ({ theme }) => ({ color: theme.vars.palette.text.primary, fontWeight: 600 }),
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: radius.pill },
          bar: { borderRadius: radius.pill },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiCard: {
        defaultProps: { variant: 'outlined' },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: radius.lg,
            boxShadow: '0 1px 2px rgb(48 37 28 / 0.05), 0 4px 16px rgb(48 37 28 / 0.06)',
            ...theme.applyStyles('dark', { boxShadow: '0 4px 16px rgb(0 0 0 / 0.25)' }),
          }),
        },
      },
      MuiChip: {
        styleOverrides: { root: { borderRadius: radius.pill }, label: { fontWeight: 600 } },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: radius.md,
            minHeight: touchTarget,
            backgroundColor: theme.vars.palette.background.paper,
          }),
        },
      },
      MuiTextField: {
        defaultProps: { fullWidth: true },
      },
      MuiTooltip: {
        defaultProps: { arrow: true },
      },
    },
  });

export const theme = createBeeCircleTheme();
