import { beforeEach, describe, expect, it } from 'vitest';
import type { DashboardDto } from '../../features/dashboard/api';
import { apiClient } from '../../shared/api';
import { ASSOCIATIONS } from '../fixtures/auth';
import { resetMembersRepository } from '../repositories/membersRepository';
import { MOCK_SESSION_KEY } from './auth';

const NEKTAR = ASSOCIATIONS.nektar.id;
const LIPOWY = ASSOCIATIONS.lipowy.id;

function dashboardAs(userId: string, aid: string) {
  sessionStorage.setItem(MOCK_SESSION_KEY, userId);
  return apiClient.get<DashboardDto>(`/associations/${aid}/dashboard`);
}

beforeEach(() => resetMembersRepository());

describe('GET /associations/{aid}/dashboard', () => {
  it('returns only the personal section to a plain member', async () => {
    const data = await dashboardAs('user-member', NEKTAR);
    expect(data.personal.membership).toMatchObject({ membershipNumber: 'N-001', status: 'active' });
    expect(data.personal.ownFee).toMatchObject({ amountGrosz: 15000, paid: false });
    expect(data.personal.upcomingEvents).toHaveLength(3);
    expect(data).toMatchObject({ board: null, treasurer: null, admin: null });
  });

  it('filters sections by the permissions in the requested association', async () => {
    const nektar = await dashboardAs('user-treasurer', NEKTAR);
    expect(nektar.board).toBeNull();
    expect(nektar.treasurer).toMatchObject({
      paidCount: 14,
      unpaidCount: 4,
      amountDueGrosz: 60000,
    });

    const lipowy = await dashboardAs('user-treasurer', LIPOWY);
    expect(lipowy.treasurer).toBeNull();
    expect(lipowy.board).toEqual({
      activeMembers: 7,
      pendingMembers: 1,
      protocolsAwaitingApproval: null,
    });
  });

  it('counts members from the members repository and adds admin data', async () => {
    const board = await dashboardAs('user-board', NEKTAR);
    expect(board.board).toEqual({
      activeMembers: 18,
      pendingMembers: 3,
      protocolsAwaitingApproval: 2,
    });
    const admin = await dashboardAs('user-admin', NEKTAR);
    expect(admin.admin).toEqual({ usersCount: 4, associationsCount: 2 });
  });

  it('answers 401 without a session and 404 outside the user associations', async () => {
    sessionStorage.removeItem(MOCK_SESSION_KEY);
    await expect(apiClient.get(`/associations/${NEKTAR}/dashboard`)).rejects.toMatchObject({
      status: 401,
    });
    await expect(dashboardAs('user-member', LIPOWY)).rejects.toMatchObject({ status: 404 });
  });
});
