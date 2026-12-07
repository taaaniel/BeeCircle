import { describe, expect, it } from 'vitest';
import { getEffectivePermissions, PERMISSIONS, ROLE_PERMISSIONS, ROLES } from './permissions';

describe('getEffectivePermissions', () => {
  it('denies everything without roles', () => {
    expect(getEffectivePermissions([]).size).toBe(0);
  });

  it('returns the union of all roles', () => {
    const permissions = getEffectivePermissions(['member', 'treasurer', 'chronicler']);
    expect(permissions.has('payments.readOwn')).toBe(true);
    expect(permissions.has('payments.manage')).toBe(true);
    expect(permissions.has('chronicle.manage')).toBe(true);
    expect(permissions.has('roles.manage')).toBe(false);
  });

  it('keeps roles.manage and admin.access for the technical admin only', () => {
    for (const role of ROLES) {
      const isAdmin = role === 'technicalAdmin';
      expect(ROLE_PERMISSIONS[role].includes('roles.manage')).toBe(isAdmin);
      expect(ROLE_PERMISSIONS[role].includes('admin.access')).toBe(isAdmin);
    }
  });

  it('gives a plain member no management permissions', () => {
    const permissions = getEffectivePermissions(['member']);
    expect(PERMISSIONS.filter((p) => permissions.has(p) && p.endsWith('.manage'))).toEqual([]);
    expect(permissions.has('members.read')).toBe(false);
  });
});
