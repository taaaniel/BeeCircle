# Component inventory
Status: TODO / WIP / DONE (story + tests where behaviour). Path relative to BeeCircleWEB/src/design-system.

| Component | Level | Path | Story | Tests | Status | Notes |
|---|---|---|---|---|---|---|
| theme (light/dark, css vars) | theme | theme/theme.ts | — | theme.test.ts | DONE | tokens provisional (Figma) |
| BeeCircleThemeProvider | theme | theme/BeeCircleThemeProvider.tsx | (decorator) | via toggle tests | DONE | |
| ThemeModeToggle | foundation | theme/ThemeModeToggle.tsx | Foundations/ThemeModeToggle | unit + play | DONE | |
| ColorPalette, TypographyScale, SpacingScale, RadiusScale | foundation | foundations/Foundations.tsx | Foundations/Tokens | story a11y | DONE | |
| BeeMark, Logo, HoneycombPattern | foundation | foundations/brand | Foundations/Brand | Logo.test.tsx | DONE | SVG provisional |
| UserAvatar (+getInitials) | atom | atoms/UserAvatar | Atoms/UserAvatar | yes | DONE | |
| StatusChip | atom | atoms/StatusChip | Atoms/StatusChip | story a11y | DONE | tones success/warning/error/neutral |
| CountBadge | atom | atoms/CountBadge | Atoms/CountBadge | yes | DONE | |
| MUI primitives (Button…Link) | atom | theme overrides | Atoms/MUI Primitives | story a11y | DONE | no wrappers (D015) |
| FormField | molecule | molecules/FormField | Molecules/FormField | yes | DONE | TextField + `error` message string |
| SearchField | molecule | molecules/SearchField | Molecules/SearchField | yes | DONE | controlled, clear button |
| PasswordField | molecule | molecules/PasswordField | Molecules/PasswordField | yes | DONE | Pokaż/Ukryj hasło toggle |
| NavigationItem | molecule | molecules/NavigationItem | Molecules/NavigationItem | yes | DONE | `component`/`to`/`href`, aria-current |
| MemberRoleBadge, MemberStatusBadge | molecule | molecules/MemberRoleBadge, MemberStatusBadge | Molecules/… | story a11y | DONE | over StatusChip; status → tone |
| MemberListItem | molecule | molecules/MemberListItem | Molecules/MemberListItem | story a11y | DONE | optional `action` slot |
| FilterChip, FilterBar | molecule | molecules/FilterChip, FilterBar | Molecules/… | yes (FilterBar) | DONE | aria-pressed, controlled multi-select |
| StatisticCard | molecule | molecules/StatisticCard | Molecules/StatisticCard | story a11y | DONE | |
| QuickActionCard | molecule | molecules/QuickActionCard | Molecules/QuickActionCard | story a11y | DONE | CardActionArea (button) |
| EmptyState, ErrorState | molecule | molecules/EmptyState, ErrorState | Molecules/… | yes (ErrorState) | DONE | ErrorState role=alert + retry |
| ConfirmDialog | molecule | molecules/ConfirmDialog | Molecules/ConfirmDialog | yes | DONE | cancel + destructive (error color) |
| formatDate, formatFileSize | util | utils/format.ts | — | format.test.ts | DONE | Intl per `locale` (pl-PL / en-GB); ISO date (`YYYY-MM-DD` = local midnight) / date-time |
| LocaleProvider, useMessages | i18n | i18n/ (messages/pl.ts source, en.ts same shape) | Storybook toolbar Language (EN default) | useMessages.test.tsx | DONE | built-in UI strings; app `pl`, Storybook `en` |
| CardArea | molecule (internal) | molecules/CardArea | via cards | via card tests | DONE | `href` → link, `onClick` → button, else static; not exported |
| EventCard | molecule | molecules/EventCard | Molecules/EventCard | yes | DONE | ISO `startsAt`; confirm button (aria-describedby title) or "Obecność potwierdzona" chip |
| MessageCard | molecule | molecules/MessageCard | Molecules/MessageCard | yes | DONE | CardArea; unread = dot + hidden "Nieprzeczytana:" text |
| ProtocolCard | molecule | molecules/ProtocolCard | Molecules/ProtocolCard | yes | DONE | CardArea; status draft/submitted/approved/locked → StatusChip |
| ChronicleCard | molecule | molecules/ChronicleCard | Molecules/ChronicleCard | yes | DONE | CardArea; optional `cover {src, alt}`; text.primary on secondary surface |
| DocumentCard | molecule | molecules/DocumentCard | Molecules/DocumentCard | yes | DONE | "Otwórz dokument" link (`href`, new tab), size from `sizeBytes` |
| AwardCard | molecule | molecules/AwardCard | Molecules/AwardCard | story a11y | DONE | static; optional `memberName` |
| NavItem (type) | organism | organisms/types.ts | — | — | DONE | `{id,label,shortLabel?,icon,href,badgeCount?}`; no routes/roles (filtering by `can()` in WEB-012) |
| CompactNavLink | organism (internal) | organisms/CompactNavLink | via Rail/Mobile | via Rail/Mobile tests | DONE | icon-over-label `<a>`, CountBadge on icon, aria-current; not exported |
| AppHeader | organism | organisms/AppHeader | Organisms/AppHeader | yes | DONE | `<header>` banner, BeeMark + h1 title, `search` slot (own row <md), NotificationCenter, user popover (ThemeModeToggle + Wyloguj) |
| Sidebar | organism | organisms/Sidebar | Organisms/Sidebar | yes (shared with Rail) | DONE | ≥lg; nav "Menu główne", Logo + `subtitle`, NavigationItem list |
| NavigationRail | organism | organisms/NavigationRail | Organisms/NavigationRail | yes | DONE | md–lg; BeeMark + CompactNavLink (`shortLabel`) |
| MobileWebNavigation | organism | organisms/MobileWebNavigation | Organisms/MobileWebNavigation | yes | DONE | <md; max 5 items (`maxMobileNavItems`), safe-area padding |
| NotificationCenter | organism | organisms/NotificationCenter | Organisms/NotificationCenter | unit + play | DONE | bell + CountBadge → Popover dialog, links, `onMarkAllRead`, EmptyState |
| MembershipCard | organism | organisms/MembershipCard | Organisms/MembershipCard | story a11y | DONE | name, association, number, `validUntil`, MemberStatusBadge; QR → WEB-017 |
| ApplicationLayout | template | templates/ApplicationLayout | Templates/ApplicationLayout | yes (matchMedia mock) | DONE | skip link → `<main>` (tabIndex -1, only scroll area); renders one nav via `useMediaQuery`: Sidebar ≥lg, NavigationRail md–lg, MobileWebNavigation <md; `header: AppHeaderProps` (h1 = header title), `associationName` |
| AuthenticationLayout | template | templates/AuthenticationLayout | Templates/AuthenticationLayout | story a11y | DONE | `<main>` + centered card: Logo, h1 `title`, `description`, children; HoneycombPattern corners |
| ListLayout | template | templates/ListLayout | Templates/ListLayout | story a11y | DONE | section h2 `title`, `description`, `primaryAction` (full width <sm), `filters`, children list, `pagination` |
| DetailsLayout | template | templates/DetailsLayout | Templates/DetailsLayout | story a11y | DONE | `backHref`/`backLabel` ("Wstecz"), h2 `title`, `meta`, `actions`, children + `aside` column ≥md |
| MasterDetailLayout | template | templates/MasterDetailLayout | Templates/MasterDetailLayout | yes + play | DONE | `list`/`detail` side by side ≥md; <md one pane by `showDetail`, back button → `onBack` |
| FormLayout | template | templates/FormLayout | Templates/FormLayout | yes + play | DONE | `<form>` labelled by h2 `title`, `onSubmit`, fields, sticky `cancelAction`/`submitAction` bar |
| PageTitle/PageHeader (styles) | template (internal) | templates/PageHeading.styles.ts | via templates | — | DONE | shared h2 heading/actions row; page h1 lives in AppHeader |
| LanguageFlag | atom | atoms/LanguageFlag | Atoms/LanguageFlag | yes | DONE | 11 inline SVG flags, aria-hidden, 3:2 |
