/** Platform-independent color tokens (no MUI imports) — reusable by a future React Native app. */
export type ColorSchemeName = 'light' | 'dark';

export interface ColorTokens {
  primary: string;
  onPrimary: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceSecondary: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  success: string;
  error: string;
}

/** Light "Modern Honey" and Dark "Forest Premium" (provisional until Figma tokens are approved). */
export const colors: Record<ColorSchemeName, ColorTokens> = {
  light: {
    primary: '#F5B82E',
    onPrimary: '#30251C',
    secondary: '#B97812',
    background: '#FFF9EE',
    surface: '#FFFFFF',
    surfaceSecondary: '#F7EBD4',
    textPrimary: '#30251C',
    textSecondary: '#796956',
    border: '#E5D9C5',
    success: '#397348',
    error: '#B42318',
  },
  dark: {
    primary: '#D4A437',
    onPrimary: '#091D14',
    secondary: '#E9CD89',
    background: '#091D14',
    surface: '#17382A',
    surfaceSecondary: '#214536',
    textPrimary: '#F6EED7',
    textSecondary: '#AAB9AB',
    border: '#375346',
    success: '#8BCB91',
    error: '#FF8278',
  },
};
