---
name: design-system
description: Create or extend BeeCircle Atomic Design components (MUI-based) and tokens from approved Figma/references.
---

- Order: tokens → theme → foundations → atoms → molecules → organisms → templates → screens. Check docs/ai/COMPONENTS.md before creating; never duplicate.
- Tokens: src/design-system/tokens (plain TS, reusable by future React Native). Theme maps tokens to MUI (see material-ui skill).
- Folder per component: `Name.tsx`, `Name.styles.ts` (if styled), `Name.stories.tsx`, `Name.test.tsx` (only for real behaviour), `index.ts`. No empty files.
- Props typed and minimal; accessible semantics, visible focus, ≥44px targets (48 preferred), labels in Polish.
- Match design/references and approved Figma; note gaps in DESIGN_MAP instead of inventing "final" visuals.
- Update COMPONENTS.md (status, story path) after each component.
