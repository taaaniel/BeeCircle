# Architecture
Inspect existing repo/package manager before bootstrap. If empty, choose Expo managed TypeScript with Expo Router; choose compatible versions via current official docs and Expo install. Do not create nested app if repository already contains one. Use React Hook Form + Zod for complex forms, TanStack Query when repository async state warrants it, Zustand only for small cross-screen client state; avoid redundant dependencies. Keep React state for local UI.

Suggested tree (adapt existing conventions):
```
app/                         # Expo Router routes, thin screen wrappers
src/design-system/{tokens,themes,foundations,atoms,molecules,organisms,templates}/
src/features/<feature>/{screens,components,domain,services,hooks}/
src/shared/{types,auth,repositories,mocks,utils}/
.storybook/                  # choose actual platform setup per supported version
reports/design-qa/
docs/ai/
```
Use typed repository interfaces and injectable mock implementations with predictable seed data. Keep domain logic independent of navigation/rendering. Mock persistent storage only as needed; use local storage abstraction, do not store real credentials. Mock role permissions explicit, centralized `can(permission, associationId)`, checked at navigation/action and repository boundaries. Data changes persist locally where tickets require it. Dates use ISO internally, Polish display; money integer grosz. Never conflate membership status with fee status. No real backend, web product, telemetry or network delivery.

Theme: semantic foreground/background/surface/border/accent/onPrimary/status tokens; font Inter if bundled/licensed and supported, fallback system; scale 4,8,12,16,20,24,32,40,48,64. Light base #FFF9EE, surface #FFFFFF, primary #F5B82E, text #30251C; dark base #091D14, surface #17382A, primary #D4A437, text #F6EED7. Refine contrast with approved Figma. Use window dimensions, not device names: compact <600dp, medium 600–899dp, expanded ≥900dp for tablets; verify 360/390/430/834/1194. No desktop web layouts in app MVP. Safe areas, keyboard, scrolling, screen reader and font scaling.

Testing: use compatible Expo/Jest/RNTL setup; unit tests for permissions, fee logic and protocol workflow; component tests for forms and state; integration test key flows. Visual QA via simulator/device screenshots vs approved Figma, same viewport/theme/data. Storybook for native; optional web preview of components only if explicitly wanted, not a web product.
