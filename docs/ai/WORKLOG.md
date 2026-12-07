# Worklog (append-only, compact)
Format: `date | task | status | changed paths | checks | remaining`
2026-12-04 | starter | — | starter configuration only | none | —
2026-12-07 | WEB-001 | DONE | CLAUDE.md, .claude/agents, .claude/skills (+material-ui-theming/styling from mui/material-ui, +mattpocock-skills plugin user-scope), docs/ai/*, docs/ARCHITECTURE.md, docs/deferred/mobile | n/a (docs) | Figma MCP missing
2026-12-07 | WEB-002 | DONE | BeeCircleWEB/{package.json,vite.config.ts,eslint.config.js,.prettierrc.json,playwright.config.ts,.env.*} | typecheck/lint/format/test/build OK; e2e 4/4 (desktop+Pixel 7) | —
2026-12-07 | WEB-003 | DONE | src/design-system/{tokens,theme}, src/test | 5 unit tests (mode switch light/dark/system, token mapping, css vars) | Figma tokens unverified (D011)
2026-12-07 | WEB-004 | DONE | BeeCircleWEB/.storybook/*, src/design-system/foundations/*, ThemeModeToggle.stories.tsx, vite.config.ts (vitest projects unit+storybook) | 13 tests (5 unit, 8 stories incl. axe a11y + play), build-storybook OK, screenshots light/dark checked | Figma compare BLOCKED (D011)
2026-12-07 | WEB-005 | DONE | src/design-system/foundations/brand/{BeeMark,Logo,HoneycombPattern} | Logo tests 2, Brand stories 6 (a11y) | wordmark vs Figma unverified
2026-12-07 | WEB-006 | DONE | src/design-system/atoms/{UserAvatar,StatusChip,CountBadge,Primitives.stories}, theme overrides (Avatar, Link, LinearProgress, Chip label, text Button, input surface) | 39 tests pass (axe found+fixed 3 contrast issues), build, build-storybook, screenshots light/dark | Figma compare BLOCKED
