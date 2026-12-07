# Figma → code map
File key: `Idr7ZNVvfadihMK3plcXk5` — https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5
Access: Figma MCP connected (2026-12-07, read-only via mcp.figma.com). Fallback: `design/references/*.png`.

## Pages (2026-12-07)
| Page | ID | | Page | ID |
|---|---|---|---|---|
| 00 Cover | 8:1551 | | 10 Tablet Light | 8:1561 |
| 01 Branding | 8:1552 | | 11 Tablet Dark | 8:1562 |
| 02 Foundations & Tokens | 8:1553 | | 12 Desktop Light | 8:1563 |
| 03 Typography & Icons | 8:1554 | | 13 Desktop Dark | 8:1564 |
| 04 Atoms | 8:1555 | | 14 User Flows | 8:1565 |
| 05 Molecules | 8:1556 | | 15 Prototypes | 8:1566 |
| 06 Organisms | 8:1557 | | 16 Storybook Handoff | 8:1567 |
| 07 Templates | 8:1558 | | 17 Accessibility | 8:1568 |
| 08 Mobile Light | 8:1559 | | 18 Design QA | 8:1569 |
| 09 Mobile Dark | 8:1560 | | 19 Archived Drafts | 0:1 |
Tokens: page 02 color node 15:22690 (light 15:22695, dark 15:22747) reconciled 2026-12-07 → added primaryHover, `secondary`→`icon` (#89520E light), dark onPrimary #252012, caption weight 500. Spacing/radius/breakpoint nodes 15:22800/15:22853 match scale (radius 24/32 not yet used).
Molecules page 05 node IDs: see WEB-007 (Components table). Organisms page 06 (8:1557): galleries light 15:15112 + 16:11155, dark 15:15113 + 16:12162; shell nodes AppHeader 15:15187, Sidebar 16:10209, NavigationRail 16:10190, BottomNavigation 16:10173, NotificationCenter 16:11154, MembershipCard 15:15118 (Full 15:10005, QR 16:15075). Feature organisms (MemberDetails 16:10279, PermissionsManager 16:10285, MessagesList 16:10387, ProtocolDetails 16:10479, ChronicleTimeline 16:10521, EventCalendar 16:10608, PaymentOverview 16:10709, DocumentsLibrary 16:10805, AwardsList 16:10849, DataTable 16:10871…) → map in feature tasks. Templates page 07 (8:1558): Auth 15:15670, List 15:15859, Details 15:15911, MasterDetail 15:15947, Form 15:16008 (high-level sketches). Screens: Members/1440 15:20013, Messages/1440 15:20312, Dashboard/834 15:4400. Discrepancies: Details back = text link (Figma: icon button in header); Dashboard/Settings/Empty/Error templates not in WEB-009 scope. Never re-read approved nodes unless revision changes.

## Screens (draft IDs from starter, unverified)
| Screen | Node light | Node dark | Status | Impl path | Story | Revision | Discrepancies |
|---|---|---|---|---|---|---|---|
| Mobile dashboard | 7:1396 | 7:1447 | draft | — | — | unverified | — |
| Tablet dashboard | 7:1498 | 7:1560 | draft | — | — | unverified | — |
| Members | 5:249 | 5:284 | draft | — | — | unverified | — |
| Roles | 5:401 | 5:429 | draft | — | — | unverified | — |
| Messages | 5:457 | 5:471 | draft | — | — | unverified | — |
| Protocols | 5:527 | 5:543 | draft | — | — | unverified | — |
| Chronicle | 5:625 | 5:641 | draft | — | — | unverified | — |
| Membership card | 6:571 | 6:583 | draft | — | — | unverified | — |

## Components
| Component | Node | Status | Impl path | Story | Revision | Discrepancies |
|---|---|---|---|---|---|---|
| StatisticCard / QuickActionCard / NavigationItem | 8:2229 / 8:2237 / 8:2263 | impl | molecules/* | Molecules/* | 2026-12-07 | QuickAction desc uses text.primary (contrast) |
| EmptyState / ErrorState / ConfirmDialog | 15:14543 / 15:14549 / 15:14565 | impl | molecules/* | Molecules/* | 2026-12-07 | Error icon ErrorOutline (not shield); dialog has Cancel + error-colored destructive (Figma: honey, no cancel) |
| FormField / SearchField / PasswordField | 15:14595 / 15:14965 / 16:11048 | impl | molecules/* | Molecules/* | 2026-12-07 | — |
| FilterChip / FilterBar | 16:10912 / 15:14602 | impl | molecules/* | Molecules/* | 2026-12-07 | chip 48px (Figma smaller); FilterGroup is a static card in Figma |
| MemberListItem / MemberRoleBadge / MemberStatusBadge | 15:14969 / 16:10942 / 16:10993 | impl | molecules/* | Molecules/* | 2026-12-07 | badges use StatusChip tones, Figma honey bg |
| EventCard / MessageCard / ProtocolCard | 15:15008 / 15:14986 / 15:14993 | impl | molecules/* | Molecules/* | 2026-12-07 | Message: unread dot+hidden text added, absolute date; Protocol status labels from code |
| ChronicleCard / DocumentCard / AwardCard | 15:15000 / 15:15016 / 16:10888 | impl | molecules/* | Molecules/* | 2026-12-07 | Chronicle: no eyebrow, cover added; Document shows type·size+category; Award: no eyebrow/nested row, MilitaryTech icon; honey labels → text.secondary (contrast) |
| AppHeader / Sidebar / NavigationRail | 15:15187 / 16:11266 / 16:11188 | impl | organisms/* | Organisms/* | 2026-12-07 | Header in Figma = title card only (search/bell/avatar from backlog); Sidebar w/o honeycomb illustration & "Motyw" item |
| MobileWebNavigation / NotificationCenter / MembershipCard | 16:11160 / 16:11154 / 15:15118 | impl | organisms/* | Organisms/* | 2026-12-07 | "Członkowie" ellipsized at 360px; notif items w/o icon box; card shows "Ważna do", white surface (contrast) |
