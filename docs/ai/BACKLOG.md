# Web MVP backlog
Statuses: TODO / IN_PROGRESS / BLOCKED / REVIEW / DONE (DONE = acceptance verified with evidence). Only orchestrator edits. Mobile tickets: docs/deferred/mobile/BACKLOG_MOBILE.md.
Paths relative to `BeeCircleWEB/` unless noted.

| ID | Title | Dep | Pri | Status | Acceptance | Files |
|---|---|---|---|---|---|---|
| WEB-001 | Workflow migration to Web First | — | P0 | DONE | CLAUDE.md, agents, skills, docs, backlog updated; mobile deferred; MUI skills installed | CLAUDE.md, .claude/, docs/ |
| WEB-002 | React foundation & tooling | 001 | P0 | DONE | strict TS, MUI+Emotion, ESLint+Prettier, Vitest+RTL, Playwright, scripts dev/build/typecheck/lint/format:check/test/test:watch/test:e2e/storybook/build-storybook; all pass | package.json, configs |
| WEB-003 | Tokens + MUI theme (light/dark/system) | 002 | P0 | DONE | platform-independent tokens; createTheme colorSchemes+cssVariables; TS augmentation; Inter; ThemeModeToggle; tests for mode switching | src/design-system/{tokens,theme} |
| WEB-004 | Storybook setup + Foundations | 003 | P0 | DONE | same theme as app, light/dark toolbar, viewports 360–1440, a11y, autodocs, MSW addon; Foundations stories (colors, typography, spacing, radius, elevation); build-storybook passes | .storybook, src/design-system/foundations |
| WEB-005 | Branding (Logo, BeeMark, Honeycomb, hero) | 004 | P1 | TODO | SVG brand components with stories in both themes | src/design-system/foundations/brand |
| WEB-006 | Atoms | 004 | P0 | TODO | Wrappers only where BeeCircle-specific (Avatar initials, StatusChip, CountBadge…); MUI defaults via theme overrides; stories + tests for behaviour | src/design-system/atoms |
| WEB-007 | Molecules | 006 | P0 | TODO | FormField, SearchField, PasswordField, NavigationItem, MemberListItem, Member*Badge, Event/Message/Protocol/Chronicle/Document/Award cards, QuickActionCard, StatisticCard, EmptyState, ErrorState, ConfirmDialog, FilterBar | src/design-system/molecules |
| WEB-008 | Shell organisms | 007 | P0 | TODO | AppHeader, Sidebar, NavigationRail, MobileWebNavigation, NotificationCenter, MembershipCard; responsive stories | src/design-system/organisms |
| WEB-009 | Templates | 008 | P1 | TODO | ApplicationLayout, AuthenticationLayout, ListLayout, DetailsLayout, MasterDetailLayout, FormLayout | src/design-system/templates |
| WEB-010 | Design QA milestone (component library) | 009 | P0 | BLOCKED | screenshots vs approved Figma both themes; blocked: Figma MCP unavailable (D011) | reports/design-qa |
| WEB-011 | Mock API foundation | 002 | P0 | TODO | apiClient + ProblemDetails, env switch, TanStack Query provider, MSW browser/node setup, latency/error simulation, tests | src/shared/api, src/mocks |
| WEB-012 | Auth mock + RBAC + routing shell | 009,011 | P0 | TODO | demo login, association select, session, logout, can(), guarded routes/nav, demo role switch; tests | src/app, src/features/authentication, src/shared/permissions |
| WEB-013 | Backend learning docs skeleton | 011 | P1 | TODO | docs/backend-learning/* created, learning path, contract template | docs/backend-learning |
| WEB-014 | Dashboard (member/board/admin) | 012 | P0 | TODO | role-based dashboard per tablet-light reference | src/features/dashboard |
| WEB-015 | Members | 012 | P0 | TODO | list/search/filter/pagination, create/edit (RHF+Zod), details, archive, member without account; tests | src/features/members |
| WEB-016 | Roles & permissions mgmt | 015 | P0 | TODO | preset+custom roles, multi-role assignment, permissions manager | src/features/roles |
| WEB-017 | Membership card | 015 | P1 | TODO | card + demo QR (clearly non-verifying) | src/features/membership-card |
| WEB-018 | Awards | 015 | P2 | TODO | catalogue, member awards, assign | src/features/awards |
| WEB-019 | Messages | 016 | P0 | TODO | inbox, details, compose (all/roles/selected), confirm, simulated send, read/unread | src/features/messages |
| WEB-020 | Protocols | 016 | P0 | TODO | list, create/edit, attendance/agenda/resolutions/votes, submit/approve, locked version | src/features/protocols |
| WEB-021 | Chronicle + protocol→chronicle | 020 | P0 | TODO | timeline, entries, gallery, 7-step workflow, never auto-publish | src/features/chronicle |
| WEB-022 | Events | 012 | P1 | TODO | list, calendar, details, create, attendance | src/features/events |
| WEB-023 | Payments | 016 | P1 | TODO | yearly fee, history, treasurer overview, mock payment, outstanding | src/features/payments |
| WEB-024 | Documents | 016 | P2 | TODO | library, categories, details, upload simulation, access | src/features/documents |
| WEB-025 | Settings & administration | 016 | P1 | TODO | profile, association, theme, notifications, access, activity log | src/features/{settings,administration} |
| WEB-026 | Final Web MVP QA | 014–025 | P0 | TODO | responsive, a11y, design QA, e2e, builds | — |
| WEB-027 | Backend preparation | 026 | P1 | TODO | contracts, domain model, OpenAPI, backend backlog, exercises | docs/backend-learning |
