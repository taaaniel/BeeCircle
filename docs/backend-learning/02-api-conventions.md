# 02 – API conventions

These rules keep your API compatible with `apiClient` and `ApiError` in
`BeeCircleWEB/src/shared/api/`. If you break one, the frontend breaks.

## URLs and resources

- Prefix: `/api` (frontend `VITE_API_BASE_URL` defaults to `/api`).
- Plural nouns, kebab-case: `/api/associations/{associationId}/members`.
- **Association-scoped resources live under the association route**:
  `/api/associations/{associationId}/protocols/{protocolId}`. The selected association is then
  explicit in every request, easy to authorize and easy to log. (Alternative: an
  `X-Association-Id` header. It's hidden and easy to forget. Not recommended.)
- Not scoped: `/api/health`, `/api/auth/*`.
- State transitions that are not plain edits use action sub-resources:
  `POST /api/associations/{aid}/protocols/{id}/submit`. This reads better than
  `PATCH { status: "approved" }` and each action gets its own permission.

| Method | Use | Success |
|---|---|---|
| GET | read | 200 |
| POST | create / action | 201 + `Location` header + body (create), 200 or 204 (action) |
| PUT | full update | 200 + body (or 204) |
| PATCH | partial update (use rarely) | 200 |
| DELETE | delete (rare here: we archive) | 204 |

## JSON

- **camelCase** property names. ASP.NET Core's default `System.Text.Json` web options already
  use camelCase, so C# `MembershipNumber` becomes `membershipNumber`.
- **Enums as camelCase strings** (`"draft"`, not `0`). Configure `JsonStringEnumConverter`
  with a camelCase naming policy. Numbers would silently break the TS union types.
- `null` vs missing: return `null` for "no value" consistently. Don't mix it with omitting the field.
- **Dates**: ISO 8601. Timestamps in UTC with `Z` (`2026-05-12T16:00:00Z`),
  calendar dates as `YYYY-MM-DD`. Use `DateTimeOffset` and `DateOnly` in C#.
- **Money**: integer grosz, field name ends with `Grosz` (`amountGrosz: 15000`). The frontend
  formats it.
- **Ids**: strings in JSON (Guids serialize as strings). Mock ids like `assoc-nektar` are
  just strings too, so the frontend doesn't care about the format.
- **DTOs, not entities**: never return EF entities directly. That's like sending your whole
  Redux store to a component. It leaks fields (password hash!) and creates reference cycles.

Docs: <https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis/responses>

## Errors: ProblemDetails (RFC 9457, formerly 7807)

Every non-2xx response has `Content-Type: application/problem+json` and this body.
`ApiError` reads it (`problemDetailsSchema` in `ApiError.ts`):

```json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5",
  "title": "Not Found",
  "status": 404,
  "detail": "Demo user 'x' was not found.",
  "instance": "/api/auth/demo-login"
}
```

Validation errors add `errors`, a map from field name to messages. **Keys must be camelCase
JSON field names** so the frontend can map them onto form fields (React Hook Form `setError`):

```json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": { "userId": ["The UserId field is required."] }
}
```

Check what key casing your validation setup produces and fix it if needed.

| Status | When |
|---|---|
| 400 | Malformed body or validation failed (`errors` filled) |
| 401 | Not signed in (frontend treats `GET /auth/session` 401 as "signed out") |
| 403 | Signed in, member of the association, but missing permission |
| 404 | Not found **or** belongs to another association (don't leak existence) |
| 409 | Conflict: invalid state transition, duplicate number, concurrency token mismatch |
| 422 | **(decide)** Not used by default. The mock helper supports it. Pick one style (400 for all validation) and stay consistent |
| 500 | Unexpected. Generic message, details only in logs |

Never put stack traces or SQL in `detail` outside Development.

ASP.NET Core building blocks: `AddProblemDetails()`, `UseExceptionHandler()`,
`UseStatusCodePages()`, `TypedResults.Problem(...)`, `TypedResults.ValidationProblem(...)`.
Docs: <https://learn.microsoft.com/aspnet/core/fundamentals/error-handling-api>

## Pagination, filtering, sorting

Query parameters (the frontend `apiClient` serializes arrays as repeated keys,
`?status=active&status=archived`, which ASP.NET Core binds to `string[]`):

| Param | Example | Notes |
|---|---|---|
| `page` | `1` | 1-based |
| `pageSize` | `20` | default 20, max 100 (clamp it) |
| `search` | `kowal` | case-insensitive, trimmed |
| `sort` | `lastName` / `-joinedOn` | `-` = descending, whitelist allowed fields |
| filters | `status=active` | repeatable for multi-select |

Response envelope:

```json
{
  "items": [],
  "page": 1,
  "pageSize": 20,
  "totalCount": 134
}
```

Offset pagination (`Skip/Take`) is fine for association-sized data (hundreds of rows). Always
apply a **stable order** (e.g. by name, then id), or pages will shuffle.
Docs: <https://learn.microsoft.com/ef/core/querying/pagination>

## Idempotency

- GET, PUT and DELETE must be idempotent: repeating them leaves the same state.
- POST is not. A double click on "Send message" or "Record payment" could create two rows.
  Options, from simplest:
  1. The frontend disables the button while the mutation is pending (already a UI rule).
  2. Natural keys + unique index (one Fee per year, one attendance per event+user, then upsert).
  3. An `Idempotency-Key` header (client-generated UUID) stored with the result for 24h.
     Consider it for `POST .../messages/{id}/send` and `POST .../payments` once M8 works.
- State transitions are naturally safe: approving an already approved protocol returns `409`.

## Concurrency

Editable documents (protocols, chronicle entries, members) carry a `version` field in the DTO.
The client sends it back on `PUT` or on an action. If it doesn't match the DB value, return `409` with
`detail` telling the user someone else changed the data. EF Core supports this with concurrency
tokens. Docs: <https://learn.microsoft.com/ef/core/saving/concurrency> (for PostgreSQL, see the
Npgsql docs on the `xmin` system column).

## Versioning

No version in the URL for now (`/api/...`). You control both the client and the server and deploy them
together. Make **additive** changes (new optional fields) without breaking anything. If you ever need a
breaking change for a released mobile app, introduce `/api/v2/...` for the affected endpoints
only.

## Authentication: cookie or JWT?

| | Cookie (HttpOnly session cookie) | JWT bearer token |
|---|---|---|
| Storage in browser | Browser stores it. JS can't read it (XSS-safe) | JS stores it (memory/localStorage), exposed to XSS |
| Sending | Automatic on same-origin `fetch` | Must add the `Authorization` header in `apiClient` |
| Logout | Server clears cookie / invalidates session | Hard to revoke before expiry |
| CSRF | Must mitigate (SameSite + antiforgery or custom header check) | Not affected |
| Cross-origin / mobile | Needs same origin or CORS with credentials | Easy for mobile and third parties |
| Fits current frontend | **Yes.** The mock already simulates a "server-side session cookie", and `getSession()` treats 401 as signed out | Needs frontend changes |

**Recommendation: cookie authentication** (`AddAuthentication().AddCookie(...)`) for the web
MVP:

- `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`), sliding expiration.
- Serve web and API from the **same origin** (Vite dev proxy locally, reverse proxy in prod).
- For API endpoints, unauthenticated requests must get **401/403 ProblemDetails, not a 302
  redirect to a login page**. Check what your .NET version does by default and override the
  cookie events (`OnRedirectToLogin`, `OnRedirectToAccessDenied`) if needed.
- CSRF: with `SameSite` cookies and JSON-only endpoints the risk is low. Also learn about
  antiforgery: <https://learn.microsoft.com/aspnet/core/security/anti-request-forgery>.
- When the native mobile app arrives (deferred), add a token-based scheme next to the cookie.
  ASP.NET Core supports multiple schemes.

Docs: <https://learn.microsoft.com/aspnet/core/security/authentication/cookie>

Passwords (after the demo phase): don't write your own hashing. Use ASP.NET Core Identity or at least
`PasswordHasher<T>`. <https://learn.microsoft.com/aspnet/core/security/authentication/identity>

## Authorization: permissions scoped to the association

> Context rule: one user can belong to many associations with different roles in each
> (see `01-domain-model.md`, "Association context"). Always authorize against the
> association in the URL, never against a global role.


1. **Authentication** answers "who are you?" (cookie → `ClaimsPrincipal` with user id).
2. **Authorization** answers "may you do X **in association A**?":
   - read `associationId` from the route,
   - load the user's role assignments for that association (cache per request),
   - compute effective permissions (union),
   - require the endpoint's permission key.
3. Implement it with an **authorization policy per permission** plus a custom
   `IAuthorizationRequirement` + `AuthorizationHandler`. Endpoints then declare
   `.RequireAuthorization("members.read")`. It works like a route guard with `can('members.read')`,
   but enforced on the server.
4. **Default deny**: set a fallback policy that requires an authenticated user, and make every
   association endpoint declare a permission. Anonymous endpoints opt out explicitly with `AllowAnonymous`.
5. **Data scoping** is still required: authorization says you may read members of A, and the query
   must still filter `WHERE association_id = A`. Consider an EF Core global query filter as a
   safety net. <https://learn.microsoft.com/ef/core/querying/filters>
6. "Own data" rules (`payments.readOwn`, edit own profile) are **resource-based**. Check them in
   the handler against the loaded resource.
   <https://learn.microsoft.com/aspnet/core/security/authorization/resourcebased>

Don't put permissions into the cookie claims. Role changes should take effect on the next request,
not at the next login.

Docs: <https://learn.microsoft.com/aspnet/core/security/authorization/policies>

## Session contract and custom roles (open point)

`GET /api/auth/session` returns `associations[].roles` as **role keys**. The frontend maps them
to permissions with its own `ROLE_PERMISSIONS` and **drops unknown roles** (default deny). That
works for preset roles only. For custom roles the frontend can't know their permissions.
**(decide)** Proposed additive change: also return `permissions: string[]` per association
(computed on the server). The frontend would then prefer it. This needs a frontend ticket and a
matching MSW update.
