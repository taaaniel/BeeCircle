---
name: typescript-best-practices
description: Strict TypeScript conventions for BeeCircle (types, DTOs, unions, no any).
---

- `strict: true`; no explicit `any` (use `unknown` + narrowing). No non-null `!` except documented DOM root.
- Prefer `type` aliases and string-literal unions over enums; `as const` arrays for option lists.
- DTOs (API shape) separate from domain/UI models; map at the API boundary. Dates as ISO strings in DTOs; money as integer grosz.
- Export public API of a module through `index.ts`; use `import type` for types (verbatimModuleSyntax).
- Validate external data (forms, env) with Zod and infer types via `z.infer`.
- Keep generics simple; avoid clever conditional types unless they remove real duplication.
