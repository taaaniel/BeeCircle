# Component inventory
Status: TODO / WIP / DONE (story + tests where behaviour). Path relative to BeeCircleWEB/src/design-system.

| Component | Level | Path | Story | Tests | Status | Notes |
|---|---|---|---|---|---|---|
| theme (light/dark, css vars) | theme | theme/theme.ts | — | theme.test.ts | DONE | tokens provisional (Figma) |
| BeeCircleThemeProvider | theme | theme/BeeCircleThemeProvider.tsx | (decorator) | via toggle tests | DONE | |
| ThemeModeToggle | foundation | theme/ThemeModeToggle.tsx | Foundations/ThemeModeToggle | unit + play | DONE | |
| ColorPalette, TypographyScale, SpacingScale, RadiusScale | foundation | foundations/Foundations.tsx | Foundations/Tokens | story a11y | DONE | |
| BeeMark, Logo, HoneycombPattern | foundation | foundations/brand | Foundations/Brand | Logo.test.tsx | DONE | SVG provisional |
| UserAvatar (+getInitials) | atom | atoms/UserAvatar | Atoms/UserAvatar | yes | DONE | |
| StatusChip | atom | atoms/StatusChip | Atoms/StatusChip | story a11y | DONE | tones success/warning/error/neutral |
| CountBadge | atom | atoms/CountBadge | Atoms/CountBadge | yes | DONE | |
| MUI primitives (Button…Link) | atom | theme overrides | Atoms/MUI Primitives | story a11y | DONE | no wrappers (D015) |
