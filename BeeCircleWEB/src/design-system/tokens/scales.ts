/** Platform-independent layout and typography scales (px values; web converts typography to rem). */
export const spacingUnit = 8;

export const radius = { sm: 8, md: 12, lg: 16, xl: 20, pill: 999 } as const;

export const fontFamily =
  "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

/** [fontSize, lineHeight, fontWeight] */
export const typeScale = {
  h1: [28, 36, 700],
  h2: [24, 32, 600],
  h3: [20, 28, 600],
  h4: [18, 26, 600],
  subtitle1: [16, 24, 600],
  subtitle2: [14, 20, 600],
  body1: [16, 24, 400],
  body2: [14, 20, 400],
  caption: [12, 16, 500],
  button: [16, 24, 600],
} as const satisfies Record<string, readonly [number, number, number]>;

/** Minimum interactive target size (WCAG 2.2 target size, older users). */
export const touchTarget = 48;

export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } as const;
