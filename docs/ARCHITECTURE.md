# Architecture (Web MVP)
App: `BeeCircleWEB/` — React 19, TypeScript 6 (strict), Vite 8, Material UI 9 (Emotion), React Router 7, TanStack Query 5, React Hook Form + Zod, MSW, Vitest + RTL, Playwright, Storybook 11, ESLint + Prettier. Node 22 LTS, npm (lockfile committed).

## Structure (create folders only when needed)
```
src/app/{providers,router,layouts,configuration}
src/design-system/{tokens,theme,foundations,atoms,molecules,organisms,templates}
src/features/<feature>/{api,components,pages}
src/shared/{api,hooks,types,utils,constants,validation,permissions}
src/mocks/{handlers,fixtures,repositories}
src/test/            # test utilities (render with providers)
```
Dependency rule: design-system → (nothing app-specific); features → design-system, shared; app → all. No circular imports; mocks imported only by `src/mocks` bootstrap and tests/stories.

## Theme
`tokens/` = plain TS values (colors per scheme, spacing, radius, typography, shadows), reusable by a future React Native app. `theme/` = single MUI `createTheme` with `colorSchemes {light, dark}`, `cssVariables` (data-attribute selector), TS augmentation, component overrides. Modes: system/light/dark via `useColorScheme`.

## Data
Typed `apiClient` (fetch, ProblemDetails errors) → feature query hooks → components. MSW simulates proposed ASP.NET Core endpoints; enabled only by `VITE_ENABLE_MSW=true`. Dates ISO, money in grosz. Multi-association data scoped by `associationId`.
`src/shared/api`: `apiClient` (base `VITE_API_BASE_URL`, default `/api`; errors → `ApiError` from ProblemDetails, status 0 = network; aborts rethrown). `src/app/providers`: QueryClient (staleTime 30s, no retry on 4xx, 1 retry on 5xx/network). `src/mocks`: `handlers/` (aggregated), `browser.ts` (worker, started before render), `node.ts` (Vitest, unhandled = error), `utils` (`withSimulation`: latency `VITE_MOCK_LATENCY_MS`, errors via `x-mock-error` header or `?mockError=` → ProblemDetails). Stories override with `beforeEach({ msw }) { msw.use(...) }`.

## RBAC
Permission keys (e.g. `members.create`), roles = sets of permissions, user effective permissions = union in selected association, default deny. `can()` gates routes, navigation, actions. UI-only — real authorization belongs to the backend.

## Responsive
Breakpoints: xs 0, sm 600, md 900, lg 1200, xl 1536. Mobile browser: bottom navigation; tablet: navigation rail; desktop (≥1200): sidebar. Verify 360/390/430/834/1194/1280/1440.
