---
name: storybook
description: Write Storybook (React + Vite) stories for BeeCircle components with theme, viewport, a11y and MSW support.
---

- Config in BeeCircleWEB/.storybook; preview uses the same theme as the app and a global toolbar for light/dark.
- Titles: Foundations/, Atoms/, Molecules/, Organisms/, Templates/, Screens/. `tags: ['autodocs']`.
- Add only applicable stories (Default, Disabled, Loading, Error, Empty, Selected, Responsive…). Realistic Polish mock data; no placeholders marked done.
- Use `fn()` for actions, `play` functions for meaningful interactions; MSW handlers via `parameters.msw` for data-driven organisms.
- Verify with `npm run build-storybook` (and dev start when needed). Never claim it works without running it.
