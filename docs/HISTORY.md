# BeeCircle — project history

A narrative log of how the project was built, written so it can be pasted into a new AI session (or read by a new teammate) as context. Newest entries at the bottom. Detailed per-task evidence lives in `docs/ai/WORKLOG.md`; decisions with IDs (D0xx) in `docs/ai/DECISIONS.md`; current state in `docs/ai/STATUS.md`.

**How to add an entry:** after each working session append a dated section: what was asked, what was built, decisions taken (with D-IDs), open questions, and the commit hash.

## Context in one paragraph
BeeCircle is a web-first MVP (React + TypeScript + Vite + Material UI) for beekeeping associations ("koła pszczelarzy"). One app serves many independent associations; **a user can belong to several associations and hold different roles in each**, and the selected association is the context for data, navigation and permissions. The frontend runs on a mock API (MSW) that mirrors proposed ASP.NET Core contracts; the owner (a frontend developer) is learning backend and will write the real API himself, guided by `docs/backend-learning/`. Design source: Figma file `Idr7ZNVvfadihMK3plcXk5`.

## 2026-12-07 — Foundation (commits caef2c5, 6e86e35)
- Web-first workflow set up (CLAUDE.md, agents, skills, AI docs); React Native deferred.
- Tooling: strict TS, MUI 9 + Emotion, ESLint/Prettier, Vitest + RTL, Playwright, Storybook 11 (CSF Next, a11y tests in Chromium).
- Design tokens (platform-independent) → MUI theme with light "Modern Honey" / dark "Forest Premium" schemes as CSS variables; Foundations, Branding (BeeMark, Logo, Honeycomb) and Atoms (UserAvatar, StatusChip, CountBadge; other MUI primitives styled via theme overrides).

## 2026-12-07 — Design system and English Storybook (commit 4ef29b8)
- Figma MCP connected; color/typography tokens reconciled with Figma page 02 (D016).
- WEB-007: 21 molecules (form fields, navigation item, member badges, filters, statistic/quick-action cards, empty/error states, confirm dialog, domain cards for events, messages, protocols, chronicle, documents, awards).
- WEB-008: shell organisms — AppHeader, Sidebar, NavigationRail, MobileWebNavigation, NotificationCenter, MembershipCard (D017: navigation is permission-agnostic, templates decide visibility).
- Owner asked for all repo docs in English and Storybook fully in English → own minimal i18n dictionary (no dependency); Storybook defaults to EN, app to PL (D018). Separate Storybook repo judged unnecessary (deploy from this repo instead).

## 2026-12-07 — Templates, mock API, demo auth, languages (this commit)
- WEB-009: six templates (Application, Authentication, List, Details, MasterDetail, Form). Breakpoint `md` lowered 900 → 768 so 834 px tablets get the navigation rail like in Figma (D020).
- WEB-011: typed `apiClient` with ProblemDetails errors, TanStack Query, MSW with latency/error simulation (D019).
- WEB-012: demo login, association selection and switching, `can(permission)` RBAC (union of roles in the selected association, default deny), guarded routes, permission-filtered navigation (D021). Role→permission map is a proposal awaiting owner approval.
- Owner feedback: header shows the current module icon instead of the bee mark.
- WEB-I18N-APP: 11 languages (pl, en, de, cs, sk, fr, es, it, el, uk, sv) with a language picker + flags in Settings and a flag badge on the avatar; choice persisted per user (D022). Translations are machine-quality, pending native review.
- WEB-013: backend learning docs in `docs/backend-learning/` (setup, domain model, API conventions and contracts, 10-milestone learning path with exercises but no solutions, glossary). Recommended stack: .NET 10 LTS, Minimal APIs, EF Core + PostgreSQL, cookie auth, per-association permission policies.
- Owner confirmed the core rule: one user, many associations, different roles per association (D023).

## Open questions (owner decisions pending)
- Approve the role→permission map; mobile bottom nav "More" item for >5 modules; audit committee access to fees.
- Backend: Vite `/api` dev proxy for cookie auth; `permissions[]` per association in the session (custom roles); Member as one person linked to many associations (recommended); protocol states approved vs locked; 400 vs 422 for validation; backend folder name (`BeeCircleAPI/` proposed).

## Next planned work
WEB-014 role-based dashboard, WEB-015 members, then messages/protocols/chronicle; WEB-010 formal design QA against Figma (dark variants not yet compared).
