import { describe, expect, it } from 'vitest';
import { colors } from '../tokens';
import { theme } from './theme';

describe('theme', () => {
  it('maps BeeCircle tokens to both MUI color schemes', () => {
    expect(theme.colorSchemes.light?.palette.primary.main).toBe(colors.light.primary);
    expect(theme.colorSchemes.dark?.palette.background.default).toBe(colors.dark.background);
    expect(theme.colorSchemes.dark?.palette.background.secondary).toBe(
      colors.dark.surfaceSecondary,
    );
  });

  it('uses rem typography and keeps the browser root font size', () => {
    expect(theme.typography.h1.fontSize).toBe('1.75rem');
    expect(theme.typography.htmlFontSize).toBe(16);
  });

  it('exposes palette values as CSS variables', () => {
    expect(theme.vars.palette.primary.main).toMatch(/^var\(--mui-palette-primary-main/);
  });
});
