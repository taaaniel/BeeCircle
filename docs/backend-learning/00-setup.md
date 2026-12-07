# 00 – Setup

## Tools

| Tool | Why | Notes |
|---|---|---|
| .NET SDK **10 (LTS)** | Compiler, runtime, `dotnet` CLI | .NET 10 is the current LTS (released Nov 2025, supported until Nov 2028). .NET 11 (Nov 2026) is STS. Use LTS for this project. Check the current state at <https://dotnet.microsoft.com/platform/support/policy/dotnet-core> |
| Docker Desktop (or OrbStack/Colima) | PostgreSQL locally, later Testcontainers and your API image | |
| IDE | Editing, debugging, test runner | see below |
| `dotnet-ef` tool | EF Core migrations from the CLI | `dotnet tool install --global dotnet-ef` |
| An HTTP client | Call your API manually | `.http` files in the IDE, `curl`, Bruno, or the OpenAPI UI |

Install the SDK from <https://dotnet.microsoft.com/download> and check it:

```bash
dotnet --list-sdks   # expect a 10.0.x entry
```

### IDE options

| IDE | Pros | Cons |
|---|---|---|
| **JetBrains Rider** | Best C# refactoring and EF Core tooling, great debugger. Free for non-commercial use | Separate app from your frontend editor |
| **VS Code + C# Dev Kit** | Same editor as your frontend | C# Dev Kit has its own license terms; refactoring is weaker than Rider |
| Visual Studio (Windows) | Full-featured | Not on macOS (Visual Studio for Mac is retired) |

On macOS, Rider or VS Code are the realistic choices. Rider is the most comfortable for a
C# beginner because it explains warnings and offers quick fixes, a bit like ESLint and TS quick fixes.

## PostgreSQL via Docker

Create a `compose.yaml` in your backend folder (not in `BeeCircleWEB/`):

```yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: beecircle
      POSTGRES_PASSWORD: beecircle_dev   # dev only, never reuse
      POSTGRES_DB: beecircle
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

```bash
docker compose up -d
docker compose logs db       # "database system is ready to accept connections"
```

Use any PostgreSQL major version that is currently supported (check <https://www.postgresql.org/support/versioning/>)
and that the Npgsql EF Core provider supports. Keep the same version in Testcontainers later (M9).

Optional GUI: DBeaver, TablePlus, or the database tool in Rider.

**Secrets:** store the connection string with `dotnet user-secrets` in development, not in
`appsettings.json` committed to git. It's the same idea as `.env.local` vs `.env.example` in Vite.

## Where to put the backend code

Recommended: a sibling folder in this repo, e.g. `BeeCircleAPI/`. This keeps contracts, docs and
frontend in one place. Confirm the folder name with the frontend side before creating it, because
repo tooling (lint, CI) may need to ignore it.

## Solution layout (start small)

```
BeeCircleAPI/
  BeeCircle.sln
  compose.yaml
  src/
    BeeCircle.Api/           # ONE ASP.NET Core Web API project
      Program.cs
      Features/
        Health/
        Auth/
        Members/
        Protocols/
        ...
      Data/                  # DbContext, entity configurations, migrations
      Infrastructure/        # auth, problem details, permissions plumbing
  tests/
    BeeCircle.Api.Tests/     # xUnit: unit + integration tests
```

Organize by **feature folders** (like `src/features/*` in the web app), not by technical layer
(`Controllers/`, `Services/`, `Repositories/` across the whole app). A feature folder holds
its endpoints, DTOs, validation and any service it needs.

### Why not microservices or Clean Architecture with four projects?

- **Microservices** solve problems of many teams and independent scaling. You are one person
  with one database. They would add network calls, distributed transactions and deployment
  complexity for no gain.
- **Clean/Onion Architecture** (Domain, Application, Infrastructure, Api projects) is popular in
  tutorials. It adds indirection (interfaces for everything, mapping between layers) before you
  know which boundaries matter. It's like starting a React app with Redux, sagas, a service
  layer and a DI container for a three-screen app.
- **Repository over EF Core** is usually redundant: `DbContext` already is a unit of work and
  `DbSet<T>` already is a repository. Use it directly in your endpoint or a small feature service.
- **CQRS/MediatR**: not needed. A Minimal API handler is already "one function per use case".

You can split later. Moving a feature folder into its own project is a mechanical refactor
once real pressure appears, for example a second host like a background worker.

### Minimal APIs or controllers?

Both are first-class in ASP.NET Core. Recommendation for you: **Minimal APIs** with route groups.

- They feel like a typed Express/MSW handler: `group.MapGet("/members", handler)`.
  You already read MSW handlers every day.
- Less ceremony (no base class, attributes or action conventions to learn first).
- Controllers are fine too. Many companies use them, so learn to read them later.

Docs: <https://learn.microsoft.com/aspnet/core/fundamentals/apis>

## Checklist before M1

- [ ] `dotnet --list-sdks` shows a 10.0.x SDK
- [ ] `docker compose up -d` starts PostgreSQL and you can connect with a GUI or `psql`
- [ ] `dotnet ef --version` works
- [ ] IDE opens a C# project with IntelliSense working
- [ ] You decided on the backend folder name (default proposal: `BeeCircleAPI/`)
