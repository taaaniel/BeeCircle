---
name: material-ui
description: BeeCircle-specific Material UI rules (theme location, styling layers, wrappers). Load with material-ui-theming / material-ui-styling for official API guidance.
---

- Official API guidance: skills `material-ui-theming` and `material-ui-styling` (MUI v9). Docs: mui.com/material-ui/customization/theming, …/css-theme-variables/overview.
- Theme: BeeCircleWEB/src/design-system/theme. One `createTheme({ cssVariables: { colorSchemeSelector: 'data' }, colorSchemes: { light, dark } })`; tokens imported from src/design-system/tokens (platform-independent, no MUI imports there).
- Mode switching: `useColorScheme()` (system/light/dark); never duplicate components per theme. Dark-specific styles via `theme.applyStyles('dark', …)`; read values via `theme.vars`.
- Project override of MUI guidance: no `sx` or inline `style` in app/business components. Use theme `components` (defaultProps/styleOverrides/variants) first, then `styled()` in `<Name>.styles.ts`. `sx` allowed only in stories for layout demos.
- Wrap an MUI component only when it adds BeeCircle styling, behaviour or a stable API; otherwise use MUI directly.
- Imports: one-level paths (`@mui/material/Button`). Icons from `@mui/icons-material`.
- Typography in rem; keep default root font size; Inter via @fontsource-variable/inter.
