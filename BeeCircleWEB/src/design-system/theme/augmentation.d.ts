import '@mui/material/styles';
// Enables typings for `theme.vars` (CSS theme variables).
import type {} from '@mui/material/themeCssVarsAugmentation';

// BeeCircle token: secondary surface (e.g. cards on cards, sidebar).
declare module '@mui/material/styles' {
  interface TypeBackground {
    secondary: string;
  }
}
