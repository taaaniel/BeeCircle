# BeeCircle product scope (Web MVP first; native mobile deferred)
Web MVP now (responsive desktop/tablet/mobile browser); native Android/iOS later. One app for multiple independent beekeeping associations. Local mock data must be scoped by association; users can switch between assigned associations. App copy in Polish. Prioritize ease for older members.

## Identity and roles
Separate member record from app account (members without phones remain in register). Technical association administrator creates/invites accounts, assigns president and multiple configurable roles, manages access. Super admin manages association setup. Preset roles: president, vice-president, treasurer, deputy treasurer, secretary, minute-taker, chronicler, communications coordinator, events coordinator, audit committee, member. Custom role has explicit permission keys; effective permissions are union within selected association. President is not automatically technical admin. Default deny. Separate member honorary status from authorization. Roles can be combined; no cross-association data leaks in UI/mock repository.

## Association context (core rule)
One user account can belong to **several associations** and hold **different roles in each** (e.g. treasurer in association A, plain member in association B; several roles in one association are allowed too). The **selected association** is the working context: navigation, dashboards, data and effective permissions (union of the user's roles in that association only) all follow it. Switching association switches the whole context; nothing from another association is ever shown or editable. Personal preferences (language, theme) belong to the user, not to an association.

## MVP acceptance by module
- Authentication: mocked sign-in, invitation, association selection, reset screen; explicit demo mode. Member dashboard, board dashboard, technical admin dashboard, treasurer dashboard; permission-aware navigation.
- Members: searchable list, filters, create/edit/archive, member profile, contact details, joining date, membership number, status, bee colony count, history, account invite mock; no hard delete. View personal profile; other members' private data only if authorized.
- Awards: catalogue, custom award, assign date and issuer, details and certificate/photo placeholders; profile history.
- Membership card: association logo, photo, member number, status and join date; QR contains opaque demo reference only, local validation states active/inactive/unknown, offline and last sync display. No claim of official acceptance or real remote verification.
- Messages: inbox, details, read/unread, compose with all members/roles/selected people, confirmation, mock send log, draft and scheduled preview; channel labels in-app/push, clearly simulated. No actual delivery. Email/SMS optional future, no implementation now.
- Protocols: list/filter, draft/edit, date/place, attendees, chair, minute-taker, agenda, notes, resolutions, vote results, tasks, photos/doc attachments mock, submit/approve, locked approved version, revision history. PDF export only if explicitly included in ticket; otherwise labeled mock action.
- Chronicle: timeline, details, gallery, manual historical entries, draft/edit/review/publish, internal/public visibility metadata. Approved protocol → select permissible content/photos → editable draft → remove confidential info → preview → approval/publication. Never auto-publish; retain source protocol ID/version, no private content copied by default.
- Events: calendar/list/detail, create/edit, attendance response and participants; simulated reminders.
- Fees: configurable yearly fee mock, record payments, outstanding/history, member sees own, treasurer sees authorized association; no online payment.
- Documents: categories/list/details/attachments, access levels; demo file preview; no real cloud storage.
- Settings/admin: profile, notification preferences, theme, association logo/settings, access/roles, action history. Role-specific dashboard and navigation.

## Global states
Loading, empty, error, disabled, forbidden, validation, success, offline/demo where applicable. Phone/tablet portrait and landscape, dynamic type, contrast and focus. No live backend. Group orders, marketplace, equipment rental, swarm service, nectar maps, AI features are out of MVP.
