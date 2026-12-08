# BeeCircle | Web First MVP
React + TypeScript (strict) + Vite + Material UI web app in `BeeCircleWEB/`. Polish UI; English code, URLs/routes, commits and tech docs; talk to the user in Polish (short reports, max 8 lines). Domain: beecircleapp.com.

**Start every session with `docs/ai/STATUS.md`**, then the relevant `docs/ai/BACKLOG.md` row. Do not redo DONE tasks without regression, dependency change or explicit request. Details live in docs, not here: `docs/PRODUCT.md` (scope), `docs/ARCHITECTURE.md` (stack, boundaries), `docs/ai/DECISIONS.md`.

## Scope
Current: Web MVP, component library (Atomic Design), Storybook, mock API (MSW) prepared for a future ASP.NET Core backend. Not now: React Native/Expo (deferred, see `docs/deferred/`), real backend, real auth, real message delivery or payments. The user writes the backend himself — mentor, never complete his exercises (skill `backend-mentor`).

## Rules
- Keep code as simple as possible and tested. No speculative abstractions, no unneeded dependencies (no Next.js, Redux, Tailwind, other UI libs without approval).
- Design System first: tokens (platform-independent) → MUI theme (`colorSchemes` + `cssVariables`) → atoms → molecules → organisms → templates → screens. No hardcoded colors/spacing in features; no `sx`/inline styles in business components (use `styled` in `*.styles.ts` or theme overrides).
- Permissions via `can(permission)`, never role-name checks in components. Frontend RBAC is UI-only, not security.
- Business components never import mocks; data goes through typed API client + TanStack Query.
- Figma (read-only): https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5 — mapping in `docs/ai/DESIGN_MAP.md`; without Figma MCP use `design/references/` and mark visual QA as BLOCKED, never PASS.
- Main session = orchestrator; delegate only when specialization adds value; give agents task ID, files, criteria only. Use direct tools for small tasks.
- Git: inspect status first, preserve user changes, no destructive ops, no push; commit only when the user authorizes. Never add `Co-Authored-By` or other AI attribution lines to commits or PRs.
- After each task update BACKLOG, STATUS, one WORKLOG line, DECISIONS only when durable; at the end of each session append a dated entry to `docs/HISTORY.md`. Never mark DONE without evidence (typecheck/tests/build output).
