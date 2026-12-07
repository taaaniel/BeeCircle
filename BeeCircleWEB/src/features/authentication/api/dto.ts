import { isRole, type Role } from '../../../shared/permissions';

/** Proposed `GET /api/auth/demo-users` item. */
export interface DemoUserDto {
  id: string;
  name: string;
  description: string;
}

/** Proposed session payload (`POST /api/auth/demo-login`, `GET /api/auth/session`). */
export interface SessionDto {
  user: { id: string; name: string };
  associations: { id: string; name: string; roles: string[] }[];
}

export interface AssociationMembership {
  id: string;
  name: string;
  roles: Role[];
}

export interface Session {
  user: { id: string; name: string };
  associations: AssociationMembership[];
}

/** Unknown role keys from the API are dropped (default deny). */
export function toSession(dto: SessionDto): Session {
  return {
    user: dto.user,
    associations: dto.associations.map((a) => ({ ...a, roles: a.roles.filter(isRole) })),
  };
}
