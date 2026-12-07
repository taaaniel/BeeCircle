import type { AppMessages } from '../../shared/i18n';
import type { Role } from '../../shared/permissions';

/** Comma-separated, translated role names, e.g. "Member, President". */
export const formatRoles = (roles: readonly Role[], names: AppMessages['roles']) =>
  roles.map((role) => names[role]).join(', ');
