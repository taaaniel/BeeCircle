---
name: react-web-development
description: Implement BeeCircle React web features (Vite, React Router, TanStack Query, React Hook Form + Zod) simply and testably.
---

- App lives in BeeCircleWEB/. Feature code in src/features/<feature>/{components,api,pages}; shared code in src/shared; UI library in src/design-system (must not import features).
- Functional components, small and focused. Derive values during render; no useEffect for derived state; no blanket useMemo/useCallback.
- Server state only via TanStack Query hooks in features/<x>/api (query keys + query fns + mutations). Never fetch or import mocks in presentational components.
- Forms: React Hook Form + zodResolver; schema in the feature, Polish error messages, accessible labels and helper text.
- Routing: React Router; route guards use `can(permission)`.
- Responsive with MUI breakpoints (360–430 / 834 / 1194 / 1280 / 1440+); one screen implementation, no duplicated per-device screens.
- Test behaviour with Vitest + RTL (render with test providers from src/test). E2E for critical flows with Playwright.
