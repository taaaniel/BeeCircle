# 01 – Domain model

This is the model to implement. It comes from `docs/PRODUCT.md` and the frontend
contracts. Names are English (code), Polish terms are in `05-glossary.md`.
Anything marked **(decide)** is an open question for you.

TS analogy: entities are like your DTO interfaces, but they live in the database and have
**invariants**, rules that must always hold no matter which endpoint changes the data.

## Bounded areas

| Area | Entities | Notes |
|---|---|---|
| Tenancy | Association | Every other area belongs to exactly one association |
| Identity & access | UserAccount, RoleAssignment, Role, RolePermission | Who can sign in, what they may do |
| Register | Member, Membership, MemberAward, AwardType | People in the register, with or without an account |
| Communication | Message, MessageRecipient | In-app only, delivery is simulated |
| Governance | Protocol, ProtocolAttendance, Resolution, ProtocolRevision | Meeting minutes and their lifecycle |
| History | ChronicleEntry | Curated, never auto-published |
| Events | Event, EventAttendance | Calendar + RSVP |
| Finance | Fee, Payment | Records only, no online payments |
| Documents | Document | Metadata + file reference, access levels |

## Key concepts

### Association context: one user, many associations, different roles
A single `UserAccount` can belong to **many** associations and hold **different roles in each**.
Example: Anna is *treasurer* in "Koło A" and a plain *member* in "Koło B"; Jan is *president
and secretary* in "Koło A". Consequences you must design for:
- Roles are never stored on the user. They live on `RoleAssignment (UserAccountId, AssociationId, RoleId)`.
- Every request runs **in the context of one selected association**. Effective permissions =
  union of the user's roles **in that association only**. Being a treasurer in A gives nothing in B.
- The session returns the list of the user's associations with roles per association; the client
  picks one, and every association-owned endpoint carries it (`/api/associations/{aid}/...`).
- Authorization check = "does this user have permission P **in association {aid}**?" — never
  "is this user a treasurer?".
- A user who is not assigned to `{aid}` gets 404 (do not reveal that the association's data exists).
- Personal settings (language, theme) belong to the user, not to an association.

### Association (multi-tenancy)
One deployment serves many independent associations (koła). **Every** association-owned row
has an `AssociationId`, and **every query filters by it**. This is the most important rule in
the backend. A missing filter is a data leak, not a bug you can fix later.

### UserAccount vs Member
- **UserAccount** = someone who can sign in (email, password hash later, display name).
- **Member** = a person in the register. Many members (often older) have **no account** and
  no phone. They still have a membership number, fees and awards.
- Link: `Member.UserAccountId` is nullable. One account maps to at most one member record.
- The session's `user` (`{ id, name }`) is the **account**, not the member.

### Membership
Connects a Member to an Association: `MembershipNumber`, `Status` (`active`, `pending`, `suspended`,
`archived`), `JoinedOn`, `LeftOn`, `IsHonorary`. Honorary status is **not** a permission.

**(decide)** Recommended: Member is a person record and can have memberships in several
associations (fixture user "Jan Kowalski" belongs to two). The simpler alternative is one member
record per association, which duplicates the person's data. Both are OK. Pick one before M2 and write
down why.

### Role, Permission, RoleAssignment
- **Permission** = a string key. Use exactly these keys, which the frontend uses too
  (`BeeCircleWEB/src/shared/permissions/permissions.ts`):

  `members.read`, `members.manage`, `messages.read`, `messages.send`, `protocols.read`,
  `protocols.manage`, `protocols.approve`, `chronicle.read`, `chronicle.manage`, `events.read`,
  `events.manage`, `payments.readOwn`, `payments.manage`, `documents.read`, `documents.manage`,
  `awards.read`, `awards.manage`, `roles.manage`, `settings.association`, `admin.access`

- **Role** = a named set of permissions. Preset roles (global, `AssociationId = null`, read-only)
  use the frontend keys: `president`, `vicePresident`, `treasurer`, `deputyTreasurer`,
  `secretary`, `minuteTaker`, `chronicler`, `communicationsCoordinator`, `eventsCoordinator`,
  `auditCommittee`, `member`, `technicalAdmin`. Their permissions must match `ROLE_PERMISSIONS`
  in the frontend file. Custom roles belong to one association and list explicit permission keys.
- **RoleAssignment** = (UserAccount, Association, Role). A user can hold several roles per
  association and different roles in different associations.
- **Effective permissions** = union of permissions of the user's roles **in the selected
  association**. No roles → no permissions (default deny).
- The president is **not** automatically `technicalAdmin`.
- A super admin (platform level, sets up associations) is a flag on UserAccount, not a role in
  an association. Keep it out of MVP endpoints unless you need it.

### Message
Belongs to an association, written by a user with `messages.send`. Has `Subject`, `Body`,
`Status` (`draft`, `scheduled`, `sent`), `ScheduledAt`, `SentAt`, `Channels` (labels such as
`inApp`, `push`, simulated only) and an `Audience` description (all members / roles / selected
people). On send, the audience is **resolved into MessageRecipient rows** (a snapshot), each
with its own `ReadAt`. Later role changes don't change who received an old message.

### Protocol (meeting minutes)
Fields: `Title`, `MeetingDate`, `Place`, `ChairMemberId`, `MinuteTakerMemberId`, `Agenda`,
`Notes`, attendance, resolutions (with vote results), tasks, attachment references.

Lifecycle (state machine):

```
draft --submit--> submitted --approve--> approved --lock--> locked
  ^                   |
  +-----return--------+
```

| Transition | Who (permission) | Rule |
|---|---|---|
| create / edit | `protocols.manage` | only in `draft` |
| submit | `protocols.manage` | needs date, place, chair, minute-taker |
| return to draft | `protocols.approve` | only from `submitted`, with a reason |
| approve | `protocols.approve` | only from `submitted`; stores an immutable `ProtocolRevision` |
| lock | `protocols.approve` | only from `approved`; after this nothing changes, not even attachments |

**(decide)** `approved` vs `locked`: the proposal is that `approved` freezes the content but still
allows adding a signed scan, and `locked` freezes everything (archive). If you don't need that
distinction, lock on approval and drop one state.

Every change bumps a concurrency token (`Version`), see M7.

### ChronicleEntry
`Title`, `Body`, `EventDate`, `Status` (`draft`, `inReview`, `published`), `Visibility`
(`internal`, `public`, metadata only for now), photos. Can be created manually or **from an
approved protocol**: the user picks what to copy, which creates an editable draft that keeps
`SourceProtocolId` + `SourceProtocolVersion`. It is **never auto-published**, and private
content (attendance, votes) is not copied by default.

### Event and EventAttendance
`Title`, `Description`, `StartsAt`, `EndsAt`, `Location`. Attendance: one row per
(event, user) with `Response` (`yes`, `maybe`, `no`) and `RespondedAt`. Reminders are simulated.

### Fee and Payment
- **Fee** = yearly fee definition: `Year`, `AmountGrosz`, `DueDate`. One per (association, year).
- **Payment** = a recorded payment: `MemberId`, `FeeId` (optional), `AmountGrosz`, `PaidOn`,
  `Method` (`cash`, `transfer`), `RecordedByUserId`, `Note`.
- **Money is an integer number of grosz** (`15000` = 150,00 zł). Never `float`/`double`.
  In C# use `long` (or `int`). In the DB use `bigint`/`integer`. Outstanding balance is computed,
  not stored.

### Document
`Title`, `Category` (e.g. `statute`, `resolution`, `report`, `other`), `AccessLevel`
(`members` = needs `documents.read`; `board` = needs `documents.manage`), file metadata
(`FileName`, `ContentType`, `SizeBytes`, `StorageKey`). No real cloud storage in MVP.

### AwardType and MemberAward
AwardType = catalogue item (global preset or custom per association). MemberAward =
(Member, AwardType, `AwardedOn`, `Issuer`, `Note`) and shows in the member's profile history.

### Action history (audit)
Recommended from the start: an `AuditLog` row (who, when, association, action, entity id) for
sensitive changes (roles, protocol transitions, payments, member archive).

## ER diagram

```mermaid
erDiagram
    ASSOCIATION ||--o{ MEMBERSHIP : has
    MEMBER ||--o{ MEMBERSHIP : "belongs via"
    USER_ACCOUNT |o--o| MEMBER : "may be linked to"
    USER_ACCOUNT ||--o{ ROLE_ASSIGNMENT : holds
    ASSOCIATION ||--o{ ROLE_ASSIGNMENT : scopes
    ROLE ||--o{ ROLE_ASSIGNMENT : "assigned as"
    ROLE ||--o{ ROLE_PERMISSION : grants
    ASSOCIATION |o--o{ ROLE : "custom roles"
    ASSOCIATION ||--o{ MESSAGE : owns
    MESSAGE ||--o{ MESSAGE_RECIPIENT : "sent to"
    USER_ACCOUNT ||--o{ MESSAGE_RECIPIENT : receives
    ASSOCIATION ||--o{ PROTOCOL : owns
    PROTOCOL ||--o{ PROTOCOL_ATTENDANCE : records
    MEMBER ||--o{ PROTOCOL_ATTENDANCE : attends
    PROTOCOL ||--o{ RESOLUTION : contains
    PROTOCOL ||--o{ PROTOCOL_REVISION : "history of"
    ASSOCIATION ||--o{ CHRONICLE_ENTRY : owns
    PROTOCOL |o--o{ CHRONICLE_ENTRY : "source of"
    ASSOCIATION ||--o{ EVENT : owns
    EVENT ||--o{ EVENT_ATTENDANCE : has
    USER_ACCOUNT ||--o{ EVENT_ATTENDANCE : responds
    ASSOCIATION ||--o{ FEE : defines
    MEMBER ||--o{ PAYMENT : pays
    FEE |o--o{ PAYMENT : settles
    ASSOCIATION ||--o{ DOCUMENT : stores
    MEMBER ||--o{ MEMBER_AWARD : receives
    AWARD_TYPE ||--o{ MEMBER_AWARD : "instance of"
```

`PAYMENT`, `MEMBER_AWARD`, `MESSAGE_RECIPIENT` etc. also carry `AssociationId` directly. This
makes filtering trivial and avoids joins just to check tenancy.

## Value objects and types

| Concept | C# type (suggestion) | JSON |
|---|---|---|
| Ids | `Guid` (e.g. `Guid.CreateVersion7()` for sortable ids) | string |
| Money | `long AmountGrosz` | number (integer) |
| Dates with time | `DateTimeOffset`, stored as UTC (`timestamptz`) | ISO 8601 `2026-05-12T16:00:00Z` |
| Calendar dates | `DateOnly` (`date`) | `2026-05-12` |
| Status fields | C# `enum` | camelCase string (`"draft"`) |
| Permission key | `string` validated against a known list | string |

## Invariants

| # | Invariant | Enforced by |
|---|---|---|
| I1 | Every association-owned row has a non-null `AssociationId` and is only read/written within that association | DB `NOT NULL` + query filter + authorization |
| I2 | `MembershipNumber` is unique within an association | unique index (AssociationId, MembershipNumber) |
| I3 | A member is never hard-deleted. Archiving sets status `archived` | no DELETE endpoint |
| I4 | One UserAccount links to at most one Member | unique index on `Member.UserAccountId` (nullable) |
| I5 | No roles in an association → no permissions there | effective permission calculation |
| I6 | Preset roles cannot be edited or deleted; custom roles only use known permission keys | validation |
| I7 | An association keeps at least one user with `roles.manage` | check before removing a role assignment |
| I8 | Protocol transitions follow the state machine. Content only changes in `draft` | domain method + 409 |
| I9 | An approved protocol revision is immutable | separate `ProtocolRevision` row, no update path |
| I10 | Chronicle entries are never published automatically, and source protocol id + version are kept | explicit publish endpoint |
| I11 | Money is an integer number of grosz and `AmountGrosz > 0` for payments | type + validation |
| I12 | One Fee per (association, year) | unique index |
| I13 | One attendance response per (event, user) | unique index, upsert |
| I14 | Message recipients are a snapshot taken at send time. A sent message is not editable | status check |
| I15 | Members see their own payments (`payments.readOwn`). Others' payments need `payments.manage` | authorization |
| I16 | Honorary status never grants permissions | separate fields |

## Authorization rules (summary)

- **Default deny.** Every endpoint either requires a named permission or is explicitly marked
  anonymous (`/api/health`, demo login).
- Permissions are evaluated **for the association in the request** (route `associationId`),
  never "any association the user belongs to".
- If a user asks for a resource of an association they don't belong to, answer `404`, not `403`.
  Don't reveal that it exists. Inside their association, missing permission → `403`.
- Frontend `can()` only hides buttons. The backend must check every request.
