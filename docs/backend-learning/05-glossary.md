# 05 – Glossary

## Domain: Polish ↔ English code names

| Polish (UI) | English (code) | Notes |
|---|---|---|
| koło pszczelarzy | `Association` | Tenant. Every query is scoped by `associationId` |
| członek / członkini | `Member` | Register record. May have no account |
| konto użytkownika | `UserAccount` | Can sign in. Session `user` |
| członkostwo | `Membership` | Member ↔ association: number, status, joined |
| numer członkowski | `membershipNumber` | Unique within an association |
| data przystąpienia | `joinedOn` | `DateOnly` |
| status członkowski (aktywny, oczekujący, zawieszony, zarchiwizowany) | `status`: `active`, `pending`, `suspended`, `archived` | Archive = `archived`, never delete |
| członek honorowy | `isHonorary` | Not a permission |
| liczba rodzin pszczelich | `beeColonyCount` | |
| zarząd | board | Informal group of roles, not an entity |
| prezes | `president` | Not automatically technical admin |
| wiceprezes | `vicePresident` | |
| skarbnik / zastępca skarbnika | `treasurer` / `deputyTreasurer` | `payments.manage` |
| sekretarz | `secretary` | |
| protokolant | `minuteTaker` | `protocols.manage` |
| kronikarz | `chronicler` | `chronicle.manage` |
| koordynator komunikacji | `communicationsCoordinator` | `messages.send` |
| koordynator wydarzeń | `eventsCoordinator` | `events.manage` |
| komisja rewizyjna | `auditCommittee` | Read access for audits |
| administrator techniczny | `technicalAdmin` | `admin.access`, `roles.manage` |
| superadministrator | super admin | Platform level, sets up associations |
| rola / uprawnienie | `Role` / permission key | e.g. `members.manage` |
| wiadomość / odbiorca | `Message` / `MessageRecipient` | Delivery simulated |
| przeczytana | `readAt` | null = unread |
| protokół (z zebrania) | `Protocol` | Meeting minutes |
| zebranie / walne zebranie | meeting / general meeting | |
| porządek obrad | `agenda` | |
| przewodniczący zebrania | `chairMemberId` | |
| lista obecności | `attendance` | |
| uchwała | `Resolution` | With vote results |
| głosy za / przeciw / wstrzymujące się | `votesFor` / `votesAgainst` / `votesAbstain` | |
| wersja robocza / złożony / zatwierdzony / zablokowany | `draft` / `submitted` / `approved` / `locked` | Protocol states |
| kronika / wpis do kroniki | `ChronicleEntry` | Never auto-published |
| wydarzenie | `Event` | |
| udział (tak / może / nie) | `EventAttendance.response`: `yes` / `maybe` / `no` | |
| składka (roczna) | `Fee` | One per association and year |
| wpłata | `Payment` | `amountGrosz` |
| zaległość | outstanding | Computed, not stored |
| grosz | grosz | 1 zł = 100 groszy. Money is an integer |
| dokument / kategoria / poziom dostępu | `Document` / `category` / `accessLevel` | |
| statut | `statute` | Document category |
| odznaczenie / wyróżnienie | `AwardType` / `MemberAward` | |
| legitymacja członkowska | membership card | QR = opaque demo reference |
| historia działań | `AuditLog` | |

## Backend terms for a frontend developer

| Term | Meaning | Frontend analogy |
|---|---|---|
| **DI (dependency injection)** | Framework creates objects and passes their dependencies via constructor or handler parameters | React Context providers + `useX()` hooks, but typed and resolved automatically |
| **Service lifetime** | Singleton (one per app), scoped (one per HTTP request), transient (new each time) | Module-level variable vs per-render value |
| **Middleware** | Functions in a pipeline that each request passes through (auth, errors, logging) | Router loaders/guards, or `fetch` wrappers around every call |
| **Endpoint / route handler** | Function that handles one method + URL | An MSW `http.get(...)` handler |
| **DTO** | Shape sent over the wire | Your TS `*Dto` interfaces |
| **Entity** | Class mapped to a DB table | A row type, plus rules |
| **DbContext** | EF Core session: queries + change tracking + `SaveChanges` | Typed query client with a write cache |
| **Migration** | Versioned C# file that changes the DB schema | Like a git commit for the schema |
| **LINQ / IQueryable** | C# query expressions translated to SQL | `array.filter().map()`, but run in the database |
| **Tracking / AsNoTracking** | Whether EF watches loaded objects for changes | Mutable state vs a read-only snapshot |
| **Transaction** | Several writes that succeed or fail together | One atomic state update |
| **Isolation level** | How much concurrent transactions see of each other | – |
| **Optimistic concurrency** | Reject an update if the row changed since you read it (`version`) | Stale-data check before overwriting |
| **Idempotency** | Doing a request twice has the same effect as once | Safe retry in TanStack Query |
| **Authentication** | Who you are | Session in `AuthProvider` |
| **Authorization** | What you may do | `can(permission)`, but enforced |
| **Claims / ClaimsPrincipal** | Facts about the signed-in user carried by the auth cookie | The `session.user` object |
| **Policy / requirement / handler** | Named authorization rule and the code that evaluates it | `RequirePermission` route guard |
| **ProblemDetails** | Standard JSON error body (RFC 9457) | What `ApiError` parses |
| **Model binding** | Turning route/query/body into typed parameters | Zod parsing of params, automatic |
| **Configuration / options** | Layered settings: JSON files, env vars, user secrets | `import.meta.env` + `.env.local` |
| **Data Protection** | ASP.NET Core key system that encrypts cookies | – |
| **Health check** | Endpoint that reports if the app/DB is usable | Smoke test |
| **Integration test** | Test through HTTP against the real app + DB | Playwright-ish, but without a browser |
| **WebApplicationFactory** | Runs the API in memory for tests | MSW `setupServer` for the real server |
| **Testcontainers** | Starts throwaway Docker containers (PostgreSQL) for tests | – |
| **Seed data** | Initial rows inserted for dev/demo | MSW fixtures |
| **Multi-tenancy** | One app serving many isolated customers (associations) | Data scoped by `associationId` |
