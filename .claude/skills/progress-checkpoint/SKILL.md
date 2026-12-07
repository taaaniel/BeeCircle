---
name: progress-checkpoint
description: Persist minimal resumable state and prevent completed work from being repeated.
---

Only orchestrator writes shared logs. Update ticket status and evidence in BACKLOG, STATUS <=35 lines, append one WORKLOG row, add DECISIONS only for durable changes. Mark REVIEW when checks pending, BLOCKED with exact dependency. No full transcript. Before compaction preserve ticket, changed files, tests, blockers, next action. Fresh sessions read STATUS first, then only the needed BACKLOG row; grep historical ticket as needed. Do not rerun completed work without regression, explicit change or missing required evidence.
