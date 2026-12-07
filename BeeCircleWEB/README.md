# BeeCircle Web

Web MVP for beekeeping associations (React 19, TypeScript, Vite, Material UI 9). Polish UI; mock API only (MSW) — authentication, authorization and message delivery are **simulated**.

## Commands

| Command                                             | Purpose                                                                    |
| --------------------------------------------------- | -------------------------------------------------------------------------- |
| `npm run dev`                                       | App dev server (MSW enabled via `.env.development`)                        |
| `npm run build` / `preview`                         | Production build / preview                                                 |
| `npm run typecheck` · `lint` · `format:check`       | Static checks                                                              |
| `npm test`                                          | Unit tests (jsdom) + Storybook story tests (Chromium, a11y + interactions) |
| `npm run test:unit` · `test:stories` · `test:watch` | Subsets / watch                                                            |
| `npm run test:e2e`                                  | Playwright (desktop 1440 + Pixel 7)                                        |
| `npm run storybook` · `build-storybook`             | Component library                                                          |

Requires Node ≥ 22.12. First e2e run: `npx playwright install chromium`.

## Structure

`src/design-system/tokens` (platform-independent) → `theme` (MUI `colorSchemes` + CSS variables) → foundations/atoms/molecules/organisms/templates. See `../docs/ARCHITECTURE.md`.

## Environment

`VITE_API_BASE_URL` (default `/api`), `VITE_ENABLE_MSW` (`true` only in dev/demo). Never put secrets in `VITE_` variables.
