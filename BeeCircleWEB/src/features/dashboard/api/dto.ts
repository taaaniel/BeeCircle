import type { MemberStatus } from '../../../design-system/molecules';

/**
 * Proposed `GET /api/associations/{aid}/dashboard`. The server includes a section only when the
 * session has its permissions in `{aid}` (`null` otherwise). Money in integer grosz, dates ISO.
 */
export interface DashboardDto {
  personal: PersonalSummaryDto;
  /** `members.manage` | `protocols.approve` | `messages.send`. */
  board: BoardSummaryDto | null;
  /** `payments.manage`. */
  treasurer: TreasurerSummaryDto | null;
  /** `admin.access` | `roles.manage`. */
  admin: AdminSummaryDto | null;
}

export interface PersonalSummaryDto {
  /** Own entry in the register; `null` = account not linked to a member. */
  membership: { membershipNumber: string; status: MemberStatus; validUntil: string } | null;
  /** `payments.readOwn`. */
  ownFee: OwnFeeDto | null;
  /** `events.read`; next few events, soonest first. */
  upcomingEvents: DashboardEventDto[] | null;
  /** `messages.read`; newest first. */
  latestMessages: DashboardMessageDto[] | null;
}

export interface OwnFeeDto {
  year: number;
  amountGrosz: number;
  paid: boolean;
  /** `YYYY-MM-DD`. */
  dueOn: string;
}

export interface DashboardEventDto {
  id: string;
  title: string;
  /** ISO 8601 date-time. */
  startsAt: string;
  location: string;
}

export interface DashboardMessageDto {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  /** ISO 8601 date-time. */
  sentAt: string;
  unread: boolean;
}

export interface BoardSummaryDto {
  /** `members.read`; otherwise `null`. */
  activeMembers: number | null;
  pendingMembers: number | null;
  /** `protocols.approve`; otherwise `null`. */
  protocolsAwaitingApproval: number | null;
}

export interface TreasurerSummaryDto {
  year: number;
  paidCount: number;
  unpaidCount: number;
  amountDueGrosz: number;
  /** A few active members with an unpaid fee of `year`. */
  unpaidMembers: UnpaidMemberDto[];
}

export interface UnpaidMemberDto {
  memberId: string;
  name: string;
  membershipNumber: string;
  amountDueGrosz: number;
}

export interface AdminSummaryDto {
  /** Accounts with a membership in `{aid}`. */
  usersCount: number;
  associationsCount: number;
}
