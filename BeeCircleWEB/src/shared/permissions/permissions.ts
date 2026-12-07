/**
 * Permission keys and preset roles. Frontend RBAC only hides UI — it is NOT a security boundary;
 * the backend must authorize every request on its own.
 */
export const PERMISSIONS = [
  'members.read',
  'members.manage',
  'messages.read',
  'messages.send',
  'protocols.read',
  'protocols.manage',
  'protocols.approve',
  'chronicle.read',
  'chronicle.manage',
  'events.read',
  'events.manage',
  'payments.readOwn',
  'payments.manage',
  'documents.read',
  'documents.manage',
  'awards.read',
  'awards.manage',
  'roles.manage',
  'settings.association',
  'admin.access',
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const ROLES = [
  'president',
  'vicePresident',
  'treasurer',
  'deputyTreasurer',
  'secretary',
  'minuteTaker',
  'chronicler',
  'communicationsCoordinator',
  'eventsCoordinator',
  'auditCommittee',
  'member',
  'technicalAdmin',
] as const;

export type Role = (typeof ROLES)[number];

export function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}

/** What every member of an association may see. */
const MEMBER: readonly Permission[] = [
  'messages.read',
  'protocols.read',
  'chronicle.read',
  'events.read',
  'payments.readOwn',
  'documents.read',
  'awards.read',
];

/** Preset roles (docs/PRODUCT.md). The president is not automatically a technical admin. */
export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  member: MEMBER,
  president: [
    ...MEMBER,
    'members.read',
    'members.manage',
    'messages.send',
    'protocols.approve',
    'events.manage',
    'documents.manage',
    'awards.manage',
    'settings.association',
  ],
  vicePresident: [...MEMBER, 'members.read', 'messages.send', 'protocols.approve', 'events.manage'],
  treasurer: [...MEMBER, 'members.read', 'payments.manage'],
  deputyTreasurer: [...MEMBER, 'members.read', 'payments.manage'],
  secretary: [
    ...MEMBER,
    'members.read',
    'members.manage',
    'messages.send',
    'protocols.manage',
    'documents.manage',
  ],
  minuteTaker: [...MEMBER, 'protocols.manage'],
  chronicler: [...MEMBER, 'chronicle.manage'],
  communicationsCoordinator: [...MEMBER, 'messages.send'],
  eventsCoordinator: [...MEMBER, 'messages.send', 'events.manage'],
  auditCommittee: [...MEMBER, 'members.read'],
  technicalAdmin: [
    'admin.access',
    'roles.manage',
    'settings.association',
    'members.read',
    'members.manage',
  ],
};

/** Union of the given roles' permissions (roles of ONE association); no roles → nothing (default deny). */
export function getEffectivePermissions(roles: readonly Role[]): ReadonlySet<Permission> {
  return new Set(roles.flatMap((role) => ROLE_PERMISSIONS[role]));
}
