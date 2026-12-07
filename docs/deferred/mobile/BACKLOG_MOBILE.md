# MVP backlog
Status: TODO / ACTIVE / BLOCKED / REVIEW / DONE. DONE requires acceptance evidence; REVIEW means implementation exists but a required check remains. Dependencies must be DONE or documented as sufficiently verified for independent work. Only orchestrator writes this file.

| ID | Status | Depends | Acceptance |
|---|---|---|---|
| BC-001 | TODO | — | Inspect repo, establish Expo/TS mobile baseline, scripts, run smoke check; no unrelated changes |
| BC-002 | TODO | 001 | Map approved Figma nodes, capture design revision and relevant assets, note gaps; cache mapping |
| BC-003 | TODO | 001,002 | Semantic tokens, typography, theme provider, system setting, phone/tablet layout and accessibility foundations |
| BC-004 | TODO | 003 | Native Storybook, atoms and state stories, verify preview boots |
| BC-005 | TODO | 004 | Molecules/organisms, shared navigation/templates, responsive stories |
| BC-006 | TODO | 001 | Typed mock repositories, local seed data, association isolation, permissions union/default deny tests |
| BC-007 | TODO | 005,006 | Mock login/invitation, association selector, role-specific dashboards/navigation |
| BC-008 | TODO | 007 | Member list/profile/create/edit/archive/invite; member without account |
| BC-009 | TODO | 008 | Admin access, preset/custom roles, multi-role assignment, forbidden states |
| BC-010 | TODO | 008 | Digital membership card and opaque demo QR, verification/offline states |
| BC-011 | TODO | 008 | Awards catalogue, member awards, assignment history |
| BC-012 | TODO | 009 | Inbox, composer, audience selection, read status, simulated send and history |
| BC-013 | TODO | 009 | Protocol draft, attendees/agenda/resolutions/tasks/attachments, submit/approve, locked revision |
| BC-014 | TODO | 013 | Chronicle manual entry, select safe protocol content, review, visibility, publish mock |
| BC-015 | TODO | 007 | Events, attendance, reminders mock |
| BC-016 | TODO | 009 | Fees, own status, treasurer registration and outstanding list |
| BC-017 | TODO | 009 | Documents library, mock attachment preview and access levels |
| BC-018 | TODO | 009 | Settings, theme, profile, association and audit history |
| BC-019 | TODO | 010–018 | Phone/tablet portrait/landscape, both themes, visual QA and accessibility regression |
| BC-020 | TODO | 019 | Critical-flow tests, review, clean build/smoke run, documented remaining limitations |

Add evidence links/commit IDs to DONE rows or WORKLOG. Do not silently expand scope. Split oversized tickets into suffixes (e.g. BC-013a) with acceptance criteria.
