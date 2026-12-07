# BeeCircle

Web-first MVP for beekeeping associations (beecircleapp.com). React + TypeScript (strict) + Vite + Material UI, with a component library documented in Storybook and a mock API (MSW) prepared for a future ASP.NET Core backend.

## Repository layout
- `BeeCircleWEB/` — web app and design system (`src/design-system/{tokens,theme,foundations,atoms,molecules,organisms}`).
- `docs/` — product scope (`PRODUCT.md`), architecture (`ARCHITECTURE.md`), AI workflow state (`docs/ai/STATUS.md`, `BACKLOG.md`, `DECISIONS.md`, `DESIGN_MAP.md`).
- `design/references/` — fallback design screenshots; the source of truth is Figma: https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5

## Getting started
```sh
cd BeeCircleWEB
npm install
npm run dev         # app on http://localhost:5173
npm run storybook   # component library on http://localhost:6006
```

Checks: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build`, `npm run build-storybook`, `npm run test:e2e`.

## Conventions
- Code, commits and technical docs in English; the product UI is Polish.
- Design system first: tokens → MUI theme → atoms → molecules → organisms → templates → screens.
- Demo data only: no real authentication, payments or message delivery in the MVP.

## Working with Claude Code
Start a session with `/beecircle-workflow`; progress is tracked in `docs/ai/STATUS.md` and `docs/ai/BACKLOG.md`.
