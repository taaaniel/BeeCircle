---
name: beecircle-workflow
description: Run or resume BeeCircle Web MVP tasks with minimal context and durable logs.
disable-model-invocation: true
---

1. Read docs/ai/STATUS.md, then only the next ready row in docs/ai/BACKLOG.md. Run `git status --short`.
2. Verify dependencies are DONE. Small task → do it directly; large coherent feature → implementation-agent with docs/ai/TASK_TEMPLATE.md.
3. Load only relevant skills/docs. Keep code minimal; tests for user-visible behavior.
4. Validate with targeted commands (`npm run typecheck`, `npm test -- <path>`, `npm run build-storybook` when stories change). Design QA only for UI milestones; code review only for high-risk changes.
5. Update BACKLOG status, STATUS (≤35 lines), one WORKLOG line, COMPONENTS/DESIGN_MAP/API_CONTRACTS_MAP when touched, DECISIONS only if durable; at session end append a dated entry to docs/HISTORY.md.
6. Continue next ready task within budget; stop on blockers after documenting them. Report in Polish, ≤8 lines.
