# 03 – API contracts

Status legend:
- **IMPLEMENTED-IN-MOCK**: an MSW handler exists. Your API must match it exactly.
- **PROPOSED**: a design for you to implement. Changing it is allowed: update this file,
  `docs/ai/API_CONTRACTS_MAP.md`, the TS types and the MSW handler together.

`{aid}` = `associationId`. All errors are ProblemDetails (see `02-api-conventions.md`).
All association-scoped endpoints may also return 401 (signed out), 403 (missing permission)
and 404 (unknown or foreign association). These are not repeated below.

## Health and auth (IMPLEMENTED-IN-MOCK)

Sources: `BeeCircleWEB/src/mocks/handlers/health.ts`, `.../auth.ts`,
`BeeCircleWEB/src/features/authentication/api/dto.ts`.

### `GET /api/health`: anonymous
`200` → `{ "status": "ok", "timestamp": "2026-12-07T10:00:00.000Z" }`
(TS `HealthDto`; `status` is the literal `"ok"`.) This is a custom endpoint, not the built-in
health-check output (see M10).

### `GET /api/auth/demo-users`: anonymous, demo/Development only
`200` →
```json
[{ "id": "user-board", "name": "Jan Kowalski", "description": "Prezes i sekretarz w „Nektarze”, członek „Lipowego Miodu”" }]
```

### `POST /api/auth/demo-login`: anonymous, demo/Development only
Request `{ "userId": "user-board" }`. Signs the user in (sets the auth cookie).
- `200` → session (below)
- `400` → validation ProblemDetails, `errors: { "userId": ["The UserId field is required."] }`
- `404` → `detail: "Demo user 'x' was not found."`

### `GET /api/auth/session`: authenticated
`200` → session; `401` ProblemDetails when signed out (frontend maps 401 → `null`).
```json
{
  "user": { "id": "user-board", "name": "Jan Kowalski" },
  "associations": [
    { "id": "assoc-nektar", "name": "Koło Pszczelarzy „Nektar”", "roles": ["member", "president", "secretary"] },
    { "id": "assoc-lipowy", "name": "Koło Pszczelarzy „Lipowy Miód”", "roles": ["member"] }
  ]
}
```
`roles` = preset role keys from `ROLES` in `shared/permissions`. Unknown keys are ignored by the
frontend. (PROPOSED additive field `permissions: string[]` per association, see conventions.)

### `POST /api/auth/logout`: authenticated
`204`, clears the cookie. Calling it again while signed out: return `204` too (idempotent) or
`401`. **(decide)**, the mock always returns 204.

Demo endpoints must only be mapped when a demo flag is enabled in configuration (never in a
real production environment).

## Auth, future (PROPOSED)

| Method | Endpoint | Body → Response |
|---|---|---|
| POST | `/api/auth/login` | `{ email, password }` → session, 400/401 |
| POST | `/api/associations/{aid}/invitations` | `{ memberId, email }` → 201 (`members.manage`) |
| POST | `/api/auth/invitations/{token}/accept` | `{ password }` → session |
| POST | `/api/auth/password-reset` | `{ email }` → 202 (always, don't reveal accounts) |

## Members (PROPOSED)

| Method | Endpoint | Permission | Success |
|---|---|---|---|
| GET | `/api/associations/{aid}/members?search=&status=&page=&pageSize=&sort=` | `members.read` | 200 paged |
| GET | `/api/associations/{aid}/members/{id}` | `members.read` (or own record) | 200 |
| POST | `/api/associations/{aid}/members` | `members.manage` | 201 |
| PUT | `/api/associations/{aid}/members/{id}` | `members.manage` | 200 |
| POST | `/api/associations/{aid}/members/{id}/archive` | `members.manage` | 200 |
| GET | `/api/associations/{aid}/members/me` | authenticated member | 200 |

List item:
```json
{ "id": "m-1", "firstName": "Anna", "lastName": "Nowak", "membershipNumber": "N-014",
  "status": "active", "joinedOn": "2019-03-01", "isHonorary": false, "hasAccount": true }
```
Detail adds: `email`, `phone`, `address`, `beeColonyCount`, `notes`, `version`.
Create/update body: `firstName`*, `lastName`*, `membershipNumber`*, `joinedOn`*, `email`,
`phone`, `address`, `beeColonyCount` (≥ 0), (`version` on PUT).
Statuses: `active`, `pending`, `suspended`, `archived` (same union as the frontend badge).
Archive body: `{ "version": 3 }`.
Errors: `400` validation, `409` duplicate `membershipNumber` (add `errors.membershipNumber` so the
form can mark the field) or version mismatch / archived member (no `errors`).
No DELETE (no hard delete). Archive sets `status: "archived"` and `leftOn`.

## Dashboard (PROPOSED)

| Method | Endpoint | Permission | Success |
|---|---|---|---|
| GET | `/api/associations/{aid}/dashboard` | authenticated member of `{aid}` | 200 |

One summary for the start page. The server builds each section only when the session has its
permissions **in `{aid}`** and returns `null` otherwise (never trust the client to hide data):

| Section | Present when | Content |
|---|---|---|
| `personal` | always | `membership` (own register entry or `null`), `ownFee` (`payments.readOwn`), `upcomingEvents` (`events.read`, max 3), `latestMessages` (`messages.read`, max 3) |
| `board` | `members.manage` or `protocols.approve` or `messages.send` | `activeMembers`, `pendingMembers` (`null` without `members.read`), `protocolsAwaitingApproval` (`null` without `protocols.approve`) |
| `treasurer` | `payments.manage` | `year`, `paidCount`, `unpaidCount`, `amountDueGrosz`, `unpaidMembers` (max 5) |
| `admin` | `admin.access` or `roles.manage` | `usersCount`, `associationsCount` |

```json
{
  "personal": {
    "membership": { "membershipNumber": "N-001", "status": "active", "validUntil": "2026-12-31" },
    "ownFee": { "year": 2026, "amountGrosz": 15000, "paid": false, "dueOn": "2026-03-31" },
    "upcomingEvents": [{ "id": "e-1", "title": "Zebranie zarządu", "startsAt": "2026-12-13T17:00:00Z", "location": "Świetlica" }],
    "latestMessages": [{ "id": "msg-1", "sender": "Zarząd koła", "subject": "Plan zebrania", "preview": "…", "sentAt": "2026-12-08T08:00:00Z", "unread": true }]
  },
  "board": null,
  "treasurer": { "year": 2026, "paidCount": 14, "unpaidCount": 4, "amountDueGrosz": 60000,
    "unpaidMembers": [{ "memberId": "m-1", "name": "Anna Nowak", "membershipNumber": "N-001", "amountDueGrosz": 15000 }] },
  "admin": null
}
```
Money is integer grosz (the client formats PLN per locale). Member counts must come from the same
register as `/members` (active / pending statuses). Errors: `401` no session, `404` user not in
`{aid}` (no `403`: a member always gets at least `personal`).

## Roles (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/roles` → `[{ id, key, name, isPreset, permissions: string[] }]` | `roles.manage` |
| POST | `/api/associations/{aid}/roles` `{ name, permissions }` → 201 | `roles.manage` |
| PUT | `/api/associations/{aid}/roles/{id}` → 200; preset → 409 | `roles.manage` |
| GET | `/api/associations/{aid}/role-assignments` → `[{ userId, userName, roles: string[] }]` | `roles.manage` |
| PUT | `/api/associations/{aid}/users/{userId}/roles` `{ roleIds: [] }` → 200 | `roles.manage` |
| GET | `/api/permissions` → list of all permission keys | authenticated |

Unknown permission key → `400`. Removing the last `roles.manage` holder → `409`.

## Messages (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/messages/inbox?unreadOnly=&page=` | `messages.read` |
| GET | `/api/associations/{aid}/messages/{id}` (recipient or sender) | `messages.read` |
| POST | `/api/associations/{aid}/messages/{id}/read` → 204 (idempotent) | `messages.read` |
| GET | `/api/associations/{aid}/messages/outbox` (incl. drafts) | `messages.send` |
| POST | `/api/associations/{aid}/messages` (create draft) → 201 | `messages.send` |
| PUT | `/api/associations/{aid}/messages/{id}` (draft only, else 409) | `messages.send` |
| POST | `/api/associations/{aid}/messages/{id}/send` → 200 | `messages.send` |

Draft body:
```json
{ "subject": "Zebranie wiosenne", "body": "…",
  "audience": { "type": "roles", "roles": ["member"], "memberIds": [] },
  "channels": ["inApp", "push"], "scheduledAt": null }
```
`audience.type`: `all` | `roles` | `selected`. Inbox item: `{ id, subject, senderName,
sentAt, readAt }`. Send response adds `recipientCount` and a simulated `deliveryLog`. Consider an
`Idempotency-Key` header on `send`.

## Protocols (PROPOSED)

| Method | Endpoint | Permission | Allowed from |
|---|---|---|---|
| GET | `/api/associations/{aid}/protocols?status=&year=&page=` | `protocols.read` | – |
| GET | `/api/associations/{aid}/protocols/{id}` | `protocols.read` | – |
| POST | `/api/associations/{aid}/protocols` → 201 (`draft`) | `protocols.manage` | – |
| PUT | `/api/associations/{aid}/protocols/{id}` | `protocols.manage` | `draft` |
| POST | `.../protocols/{id}/submit` `{ version }` | `protocols.manage` | `draft` |
| POST | `.../protocols/{id}/return` `{ version, reason }` | `protocols.approve` | `submitted` |
| POST | `.../protocols/{id}/approve` `{ version }` | `protocols.approve` | `submitted` |
| POST | `.../protocols/{id}/lock` `{ version }` | `protocols.approve` | `approved` |
| GET | `.../protocols/{id}/revisions` | `protocols.read` | – |

Detail:
```json
{
  "id": "p-7", "title": "Walne zebranie 2026", "status": "draft", "version": 3,
  "meetingDate": "2026-03-14", "place": "Świetlica wiejska",
  "chairMemberId": "m-2", "minuteTakerMemberId": "m-5",
  "agenda": ["Otwarcie", "Sprawozdanie skarbnika"], "notes": "…",
  "attendance": [{ "memberId": "m-1", "present": true }],
  "resolutions": [{ "number": "1/2026", "text": "…", "votesFor": 18, "votesAgainst": 1, "votesAbstain": 2, "adopted": true }],
  "tasks": [{ "text": "…", "assigneeMemberId": "m-3", "dueOn": "2026-04-30" }],
  "attachments": [], "submittedAt": null, "approvedAt": null
}
```
Wrong state → `409` (`detail: "Protocol is approved and cannot be edited."`).
Stale `version` → `409`. Submit without required fields → `400` with `errors`.

## Chronicle (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/chronicle?year=&page=` (members see `published` only) | `chronicle.read` |
| GET | `/api/associations/{aid}/chronicle/{id}` | `chronicle.read` |
| POST | `/api/associations/{aid}/chronicle` (manual draft) → 201 | `chronicle.manage` |
| POST | `/api/associations/{aid}/chronicle/from-protocol` `{ protocolId, include: { summary, resolutions, photoIds } }` → 201 draft | `chronicle.manage` |
| PUT | `/api/associations/{aid}/chronicle/{id}` | `chronicle.manage` |
| POST | `.../chronicle/{id}/submit-review`, `.../publish` | `chronicle.manage` |

`from-protocol` requires the protocol to be `approved` or `locked` (else `409`). It stores
`sourceProtocolId` + `sourceProtocolVersion` and never publishes.

## Events (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/events?from=&to=` | `events.read` |
| GET | `/api/associations/{aid}/events/{id}` (with `attendance` summary + my response) | `events.read` |
| POST / PUT | `/api/associations/{aid}/events[/{id}]` | `events.manage` |
| PUT | `/api/associations/{aid}/events/{id}/attendance/me` `{ response: "yes" }` → 200 (upsert) | `events.read` |

Event: `{ id, title, description, startsAt, endsAt, location, myResponse, counts: { yes, maybe, no } }`.

## Payments (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/fees` / PUT `/fees/{year}` `{ amountGrosz, dueDate }` | `payments.manage` |
| GET | `/api/associations/{aid}/payments/me` → own history + outstanding | `payments.readOwn` |
| GET | `/api/associations/{aid}/payments?memberId=&year=&page=` | `payments.manage` |
| GET | `/api/associations/{aid}/payments/outstanding?year=` | `payments.manage` |
| POST | `/api/associations/{aid}/payments` → 201 | `payments.manage` |

```json
{ "memberId": "m-1", "feeYear": 2026, "amountGrosz": 15000, "paidOn": "2026-02-10", "method": "cash", "note": null }
```
`amountGrosz` must be a positive integer (`400` otherwise).

## Documents (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/documents?category=` (filtered by access level) | `documents.read` |
| GET | `/api/associations/{aid}/documents/{id}` | `documents.read` (+ access level) |
| POST | `/api/associations/{aid}/documents` (multipart: metadata + file) → 201 | `documents.manage` |
| PUT | `/api/associations/{aid}/documents/{id}` (metadata) | `documents.manage` |
| GET | `/api/associations/{aid}/documents/{id}/file` → file stream | as GET |

Item: `{ id, title, category, accessLevel, fileName, contentType, sizeBytes, uploadedAt }`.
A document above the user's access level → `404`.

## Awards (PROPOSED)

| Method | Endpoint | Permission |
|---|---|---|
| GET | `/api/associations/{aid}/award-types` | `awards.read` |
| POST | `/api/associations/{aid}/award-types` (custom) → 201 | `awards.manage` |
| GET | `/api/associations/{aid}/members/{memberId}/awards` | `awards.read` |
| POST | `/api/associations/{aid}/members/{memberId}/awards` `{ awardTypeId, awardedOn, issuer, note }` → 201 | `awards.manage` |
