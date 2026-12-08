# BeeCircle

Web-first MVP for beekeeping associations (beecircleapp.com). React + TypeScript (strict) + Vite + Material UI, with a component library documented in Storybook and a mock API (MSW) prepared for a future ASP.NET Core backend.

## Screenshots
The web app in English (one of 11 UI languages), on the mock API with demo data. Designs come from the [Figma file](https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5); regenerate these images with `npm run screenshots` in `BeeCircleWEB/`.

| Dashboard (board member, desktop) | Members register |
| --- | --- |
| ![Dashboard](docs/screenshots/dashboard-board.png) | ![Members](docs/screenshots/members-list.png) |
| **Member details** | **Add member form** |
| ![Member details](docs/screenshots/member-details.png) | ![Member form](docs/screenshots/member-form.png) |

| Demo sign-in | Treasurer dashboard (mobile) | Members (mobile, dark theme) |
| --- | --- | --- |
| ![Sign in](docs/screenshots/login.png) | ![Treasurer dashboard](docs/screenshots/dashboard-treasurer-mobile.png) | ![Members dark](docs/screenshots/members-mobile-dark.png) |

## Repository layout
- `BeeCircleWEB/` — web app and design system (`src/design-system/{tokens,theme,foundations,atoms,molecules,organisms}`).
- `docs/HISTORY.md` — narrative history of the work (paste into a new AI session as context).
- `docs/backend-learning/` — backend learning path, domain model and API contracts.
- `docs/` — product scope (`PRODUCT.md`), architecture (`ARCHITECTURE.md`), AI workflow state (`docs/ai/STATUS.md`, `BACKLOG.md`, `DECISIONS.md`, `DESIGN_MAP.md`).
- `design/references/` — fallback design screenshots; the source of truth is Figma: https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5

## Getting started (any computer)
Requirements: Git and Node.js 22.12+ (LTS) with npm.
```sh
git clone https://github.com/taaaniel/BeeCircleApp.git
cd BeeCircleApp/BeeCircleWEB
npm ci                       # exact versions from package-lock.json
npm run dev                  # app on http://localhost:5173 (mock API on, demo login)
npm run storybook            # component library on http://localhost:6006
npx playwright install       # once, only if you want to run e2e tests
```
`.env.development` (committed) enables the mock API; no secrets or backend are needed.

Checks: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build`, `npm run build-storybook`, `npm run test:e2e`.

## Conventions
- Code, commits and technical docs in English; the UI defaults to Polish and supports 11 languages.
- Design system first: tokens → MUI theme → atoms → molecules → organisms → templates → screens.
- Demo data only: no real authentication, payments or message delivery in the MVP.

## Working with Claude Code
Start a session with `/beecircle-workflow`; progress is tracked in `docs/ai/STATUS.md` and `docs/ai/BACKLOG.md`.
