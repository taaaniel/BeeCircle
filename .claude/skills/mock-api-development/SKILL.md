---
name: mock-api-development
description: Build typed API client, TanStack Query hooks and MSW mock handlers that mirror proposed ASP.NET Core contracts.
---

- Layers: src/shared/api (http client, ProblemDetails error, env config) → src/features/<x>/api (dto.ts, queryKeys, queries, mutations) → src/mocks (fixtures, repositories, handlers). Components consume hooks only.
- Env: `VITE_API_BASE_URL` (default /api), `VITE_ENABLE_MSW` (MSW starts only when "true"; off in production builds unless a demo build sets it). Never put secrets in VITE_ vars.
- Handlers return realistic status codes (200/201/204/400 ProblemDetails/403/404/409) and simulated latency; support pagination (`page`, `pageSize`, `totalCount`) and filtering.
- Every endpoint: add/update a row in docs/ai/API_CONTRACTS_MAP.md and docs/backend-learning/API_CONTRACTS.md marked as *proposed*.
- Test hooks/screens against MSW handlers (msw/node in Vitest), including error and empty responses.
