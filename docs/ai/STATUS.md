# Current state (resume checkpoint — read first)
Phase: 5 — Web MVP modules (Web First, D006)
Current task: — (next: WEB-016 Roles & permissions, then messages/protocols/chronicle)
Last completed: WEB-014 role-based dashboard, WEB-015 members (2026-12-08)
Next ready: WEB-016 (dep 015), WEB-022 (dep 012); WEB-010 design QA. Open: approve role→permission map and D024/D025; mobile bottom nav lacks 'Więcej' (>5 items); audit committee has no payments overview permission.
Blockers: none. Visual QA of members/dashboard vs Figma BLOCKED (not done yet, compared only to design/references).
App: BeeCircleWEB/. Key: src/features/{authentication,members,dashboard}, src/mocks/{fixtures,handlers,repositories}, src/app/routes/appRoutes.tsx.
Validation (2026-12-08, after WEB-014/015): typecheck, lint, format:check, test 352/352 (80 files), build, test:e2e 18/18.
Git: main → origin (55fe9f5 pushed); WEB-014/015 committed locally on 2026-12-08, push needs explicit user approval.
