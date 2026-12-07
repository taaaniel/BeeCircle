---
name: qa-testing
description: Run scoped checks (typecheck, lint, Vitest, Playwright, builds) for BeeCircle web tasks.
---

- From BeeCircleWEB: `npm run typecheck`, `npm run lint`, `npm test -- <path>`, `npm run test:e2e`, `npm run build`, `npm run build-storybook`.
- Prefer changed test files first; full suite at milestones.
- Test user-visible behaviour: theme switching, navigation, permission-based UI, forms/validation, member CRUD, roles, messages, protocol approval, protocol→chronicle, mock API errors.
- Report exit codes and concise failures. Static reading never replaces running tests.
