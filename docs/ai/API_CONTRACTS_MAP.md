# Feature → proposed API map
All endpoints are PROPOSED (not confirmed backend). Mock = MSW handler status; Backend = ASP.NET Core status.

| Feature | Method | Endpoint | Permission | Mock | Backend |
|---|---|---|---|---|---|
| Health (smoke) | GET | `/api/health` → `{ status: "ok", timestamp: ISO }` | none | DONE (WEB-011) | TODO |
| Auth (demo) | GET | `/api/auth/demo-users` → `[{ id, name, description }]` | none (demo only) | DONE (WEB-012) | TODO |
| Auth (demo) | POST | `/api/auth/demo-login` `{ userId }` → session `{ user: { id, name }, associations: [{ id, name, roles: string[] }] }`; 400 (missing userId), 404 (unknown user) | none (demo only) | DONE (WEB-012) | TODO |
| Auth | GET | `/api/auth/session` → session (as above); 401 ProblemDetails when signed out | authenticated | DONE (WEB-012) | TODO |
| Auth | POST | `/api/auth/logout` → 204 | authenticated | DONE (WEB-012) | TODO |
| Members | GET | `/api/associations/{aid}/members?search=&status=&page=&pageSize=&sort=` → `{ items: MemberListItem[], page, pageSize, totalCount }` (`status` repeatable; `sort` ∈ `lastName`/`joinedOn`/`membershipNumber`, `-` = desc, default `lastName`; pageSize default 20, max 100) | `members.read` | DONE (WEB-015) | TODO |
| Members | GET | `/api/associations/{aid}/members/{id}` → Member (list item + `email, phone, address, beeColonyCount, notes, leftOn, version`; `null` = no value) | `members.read` | DONE (WEB-015) | TODO |
| Members | POST | `/api/associations/{aid}/members` `{ firstName*, lastName*, membershipNumber*, joinedOn*, email, phone, address, beeColonyCount, notes }` → 201 + `Location` + Member (status `active`, `hasAccount: false`) | `members.manage` | DONE (WEB-015) | TODO |
| Members | PUT | `/api/associations/{aid}/members/{id}` (create body + `version`) → 200 Member (`version` + 1) | `members.manage` | DONE (WEB-015) | TODO |
| Members | POST | `/api/associations/{aid}/members/{id}/archive` `{ version }` → 200 Member (`status: "archived"`, `leftOn` = today) | `members.manage` | DONE (WEB-015) | TODO |
| Members (errors) | — | 400 ProblemDetails `errors` (camelCase keys); 401 no session; 404 unknown member, member of another association or user not in `{aid}`; 403 missing permission in `{aid}`; 409 duplicate `membershipNumber` (per association, case-insensitive) **with** `errors.membershipNumber`; 409 version mismatch or archived member (no `errors`) | — | DONE (WEB-015) | TODO |
| Dashboard | GET | `/api/associations/{aid}/dashboard` → `{ personal, board, treasurer, admin }`; sections filtered server-side by permissions in `{aid}` (`null` when absent: board = `members.manage`/`protocols.approve`/`messages.send`, treasurer = `payments.manage`, admin = `admin.access`/`roles.manage`); money in grosz; 401 / 404 like Members | authenticated member of `{aid}` | DONE (WEB-014) | TODO |
| Roles | GET/POST/PUT | `/api/associations/{aid}/roles`, `PUT .../users/{userId}/roles` | `roles.manage` | TODO | TODO |
| Messages | GET/POST/PUT | `/api/associations/{aid}/messages` (inbox, outbox, drafts), `POST .../{id}/send`, `POST .../{id}/read` | `messages.read` / `messages.send` | TODO | TODO |
| Protocols | GET/POST/PUT | `/api/associations/{aid}/protocols[/{id}]`, `POST .../{id}/submit\|return\|approve\|lock` (409 on invalid state/version) | `protocols.read` / `.manage` / `.approve` | TODO | TODO |
| Chronicle | GET/POST/PUT | `/api/associations/{aid}/chronicle[/{id}]`, `POST .../from-protocol`, `POST .../{id}/publish` | `chronicle.read` / `chronicle.manage` | TODO | TODO |
| Events | GET/POST/PUT | `/api/associations/{aid}/events[/{id}]`, `PUT .../{id}/attendance/me` | `events.read` / `events.manage` | TODO | TODO |
| Payments | GET/POST/PUT | `/api/associations/{aid}/payments[/me]`, `.../fees/{year}` (money = integer grosz) | `payments.readOwn` / `payments.manage` | TODO | TODO |
| Documents | GET/POST/PUT | `/api/associations/{aid}/documents[/{id}[/file]]` (filtered by access level) | `documents.read` / `documents.manage` | TODO | TODO |
| Awards | GET/POST | `/api/associations/{aid}/award-types`, `.../members/{memberId}/awards` | `awards.read` / `awards.manage` | TODO | TODO |
