---
name: design-qa
description: Compare rendered BeeCircle web UI (Storybook/app) with approved Figma or bundled references.
---

Use matching node/reference, viewport (360/834/1194/1280/1440), theme and data. Check colors (tokens), typography, spacing, radius, hierarchy, icons, light/dark, contrast, focus, overflow and responsive layout. Save a compact report in reports/design-qa/<task>.md via orchestrator: PASS/FAIL/BLOCKED, evidence and actionable deltas. Screenshots of Figma alone do not validate implementation. No approved reference → BLOCKED.
