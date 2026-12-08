# BeeCircle — project history

A narrative log of how the project was built, written so it can be pasted into a new AI session (or read by a new teammate) as context. Newest entries at the bottom. Detailed per-task evidence lives in `docs/ai/WORKLOG.md`; decisions with IDs (D0xx) in `docs/ai/DECISIONS.md`; current state in `docs/ai/STATUS.md`.

**How to add an entry:** after each working session append a dated section: what was asked, what was built, decisions taken (with D-IDs), open questions, and the commit hash.

## Context in one paragraph
BeeCircle is a web-first MVP (React + TypeScript + Vite + Material UI) for beekeeping associations ("koła pszczelarzy"). One app serves many independent associations; **a user can belong to several associations and hold different roles in each**, and the selected association is the context for data, navigation and permissions. The frontend runs on a mock API (MSW) that mirrors proposed ASP.NET Core contracts; the owner (a frontend developer) is learning backend and will write the real API himself, guided by `docs/backend-learning/`. Design source: Figma file `Idr7ZNVvfadihMK3plcXk5`.

## 2026-12-07 — Foundation (commits 46554c7, 80258f0)
- Web-first workflow set up (CLAUDE.md, agents, skills, AI docs); React Native deferred.
- Tooling: strict TS, MUI 9 + Emotion, ESLint/Prettier, Vitest + RTL, Playwright, Storybook 11 (CSF Next, a11y tests in Chromium).
- Design tokens (platform-independent) → MUI theme with light "Modern Honey" / dark "Forest Premium" schemes as CSS variables; Foundations, Branding (BeeMark, Logo, Honeycomb) and Atoms (UserAvatar, StatusChip, CountBadge; other MUI primitives styled via theme overrides).

## 2026-12-07 — Design system and English Storybook (commit 6f765c9)
- Figma MCP connected; color/typography tokens reconciled with Figma page 02 (D016).
- WEB-007: 21 molecules (form fields, navigation item, member badges, filters, statistic/quick-action cards, empty/error states, confirm dialog, domain cards for events, messages, protocols, chronicle, documents, awards).
- WEB-008: shell organisms — AppHeader, Sidebar, NavigationRail, MobileWebNavigation, NotificationCenter, MembershipCard (D017: navigation is permission-agnostic, templates decide visibility).
- Owner asked for all repo docs in English and Storybook fully in English → own minimal i18n dictionary (no dependency); Storybook defaults to EN, app to PL (D018). Separate Storybook repo judged unnecessary (deploy from this repo instead).

## 2026-12-07 — Templates, mock API, demo auth, languages (commit 55fe9f5)
- WEB-009: six templates (Application, Authentication, List, Details, MasterDetail, Form). Breakpoint `md` lowered 900 → 768 so 834 px tablets get the navigation rail like in Figma (D020).
- WEB-011: typed `apiClient` with ProblemDetails errors, TanStack Query, MSW with latency/error simulation (D019).
- WEB-012: demo login, association selection and switching, `can(permission)` RBAC (union of roles in the selected association, default deny), guarded routes, permission-filtered navigation (D021). Role→permission map is a proposal awaiting owner approval.
- Owner feedback: header shows the current module icon instead of the bee mark.
- WEB-I18N-APP: 11 languages (pl, en, de, cs, sk, fr, es, it, el, uk, sv) with a language picker + flags in Settings and a flag badge on the avatar; choice persisted per user (D022). Translations are machine-quality, pending native review.
- WEB-013: backend learning docs in `docs/backend-learning/` (setup, domain model, API conventions and contracts, 10-milestone learning path with exercises but no solutions, glossary). Recommended stack: .NET 10 LTS, Minimal APIs, EF Core + PostgreSQL, cookie auth, per-association permission policies.
- Owner confirmed the core rule: one user, many associations, different roles per association (D023).

## 2026-12-07 — Repository housekeeping
- Owner did not want Claude listed as a GitHub contributor: commit history was rewritten without `Co-Authored-By` trailers and force-pushed (new hashes 46554c7, 80258f0, 6f765c9, 55fe9f5). Rule recorded in CLAUDE.md: never add AI attribution lines.
- README rewritten in English with "getting started on any computer"; fresh-clone check passed (npm ci, typecheck, build, tests).

## 2026-12-08 — Members and role-based dashboard (WEB-015, WEB-014)
- WEB-015 Members: register per association with search, status filter and pagination (state in the URL), details, create/edit form (React Hook Form + Zod, server errors mapped to fields), archive with confirmation (archived = read-only), members without an app account. Mock API `/api/associations/{aid}/members` with an in-memory repository scoped by association, 401/403/404/409 like the proposed backend, optimistic concurrency via `version` (D024).
- WEB-014 Dashboard: one page with sections combined by permissions, not role names — personal (membership card, events, messages, own fees), board (member and protocol stats, quick actions), treasurer (fees paid/unpaid, amounts in PLN from grosz), admin (users, associations, system status). Mock `GET /api/associations/{aid}/dashboard` returns only sections permitted in that association (D025).
- Demo data: Maria Wiśniewska is treasurer in "Nektar" and secretary in "Lipowy Miód", which shows the multi-association rule in practice.
- Work was done by two implementation agents, then verified in the main session: typecheck, lint, format, 352 unit tests, build, 18 e2e tests. Visual QA against Figma still pending.
- Commit f62f210.
- Owner rule: URL paths in English only (`/members`, `/settings`, `/login`…), UI text stays translated (D026).
- README got English screenshots of the app (`npm run screenshots` regenerates them); prompt files RESUME_PROMPT.md and START_PROMPT.md removed — the repo keeps only what the project needs.
- Owner renamed the GitHub repository to `BeeCircleApp`; origin URL and README clone instructions updated (commit 3bec168).

## Open questions (owner decisions pending)
- Approve the role→permission map, member statuses/archive rules (D024) and dashboard sections (D025); mobile bottom nav "More" item for >5 modules; audit committee access to fees.
- Backend: Vite `/api` dev proxy for cookie auth; `permissions[]` per association in the session (custom roles); Member as one person linked to many associations (recommended); protocol states approved vs locked; 400 vs 422 for validation; backend folder name (`BeeCircleAPI/` proposed).

## Next planned work
WEB-016 roles & permissions management, then messages/protocols/chronicle; WEB-010 formal design QA against Figma (dark variants not yet compared).
