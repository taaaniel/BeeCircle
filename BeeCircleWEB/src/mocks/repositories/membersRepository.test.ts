import { beforeEach, describe, expect, it } from 'vitest';
import { ASSOCIATIONS } from '../fixtures/auth';
import { membersRepository as repo, resetMembersRepository } from './membersRepository';

const A = ASSOCIATIONS.nektar.id;
const B = ASSOCIATIONS.lipowy.id;
const input = {
  firstName: 'Ewa',
  lastName: 'Testowa',
  membershipNumber: 'N-900',
  joinedOn: '2026-01-01',
  email: null,
  phone: null,
  address: null,
  beeColonyCount: 3,
  notes: null,
};

beforeEach(() => resetMembersRepository());

describe('membersRepository', () => {
  it('pages with a stable order and clamps page size', () => {
    const first = repo.list(A, { page: 1, pageSize: 10 });
    expect(first).toMatchObject({ page: 1, pageSize: 10, totalCount: 25 });
    expect(first.items).toHaveLength(10);
    expect(repo.list(A, { page: 3, pageSize: 10 }).items).toHaveLength(5);
    expect(repo.list(A, { pageSize: 1000 }).pageSize).toBe(100);
    const names = repo.list(A, { pageSize: 100 }).items.map((m) => m.lastName);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'pl')));
  });

  it('filters by search (name, number) and status; supports descending sort', () => {
    expect(repo.list(A, { search: ' KOWAL ' }).items.map((m) => m.lastName)).toEqual(['Kowalski']);
    expect(repo.list(A, { search: 'n-003' }).items.map((m) => m.lastName)).toEqual(['Wiśniewska']);
    expect(repo.list(A, { status: ['suspended'] }).totalCount).toBe(2);
    expect(repo.list(A, { status: ['pending', 'archived'] }).totalCount).toBe(5);
    expect(repo.list(A, { sort: '-joinedOn', pageSize: 1 }).items[0].joinedOn).toBe('2026-12-01');
  });

  it('keeps associations apart', () => {
    expect(repo.list(B).totalCount).toBe(10);
    expect(repo.list('assoc-unknown').totalCount).toBe(0);
    expect(repo.get(B, 'm-nektar-1')).toBeUndefined();
    expect(repo.update(B, 'm-nektar-1', { ...input, version: 1 })).toEqual({
      ok: false,
      error: 'notFound',
    });
    expect(repo.archive(B, 'm-nektar-1', 1)).toEqual({ ok: false, error: 'notFound' });
    // The same number may exist in another association.
    expect(repo.create(B, { ...input, membershipNumber: 'N-001' }).ok).toBe(true);
  });

  it('creates members and rejects duplicate numbers (case-insensitive)', () => {
    const created = repo.create(A, input);
    expect(created).toMatchObject({ ok: true, value: { status: 'active', version: 1 } });
    expect(repo.list(A).totalCount).toBe(26);
    expect(repo.create(A, { ...input, membershipNumber: ' n-001 ' })).toEqual({
      ok: false,
      error: 'duplicateNumber',
    });
  });

  it('updates with optimistic concurrency', () => {
    const updated = repo.update(A, 'm-nektar-1', { ...input, version: 1 });
    expect(updated).toMatchObject({ ok: true, value: { firstName: 'Ewa', version: 2 } });
    expect(repo.update(A, 'm-nektar-1', { ...input, version: 1 })).toEqual({
      ok: false,
      error: 'versionConflict',
    });
    expect(
      repo.update(A, 'm-nektar-2', { ...input, membershipNumber: 'N-003', version: 1 }),
    ).toEqual({ ok: false, error: 'duplicateNumber' });
  });

  it('archives once; archived members are read-only', () => {
    const archived = repo.archive(A, 'm-nektar-2', 1);
    expect(archived).toMatchObject({ ok: true, value: { status: 'archived', version: 2 } });
    expect(archived.ok && archived.value.leftOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(repo.archive(A, 'm-nektar-2', 2)).toEqual({ ok: false, error: 'archived' });
    expect(repo.update(A, 'm-nektar-2', { ...input, version: 2 })).toEqual({
      ok: false,
      error: 'archived',
    });
  });

  it('reset restores the fixtures', () => {
    repo.create(A, input);
    resetMembersRepository();
    expect(repo.list(A).totalCount).toBe(25);
  });
});
