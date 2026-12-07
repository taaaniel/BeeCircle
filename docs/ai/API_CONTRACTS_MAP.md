# Feature → proposed API map
All endpoints are PROPOSED (not confirmed backend). Mock = MSW handler status; Backend = ASP.NET Core status.

| Feature | Method | Endpoint | Permission | Mock | Backend |
|---|---|---|---|---|---|
| Health (smoke) | GET | `/api/health` → `{ status: "ok", timestamp: ISO }` | none | DONE (WEB-011) | TODO |
| Auth (demo) | GET | `/api/auth/demo-users` → `[{ id, name, description }]` | none (demo only) | DONE (WEB-012) | TODO |
| Auth (demo) | POST | `/api/auth/demo-login` `{ userId }` → session `{ user: { id, name }, associations: [{ id, name, roles: string[] }] }`; 400 (missing userId), 404 (unknown user) | none (demo only) | DONE (WEB-012) | TODO |
| Auth | GET | `/api/auth/session` → session (as above); 401 ProblemDetails when signed out | authenticated | DONE (WEB-012) | TODO |
| Auth | POST | `/api/auth/logout` → 204 | authenticated | DONE (WEB-012) | TODO |
| Members | GET/POST/PUT | `/api/associations/{aid}/members[/{id}]` (paged list `{ items, page, pageSize, totalCount }`), `POST .../{id}/archive` | `members.read` / `members.manage` | TODO | TODO |
| Roles | GET/POST/PUT | `/api/associations/{aid}/roles`, `PUT .../users/{userId}/roles` | `roles.manage` | TODO | TODO |
| Messages | GET/POST/PUT | `/api/associations/{aid}/messages` (inbox, outbox, drafts), `POST .../{id}/send`, `POST .../{id}/read` | `messages.read` / `messages.send` | TODO | TODO |
| Protocols | GET/POST/PUT | `/api/associations/{aid}/protocols[/{id}]`, `POST .../{id}/submit\|return\|approve\|lock` (409 on invalid state/version) | `protocols.read` / `.manage` / `.approve` | TODO | TODO |
| Chronicle | GET/POST/PUT | `/api/associations/{aid}/chronicle[/{id}]`, `POST .../from-protocol`, `POST .../{id}/publish` | `chronicle.read` / `chronicle.manage` | TODO | TODO |
| Events | GET/POST/PUT | `/api/associations/{aid}/events[/{id}]`, `PUT .../{id}/attendance/me` | `events.read` / `events.manage` | TODO | TODO |
| Payments | GET/POST/PUT | `/api/associations/{aid}/payments[/me]`, `.../fees/{year}` (money = integer grosz) | `payments.readOwn` / `payments.manage` | TODO | TODO |
| Documents | GET/POST/PUT | `/api/associations/{aid}/documents[/{id}[/file]]` (filtered by access level) | `documents.read` / `documents.manage` | TODO | TODO |
| Awards | GET/POST | `/api/associations/{aid}/award-types`, `.../members/{memberId}/awards` | `awards.read` / `awards.manage` | TODO | TODO |
