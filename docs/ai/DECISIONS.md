# Durable decisions
Format: ID — date — decision. Reason. Consequences.
- D001–D005 (2026-12-04, mobile-era) — superseded by D006 except: D002 semantic tokens Modern Honey/Forest Premium; D004 low-cost orchestrator workflow; D005 multi-role RBAC, account ≠ member record, default deny, mock auth is not security.
- D006 — 2026-12-07 — Web First: React+TS+Vite+MUI web MVP; React Native/Expo deferred (docs/deferred/mobile). Reason: user strategy change. Consequence: mobile tickets frozen, tokens kept platform-independent.
- D007 — 2026-12-07 — Web app lives in `BeeCircleWEB/` (folder requested by user); docs/.claude stay at repo root. Avoids moving the user-requested folder.
- D008 — 2026-12-07 — TypeScript 6.0.x instead of 7.0 (Vite template default). Reason: typescript-eslint 8.74 supports TS <6.1. Revisit when typescript-eslint supports TS 7.
- D009 — 2026-12-07 — ESLint (flat config) replaces template oxlint, per agreed stack.
- D010 — 2026-12-07 — MUI theme: one `createTheme` with `colorSchemes` + `cssVariables` (`colorSchemeSelector: 'data'`), mode via `useColorScheme`; installed official MUI skills material-ui-theming/styling (v9). Project rule overrides MUI guidance: no `sx` in business components.
- D011 — 2026-12-07 — Figma MCP not configured; provisional design from `design/references/*.png`; visual QA BLOCKED until Figma access.
- D012 — 2026-12-07 — Git repo at repo root, remote origin github.com/taaaniel/BeeCircle (main). Commit/push only when the user authorizes.
- D013 — 2026-12-07 — Storybook 11 CSF Next (`preview.meta/story`, import `#storybook/preview`), stories tested via @storybook/addon-vitest in Chromium with a11y `test: 'error'`. Toolbar theme remounts `BeeCircleThemeProvider` with `storageManager={null}` (no effect-based sync).
- D014 — 2026-12-07 — MUI 9 removed system props on Stack/Typography: layout via `styled` in `*.styles.ts`; dynamic style values via typed styled props (`shouldForwardProp`), no inline `style`.
- D015 — 2026-12-07 — Atoms: only UserAvatar, StatusChip, CountBadge are wrappers; Button/IconButton/TextField/Checkbox/Radio/Switch/Select/Divider/Skeleton/Progress/Tooltip/Link are used directly from MUI, styled by theme overrides. Honey (#F5B82E) never used as text on light surfaces (contrast); text/warning use text.primary.
- D016 — 2026-12-07 — Figma MCP (remote, read-only use) connected; supersedes D011. Approved Figma overrides design/references.
- D017 — 2026-12-07 — Navigation organisms take `NavItem[]` (+ optional `shortLabel`) and `activeId`; they know nothing about routes/roles (filtering via can() in WEB-012) and do not hide themselves per breakpoint — templates decide. ThemeModeToggle lives in the avatar popover (fits 360px, a11y).
- D018 — 2026-12-07 — Own minimal i18n in design-system/i18n (no deps): `pl.ts` is the source, `en.ts: Messages` (missing key = compile error), `useMessages()` → `{ t, locale }`, interpolation via small functions. Built-in component strings come from the dictionary; label props still override. Intl: pl→pl-PL, en→en-GB. Storybook defaults to EN (toolbar switch), app and unit tests default to PL. Stories and sample data in English.
