# Exercises: submitting work for review

You write the code. The mentor reviews it, explains mistakes and suggests improvements.
The mentor gives a full solution **only if you explicitly ask for one**.

## How to ask for a review

Write a message like the template below (in Polish or English). Point to files instead of
pasting huge blocks. The mentor can read the repo.

```markdown
## Review request: M<number> <milestone name>

**Branch / commit:** <branch name or commit hash, or "uncommitted">
**Files:** <paths, e.g. BeeCircleAPI/src/BeeCircle.Api/Features/Members/*>

### What I did
<2–5 sentences>

### Acceptance criteria
- [x] criterion 1 – how I verified it (test name, .http request, screenshot)
- [ ] criterion 2 – not done yet, because …

### Evidence
<output of `dotnet build` and `dotnet test`, or failing output if stuck>

### Questions / where I am unsure
1. …

### Check-yourself answers
<short answers to the milestone's "Check yourself" questions>
```

## Self-check before submitting

- [ ] `dotnet build` has no errors (and ideally no warnings)
- [ ] `dotnet test` passes (from M9 on: new behaviour has tests)
- [ ] JSON shapes match `03-api-contracts.md` (camelCase, ISO dates, enums as strings)
- [ ] Errors are ProblemDetails with correct status codes
- [ ] Every association query filters by `associationId`
- [ ] Every endpoint has an explicit permission or is explicitly anonymous
- [ ] No secrets in committed files (connection strings in user secrets)
- [ ] No entities returned from endpoints, DTOs only
- [ ] `async` all the way, `CancellationToken` passed to EF calls
- [ ] If you changed a contract: `03-api-contracts.md` updated and frontend informed

## How the mentor reviews

1. **Correctness against acceptance criteria**: anything missing is listed first.
2. **Security**: tenancy leaks, missing authorization, information disclosure in errors.
3. **Contract compatibility**: compared with the TS DTOs, MSW handlers and
   `docs/ai/API_CONTRACTS_MAP.md`.
4. **Data & concurrency**: indexes, transactions, race conditions.
5. **Simplicity**: abstractions you don't need yet (and when you would need them).
6. **C# idioms**: nullability, records, async, naming, explained with TS comparisons.

Each finding has: **what** is wrong, **why** it matters, a **hint** how to fix it. Severity:
`must fix` / `should fix` / `nice to have`. You fix it and resubmit. The milestone is done when
all `must fix` items are resolved.

## Progress log

Track your milestones here (edit as you go):

| Milestone | Status | Review date | Notes |
|---|---|---|---|
| M1 Hello API | TODO | | |
| M2 EF Core + PostgreSQL | TODO | | |
| M3 Validation + ProblemDetails | TODO | | |
| M4 Authentication | TODO | | |
| M5 Authorization | TODO | | |
| M6 Members list | TODO | | |
| M7 Protocols | TODO | | |
| M8 Messages | TODO | | |
| M9 Tests | TODO | | |
| M10 Deployment | TODO | | |
