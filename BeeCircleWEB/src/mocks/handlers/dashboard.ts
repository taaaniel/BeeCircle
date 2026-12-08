import { http, HttpResponse } from 'msw';
import type { DashboardDto, TreasurerSummaryDto } from '../../features/dashboard/api/dto';
import type { MemberStatus } from '../../features/members/api/dto';
import { API_BASE_URL } from '../../shared/api';
import type { Permission } from '../../shared/permissions';
import { ASSOCIATIONS, DEMO_USERS } from '../fixtures/auth';
import {
  ANNUAL_FEE_GROSZ,
  dashboardEvents,
  dashboardMessages,
  feeDueOn,
  PROTOCOLS_AWAITING_APPROVAL,
  UNPAID_MEMBER_IDS,
} from '../fixtures/dashboard';
import { membersRepository } from '../repositories/membersRepository';
import { withSimulation } from '../utils';
import { associationAccess } from './auth';

const LIMIT = 3;
const UNPAID_LIMIT = 5;

/** Whole register (max page) of the association, optionally filtered by status. */
const register = (aid: string, status?: MemberStatus) =>
  membersRepository.list(aid, { status: status && [status], pageSize: 100 });

function treasurerSummary(aid: string, year: number): TreasurerSummaryDto {
  const unpaidIds = UNPAID_MEMBER_IDS[aid] ?? [];
  const active = register(aid, 'active').items;
  const unpaid = active.filter((member) => unpaidIds.includes(member.id));
  return {
    year,
    paidCount: active.length - unpaid.length,
    unpaidCount: unpaid.length,
    amountDueGrosz: unpaid.length * ANNUAL_FEE_GROSZ,
    unpaidMembers: unpaid.slice(0, UNPAID_LIMIT).map((member) => ({
      memberId: member.id,
      name: `${member.firstName} ${member.lastName}`,
      membershipNumber: member.membershipNumber,
      amountDueGrosz: ANNUAL_FEE_GROSZ,
    })),
  };
}

/** Summary filtered by the permissions the session has in `aid` (server-side, like the backend). */
function buildDashboard(aid: string, userName: string, can: (p: Permission) => boolean) {
  const now = new Date();
  const year = now.getFullYear();
  const me = register(aid).items.find(
    (member) => `${member.firstName} ${member.lastName}` === userName,
  );
  const dashboard: DashboardDto = {
    personal: {
      membership: me
        ? { membershipNumber: me.membershipNumber, status: me.status, validUntil: `${year}-12-31` }
        : null,
      ownFee:
        me && can('payments.readOwn')
          ? {
              year,
              amountGrosz: ANNUAL_FEE_GROSZ,
              paid: !(UNPAID_MEMBER_IDS[aid] ?? []).includes(me.id),
              dueOn: feeDueOn(year),
            }
          : null,
      upcomingEvents: can('events.read')
        ? dashboardEvents(aid, now)
            .filter((event) => new Date(event.startsAt) >= now)
            .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
            .slice(0, LIMIT)
        : null,
      latestMessages: can('messages.read')
        ? dashboardMessages(aid, now)
            .sort((a, b) => b.sentAt.localeCompare(a.sentAt))
            .slice(0, LIMIT)
        : null,
    },
    board:
      can('members.manage') || can('protocols.approve') || can('messages.send')
        ? {
            activeMembers: can('members.read') ? register(aid, 'active').totalCount : null,
            pendingMembers: can('members.read') ? register(aid, 'pending').totalCount : null,
            protocolsAwaitingApproval: can('protocols.approve')
              ? (PROTOCOLS_AWAITING_APPROVAL[aid] ?? 0)
              : null,
          }
        : null,
    treasurer: can('payments.manage') ? treasurerSummary(aid, year) : null,
    admin:
      can('admin.access') || can('roles.manage')
        ? {
            usersCount: DEMO_USERS.filter((user) =>
              user.memberships.some((m) => m.associationId === aid),
            ).length,
            associationsCount: Object.keys(ASSOCIATIONS).length,
          }
        : null,
  };
  return dashboard;
}

export const dashboardHandlers = [
  http.get<{ aid: string }>(
    `${API_BASE_URL}/associations/:aid/dashboard`,
    withSimulation(({ params }) => {
      const access = associationAccess(params.aid);
      if (access.denied) return access.denied;
      const can = (permission: Permission) => access.permissions.has(permission);
      return HttpResponse.json(buildDashboard(params.aid, access.user.name, can));
    }),
  ),
];
