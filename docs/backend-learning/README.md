# BeeCircle backend: learning docs

You know React, TypeScript, TanStack Query and MSW. These docs help you build the real
BeeCircle backend in **C# / ASP.NET Core** yourself, one step at a time. They explain
concepts, define the model and the contracts, and give you exercises. They do **not**
contain finished solutions. You write the code. The mentor reviews it.

> **Key domain rule:** one user can belong to several associations and have different roles
> in each. The selected association is the context for data and permissions. Read
> `01-domain-model.md` → "Association context" before writing any endpoint.

## How to use these docs

1. Read `00-setup.md` and get your tools working.
2. Read `01-domain-model.md` and `02-api-conventions.md` once. Come back to them as needed.
3. Work through `04-learning-path.md` in order, one milestone at a time.
4. When a milestone is done, ask for a review using `exercises/README.md`.
5. Look up words you don't know in `05-glossary.md`.

| File | What it is |
|---|---|
| `00-setup.md` | Tools, PostgreSQL in Docker, solution layout |
| `01-domain-model.md` | Entities, relationships, invariants, ER diagram |
| `02-api-conventions.md` | JSON, errors, pagination, auth, permissions |
| `03-api-contracts.md` | Endpoint-by-endpoint contracts (mocked + proposed) |
| `04-learning-path.md` | Milestones M1–M10 with exercises |
| `05-glossary.md` | Polish domain terms and backend terms explained |
| `exercises/README.md` | How to submit work for review |

## Learning path at a glance

| # | Milestone | You will be able to |
|---|---|---|
| M1 | Hello API | Run an API with `/api/health` and OpenAPI docs |
| M2 | EF Core + PostgreSQL | Store associations and members, use migrations |
| M3 | Validation + ProblemDetails | Return errors the frontend `ApiError` understands |
| M4 | Authentication (cookie) | Sign in with demo users, serve `/api/auth/session` |
| M5 | Authorization | Check permissions per association, default deny |
| M6 | Members list | Search, filter, sort and paginate |
| M7 | Protocols | State machine + optimistic concurrency |
| M8 | Messages | Recipients, read state, drafts |
| M9 | Tests | xUnit, `WebApplicationFactory`, Testcontainers |
| M10 | Deployment basics | Docker image, config, logging, health checks |

Each milestone ends with a working slice the frontend can talk to. Don't skip ahead:
M5 (authorization) depends on M4 (who is the user), and everything after M5 depends on both.

## Mental model: the frontend already "has" a backend

Today the web app talks to a **fake backend** in the browser: MSW (Mock Service Worker)
intercepts `fetch` calls and answers them from handlers in `BeeCircleWEB/src/mocks/handlers`.
Your ASP.NET Core API replaces those handlers. The frontend code does not change, as long as
you keep the same contracts (URLs, JSON shapes, status codes, ProblemDetails errors).

```
Today:   React -> apiClient (fetch) -> MSW handler (in the browser)
Future:  React -> apiClient (fetch) -> ASP.NET Core API -> PostgreSQL
```

Think of the MSW handlers as a **specification written in TypeScript**. When in doubt about a
shape, read the handler and the DTO types:

- `BeeCircleWEB/src/shared/api/` – `apiClient`, `ApiError` (ProblemDetails parsing), `HealthDto`
- `BeeCircleWEB/src/features/authentication/api/dto.ts` – `SessionDto`, `DemoUserDto`
- `BeeCircleWEB/src/shared/permissions/permissions.ts` – permission keys, roles, preset role permissions
- `BeeCircleWEB/src/mocks/handlers/` – mocked endpoints
- `docs/ai/API_CONTRACTS_MAP.md` – status of each endpoint (mock / backend)

## Switching the frontend from mocks to your API

The frontend reads two public env variables (see `BeeCircleWEB/.env.example`):

| Variable | Meaning |
|---|---|
| `VITE_ENABLE_MSW` | `true` = MSW answers requests; `false` = requests go to a real server |
| `VITE_API_BASE_URL` | Base URL for `apiClient`, default `/api` |

To test against your API, create `BeeCircleWEB/.env.local` (git-ignored) with:

```
VITE_ENABLE_MSW=false
VITE_API_BASE_URL=/api
```

Then restart `npm run dev`.

**Same origin matters.** `apiClient` calls `fetch` with the default `credentials: 'same-origin'`.
The recommended cookie authentication (see `02-api-conventions.md`) works best when the browser
sees the API on the **same origin** as the web app. In development that means a Vite dev
server proxy (`/api` -> `http://localhost:5xxx`). The repo does not have this proxy yet. Adding it is
a small frontend change. Ask for it as a ticket when you reach M4, and don't edit the
frontend config yourself in the middle of a backend exercise. Until then, M1–M3 can be tested
with Swagger/Scalar, `curl` or a `.http` file.

You can also set `VITE_API_BASE_URL=http://localhost:5xxx/api` to call the API directly.
That is a different origin, so you would need CORS and cross-site cookies, which adds
complexity. Prefer the proxy.

## Rules of the game

- Contracts first. If you want to change a JSON shape or a URL, update `03-api-contracts.md`
  and tell the frontend side. MSW handlers and TS types must stay in sync.
- Every query is scoped by `associationId`. No data leaks between associations.
- Default deny: an endpoint without an explicit permission rule should not be reachable.
- Start simple: one Web API project + one test project. Add patterns only when you feel the pain
  they solve.
