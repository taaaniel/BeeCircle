# 04 – Learning path

Each milestone: **Goal → Concepts → Steps → Acceptance criteria → Hints → Check yourself →
Verify with the frontend.** Do them in order. When done, submit for review
(`exercises/README.md`). Hints point you in a direction. They are not solutions.

Microsoft Learn root for ASP.NET Core: <https://learn.microsoft.com/aspnet/core/>

---

## M1 – Hello API: health endpoint + OpenAPI

**Goal:** an ASP.NET Core project that serves `GET /api/health` exactly like the mock.

**Concepts:** `dotnet new webapi`, `Program.cs` (the app's composition root, like `main.tsx` +
providers), Minimal API route handlers and route groups (`MapGroup("/api")`), `TypedResults`,
built-in OpenAPI document generation and a UI to browse it (Swagger UI or Scalar), `launchSettings.json`,
`appsettings.{Environment}.json`.
- <https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis>
- <https://learn.microsoft.com/aspnet/core/fundamentals/openapi/overview>

**Steps**
1. Create the solution and the API project in the layout from `00-setup.md`.
2. Remove the template sample endpoint.
3. Add an `/api` route group and a `Features/Health` endpoint returning a record DTO.
4. Enable the OpenAPI document and a UI in Development only.
5. Add a `.http` file with one request.

**Acceptance criteria**
- [ ] `GET /api/health` → `200`, body `{ "status": "ok", "timestamp": "<ISO 8601 UTC>" }`, camelCase
- [ ] The OpenAPI document lists the endpoint with its response type
- [ ] The OpenAPI UI is not exposed outside Development
- [ ] No warnings on `dotnet build`

**Hints:** a C# `record` is the closest thing to a TS `interface` for DTOs. Use
`DateTimeOffset.UtcNow` (or inject `TimeProvider`, which makes testing easier in M9). Recent
templates generate the OpenAPI document but not a UI. Check the docs for the current way to add one.

**Check yourself:** What runs between `app.Build()` and `app.Run()`? Why does middleware order
matter? Difference between `Results.Ok` and `TypedResults.Ok` for OpenAPI?

**Verify with the frontend:** after the dev proxy exists, run the web app with
`VITE_ENABLE_MSW=false`. Until then, compare your response with
`BeeCircleWEB/src/mocks/handlers/health.ts` field by field.

---

## M2 – EF Core + PostgreSQL: Association and Member CRUD

**Goal:** persist associations, members and memberships. Seed the two demo associations.

**Concepts:** `DbContext` + `DbSet<T>`, Npgsql provider, entity configuration
(`IEntityTypeConfiguration<T>`), migrations, dependency injection lifetimes (scoped `DbContext`),
connection strings + user secrets, `async`/`await` with `CancellationToken`, `AsNoTracking`,
projection with `Select` into DTOs.
- <https://learn.microsoft.com/ef/core/>
- <https://learn.microsoft.com/ef/core/managing-schemas/migrations/>
- <https://www.npgsql.org/efcore/>
- <https://learn.microsoft.com/aspnet/core/fundamentals/dependency-injection>

**Steps**
1. Add the Npgsql EF Core package and register the `DbContext`.
2. Model `Association`, `Member`, `Membership` (decide per `01-domain-model.md`).
3. Configure keys, required fields, max lengths, the unique index for `MembershipNumber`.
4. Create and apply the first migration. Look at the generated SQL (`dotnet ef migrations script`).
5. Seed `assoc-nektar` and `assoc-lipowy` (names from `BeeCircleWEB/src/mocks/fixtures/auth.ts`).
6. Implement members: list, get by id, create, update, archive. No auth yet.

**Acceptance criteria**
- [ ] `docker compose down && up` + `dotnet ef database update` recreates the schema
- [ ] Members are always queried with `associationId` from the route
- [ ] Member of association A requested via association B → `404`
- [ ] Duplicate membership number in one association is rejected by the DB index
- [ ] Entities are never returned directly. DTOs only
- [ ] No hard delete endpoint

**Hints:** think of `DbContext` as a typed query client with a change tracker (like the
TanStack Query cache, but for writes: you modify objects, then `SaveChangesAsync` sends one
batch). Start with one `DbContext`. Keep migrations in git.

**Check yourself:** What does `SaveChangesAsync` do with tracked entities? Why is `DbContext`
scoped, not singleton? What SQL does your list query produce (enable EF logging)? What happens
if two requests insert the same membership number at the same time?

**Verify with the frontend:** no UI yet. Write `.http` requests matching `03-api-contracts.md`.

---

## M3 – Validation + ProblemDetails

**Goal:** every error is ProblemDetails that `ApiError` can parse. Validation errors have `errors`.

**Concepts:** `AddProblemDetails`, exception handler middleware, status code pages, validation
(DataAnnotations with the built-in Minimal API validation in recent .NET versions, or
FluentValidation; compare and pick one), mapping DB unique violations to `409`, environment-aware
error details.
- <https://learn.microsoft.com/aspnet/core/fundamentals/error-handling-api>
- <https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis>

**Steps**
1. Register ProblemDetails + global exception handling.
2. Validate member create/update bodies (required fields, lengths, `beeColonyCount >= 0`).
3. Return `404` ProblemDetails for unknown ids, `409` for duplicates.
4. Make unknown routes and unhandled exceptions produce ProblemDetails too.

**Acceptance criteria**
- [ ] Invalid body → `400`, `application/problem+json`, `errors` keys in **camelCase**
- [ ] Thrown exception → `500` ProblemDetails, no stack trace outside Development
- [ ] Error shapes match `BeeCircleWEB/src/mocks/utils/problem.ts` (`type`, `title`, `status`)

**Hints:** use exceptions for unexpected failures only. Return results for expected outcomes
(not found, conflict), similar to returning `HttpResponse` from an MSW handler instead of throwing.

**Check yourself:** Validation in the frontend (Zod) already exists. Why validate again on the
server? Where should "membership number is unique" be checked, and why is the DB the final word?

**Verify with the frontend:** the `apiClient.test.ts` "maps ProblemDetails to ApiError" case
shows exactly which fields the client reads.

---

## M4 – Authentication (cookie) + session endpoint

**Goal:** demo login/logout/session compatible with `features/authentication/api/authApi.ts`.

**Concepts:** authentication schemes, cookie auth handler, claims and `ClaimsPrincipal`,
`HttpContext.SignInAsync` / `SignOutAsync`, `[AllowAnonymous]`/`AllowAnonymous()`, 401 vs redirect
for APIs, Data Protection (it encrypts the cookie), configuration flags for demo-only endpoints.
- <https://learn.microsoft.com/aspnet/core/security/authentication/cookie>
- <https://learn.microsoft.com/aspnet/core/security/data-protection/introduction>

**Steps**
1. Add `UserAccount` and `RoleAssignment` (+ preset `Role` seed with the frontend permission map).
2. Seed the 4 demo users from `mocks/fixtures/auth.ts` with the same ids, names, memberships, roles.
3. Implement `demo-users`, `demo-login`, `session`, `logout` per `03-api-contracts.md`.
4. Map demo endpoints only when a `Demo:Enabled` style config flag is on.
5. Ask for the frontend ticket: Vite dev proxy `/api` → your API.

**Acceptance criteria**
- [ ] Login sets an `HttpOnly` cookie. `session` works afterwards and returns `401` after logout
- [ ] Signed-out request to a protected endpoint → `401` ProblemDetails, **not 302**
- [ ] `demo-login` with `{}` → `400` with `errors.userId`, unknown id → `404`
- [ ] Session JSON is identical in shape to the mock (compare with the TS `SessionDto`)

**Hints:** keep only the user id (and maybe name) in claims. Look up roles per request.
Cookie options are where `HttpOnly`, `SameSite`, `SecurePolicy` and expiry live.

**Check yourself:** Why can't JS read an `HttpOnly` cookie, and why is that good? What is CSRF
and how does `SameSite` reduce it? What happens to existing cookies if Data Protection keys are
lost (e.g. container restart)?

**Verify with the frontend:** `VITE_ENABLE_MSW=false` + proxy. Sign in on the demo login page
as each user, switch associations, reload the page (session restored), sign out.

---

## M5 – Authorization: permissions per association

**Goal:** every association endpoint requires a permission, evaluated for the route's association.

**Concepts:** authorization policies, `IAuthorizationRequirement`, `AuthorizationHandler<T>`,
dynamic policies (`IAuthorizationPolicyProvider`) or one registered policy per key, fallback
policy, reading route values in a handler, resource-based authorization, per-request caching
(scoped service).
- <https://learn.microsoft.com/aspnet/core/security/authorization/policies>
- <https://learn.microsoft.com/aspnet/core/security/authorization/iauthorizationpolicyprovider>
- <https://learn.microsoft.com/aspnet/core/security/authorization/resourcebased>

**Steps**
1. Create a scoped "current user permissions" service: (userId, associationId) → set of keys.
2. Create a permission requirement + handler that reads `associationId` from the route.
3. Register policies for all 20 permission keys. Set a fallback policy.
4. Protect member endpoints (`members.read`, `members.manage`).
5. Add `GET /members/me`, a resource-based "own record" check.

**Acceptance criteria**
- [ ] `user-member` → `GET .../assoc-nektar/members` → `403`. `user-board` → `200`
- [ ] `user-board` → `.../assoc-lipowy/members` → `403` (only `member` there)
- [ ] `user-member` → any `.../assoc-lipowy/...` → `404` (not a member of that association)
- [ ] `user-admin` (technicalAdmin) has `members.manage` but not `protocols.read`
- [ ] A new endpoint without a permission is denied (test it)
- [ ] The permission map has a unit test comparing it to the frontend `ROLE_PERMISSIONS`

**Hints:** this is `can(permission)` + `RequirePermission` route guard, moved to the server and
made authoritative. Keep the role→permission map in one place.

**Check yourself:** Why not put permissions in the cookie? Why 404 for foreign associations?
Authorization passed, so is the data query safe without `WHERE association_id`?

**Verify with the frontend:** navigation already hides modules via `can()`. Call a hidden
endpoint manually and confirm the server refuses.

---

## M6 – Members list: search, filter, pagination

**Goal:** `GET .../members` with `search`, `status` (repeatable), `sort`, `page`, `pageSize`.

**Concepts:** `IQueryable` composition (building a query step by step, executed once), `Skip`/
`Take`, `CountAsync`, case-insensitive search in PostgreSQL (`ILIKE` via `EF.Functions.ILike`,
or a normalized column), indexes, binding arrays from query strings.
- <https://learn.microsoft.com/ef/core/querying/pagination>
- <https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis/parameter-binding>

**Acceptance criteria**
- [ ] Response envelope `{ items, page, pageSize, totalCount }`
- [ ] `pageSize` clamped (max 100). Invalid `sort` → `400`
- [ ] Stable ordering (tie-breaker on id)
- [ ] Search matches first name, last name, membership number. Polish letters work (`ł`, `ż`)
- [ ] One SQL query for items + one for count (check logs)

**Check yourself:** Why is filtering in memory after `ToListAsync()` a bug? When would you
switch to keyset (cursor) pagination?

---

## M7 – Protocols: state machine + concurrency

**Goal:** protocol CRUD in `draft` and transitions per `01-domain-model.md`.

**Concepts:** encapsulating rules in the entity (methods like `Submit()` instead of setting
`Status` from outside), owned/child collections, optimistic concurrency tokens
(`DbUpdateConcurrencyException`), transactions, storing an immutable revision snapshot (JSON column).
- <https://learn.microsoft.com/ef/core/saving/concurrency>
- <https://learn.microsoft.com/ef/core/saving/transactions>

**Acceptance criteria**
- [ ] Illegal transition → `409` with a clear `detail`. Each transition has its own permission
- [ ] Two clients editing with the same `version`: second gets `409`
- [ ] Approve creates a `ProtocolRevision`. Approved/locked content can't change
- [ ] State machine has unit tests for **every** allowed and forbidden transition

**Hints:** draw the state table first, then write tests from it, then code (TDD fits here well).
A state machine is just a `switch` over (state, action), like a `useReducer` reducer.

**Check yourself:** What isolation level does PostgreSQL use by default, and why is optimistic
concurrency still needed?

---

## M8 – Messages

**Goal:** drafts, send to audience (snapshot recipients), inbox, read state.

**Concepts:** one-to-many inserts, resolving an audience into rows inside one transaction,
idempotent "mark as read", `Idempotency-Key` (optional), `TimeProvider` for scheduled messages.

**Acceptance criteria**
- [ ] Send resolves `all` / `roles` / `selected` correctly and stores `recipientCount`
- [ ] Sent message can't be edited (`409`). Mark-as-read twice → still `204`
- [ ] A user only sees messages where they are a recipient (or the sender with `messages.send`)
- [ ] Unread count is correct after reading

**Check yourself:** What should happen to recipients if a member joins after the message
was sent? Why?

---

## M9 – Tests: xUnit, WebApplicationFactory, Testcontainers

**Goal:** a test suite that proves the contracts and permissions.

**Concepts:** xUnit facts/theories, `WebApplicationFactory<Program>` (an in-memory test server,
like MSW's `setupServer` but for the real app), Testcontainers for a real PostgreSQL (avoid the EF
InMemory provider for integration tests), test data builders, authenticating in tests.
- <https://learn.microsoft.com/aspnet/core/test/integration-tests>
- <https://learn.microsoft.com/dotnet/core/testing/unit-testing-with-dotnet-test>
- <https://dotnet.testcontainers.org/>

**Acceptance criteria**
- [ ] `dotnet test` starts PostgreSQL in a container and runs migrations
- [ ] Contract tests: `/api/health` and session JSON shapes match the TS DTOs
- [ ] Permission matrix test (theory): role × endpoint → expected status
- [ ] Tests are independent (no order dependence, clean data per test or per class)

**Check yourself:** Which tests are unit (no DB) and which need the container? Why is the
InMemory provider misleading for unique indexes and transactions?

---

## M10 – Deployment basics

**Goal:** a container image you could run anywhere, configured by environment variables.

**Concepts:** multi-stage `Dockerfile` (or `dotnet publish` container support), configuration
providers + environment variables (`ConnectionStrings__Default`), structured logging (`ILogger`,
log levels, no personal data in logs), health checks (`/health/live`, `/health/ready` with a DB
check, separate from the frontend's `/api/health` contract), applying migrations safely,
HTTPS/reverse proxy and forwarded headers, Data Protection key persistence.
- <https://learn.microsoft.com/dotnet/core/docker/build-container>
- <https://learn.microsoft.com/aspnet/core/fundamentals/configuration/>
- <https://learn.microsoft.com/aspnet/core/fundamentals/logging/>
- <https://learn.microsoft.com/aspnet/core/host-and-deploy/health-checks>

**Acceptance criteria**
- [ ] `docker compose up` runs API + DB. The web app (built) talks to it through one origin
- [ ] No secrets in the image or in git. Demo endpoints are off unless the flag is set
- [ ] Readiness fails when the DB is down. Liveness doesn't
- [ ] Logs include a request/trace id

**Check yourself:** Why shouldn't the app run `Database.Migrate()` on startup with several
instances? What breaks if Data Protection keys are not persisted?
