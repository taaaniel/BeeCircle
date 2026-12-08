import type { MemberStatus } from '../../../design-system/molecules';

export type { MemberStatus };

export const MEMBER_STATUSES = [
  'active',
  'pending',
  'suspended',
  'archived',
] as const satisfies readonly MemberStatus[];

/** Proposed list item of `GET /api/associations/{aid}/members`. Dates are `YYYY-MM-DD`. */
export interface MemberListItemDto {
  id: string;
  firstName: string;
  lastName: string;
  membershipNumber: string;
  status: MemberStatus;
  joinedOn: string;
  isHonorary: boolean;
  /** `false` = person in the register without an app account. */
  hasAccount: boolean;
}

/** Proposed `GET /api/associations/{aid}/members/{id}`; `null` = no value. */
export interface MemberDto extends MemberListItemDto {
  email: string | null;
  phone: string | null;
  address: string | null;
  beeColonyCount: number | null;
  notes: string | null;
  leftOn: string | null;
  /** Concurrency token; send it back on PUT and archive (409 on mismatch). */
  version: number;
}

/** Body of POST (create) and PUT (full update, plus `version`). */
export interface MemberInputDto {
  firstName: string;
  lastName: string;
  membershipNumber: string;
  joinedOn: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  beeColonyCount: number | null;
  notes: string | null;
}

export interface MemberUpdateDto extends MemberInputDto {
  version: number;
}

export interface MemberListParams {
  search?: string;
  status?: readonly MemberStatus[];
  page: number;
  pageSize: number;
  sort?: string;
}
