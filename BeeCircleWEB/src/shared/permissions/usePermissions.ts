import { use } from 'react';
import { PermissionsContext } from './PermissionsContext';
import type { Permission } from './permissions';

/** `can(permission)` for the nearest PermissionsContext. Never check role names in components. */
export function usePermissions() {
  const permissions = use(PermissionsContext);
  return { can: (permission: Permission) => permissions.has(permission) };
}
