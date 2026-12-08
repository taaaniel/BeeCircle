import type {
  MemberDto,
  MemberInputDto,
  MemberListItemDto,
  MemberStatus,
} from '../../features/members/api/dto';
import type { PagedResult } from '../../shared/api';
import { MEMBER_FIXTURES } from '../fixtures/members';

export type MemberRepositoryError = 'notFound' | 'duplicateNumber' | 'versionConflict' | 'archived';
export type RepositoryResult<T> =
  { ok: true; value: T } | { ok: false; error: MemberRepositoryError };

export interface MemberQuery {
  search?: string;
  status?: readonly MemberStatus[];
  page?: number;
  pageSize?: number;
  sort?: string;
}

const SORT_FIELDS = ['lastName', 'joinedOn', 'membershipNumber'] as const;
type SortField = (typeof SORT_FIELDS)[number];
const isSortField = (value: string): value is SortField =>
  (SORT_FIELDS as readonly string[]).includes(value);

const fail = (error: MemberRepositoryError) => ({ ok: false, error }) as const;
const normalize = (value: string) => value.trim().toLocaleLowerCase('pl');
const today = () => new Date().toISOString().slice(0, 10);

const toListItem = ({
  id,
  firstName,
  lastName,
  membershipNumber,
  status,
  joinedOn,
  isHonorary,
  hasAccount,
}: MemberDto): MemberListItemDto => ({
  id,
  firstName,
  lastName,
  membershipNumber,
  status,
  joinedOn,
  isHonorary,
  hasAccount,
});

let data = new Map<string, MemberDto[]>();
let nextId = 1;

/** Restores the fixtures (call in tests to isolate them). */
export function resetMembersRepository() {
  data = new Map(
    Object.entries(MEMBER_FIXTURES).map(([aid, members]) => [
      aid,
      members.map((member) => ({ ...member })),
    ]),
  );
  nextId = 1;
}
resetMembersRepository();

const membersOf = (aid: string) => data.get(aid) ?? [];
const find = (aid: string, id: string) => membersOf(aid).find((member) => member.id === id);
const numberTaken = (aid: string, number: string, exceptId?: string) =>
  membersOf(aid).some(
    (member) => member.id !== exceptId && normalize(member.membershipNumber) === normalize(number),
  );

/**
 * In-memory members register scoped by association: every call takes the association id and never
 * sees another association's data (unknown association = empty, unknown member = notFound).
 */
export const membersRepository = {
  list(aid: string, query: MemberQuery = {}): PagedResult<MemberListItemDto> {
    const page = Math.max(1, Math.floor(query.page ?? 1));
    const pageSize = Math.min(100, Math.max(1, Math.floor(query.pageSize ?? 20)));
    const search = normalize(query.search ?? '');
    const descending = query.sort?.startsWith('-') ?? false;
    const rawField = query.sort?.replace(/^-/, '') ?? '';
    const field: SortField = isSortField(rawField) ? rawField : 'lastName';

    const filtered = membersOf(aid)
      .filter((member) => !query.status?.length || query.status.includes(member.status))
      .filter(
        (member) =>
          !search ||
          [`${member.firstName} ${member.lastName}`, member.membershipNumber, member.email ?? '']
            .map(normalize)
            .some((text) => text.includes(search)),
      )
      .sort(
        (a, b) =>
          (descending ? -1 : 1) * a[field].localeCompare(b[field], 'pl') ||
          a.firstName.localeCompare(b.firstName, 'pl') ||
          a.id.localeCompare(b.id),
      );

    return {
      items: filtered.slice((page - 1) * pageSize, page * pageSize).map(toListItem),
      page,
      pageSize,
      totalCount: filtered.length,
    };
  },

  get(aid: string, id: string): MemberDto | undefined {
    const member = find(aid, id);
    return member && { ...member };
  },

  create(aid: string, input: MemberInputDto): RepositoryResult<MemberDto> {
    if (numberTaken(aid, input.membershipNumber)) return fail('duplicateNumber');
    const member: MemberDto = {
      ...input,
      id: `m-new-${nextId++}`,
      status: 'active',
      isHonorary: false,
      hasAccount: false,
      leftOn: null,
      version: 1,
    };
    data.set(aid, [...membersOf(aid), member]);
    return { ok: true, value: { ...member } };
  },

  update(
    aid: string,
    id: string,
    input: MemberInputDto & { version: number },
  ): RepositoryResult<MemberDto> {
    const member = find(aid, id);
    if (!member) return fail('notFound');
    if (member.version !== input.version) return fail('versionConflict');
    if (member.status === 'archived') return fail('archived');
    if (numberTaken(aid, input.membershipNumber, id)) return fail('duplicateNumber');
    Object.assign(member, input, { version: member.version + 1 });
    return { ok: true, value: { ...member } };
  },

  archive(aid: string, id: string, version: number): RepositoryResult<MemberDto> {
    const member = find(aid, id);
    if (!member) return fail('notFound');
    if (member.version !== version) return fail('versionConflict');
    if (member.status === 'archived') return fail('archived');
    Object.assign(member, { status: 'archived', leftOn: today(), version: member.version + 1 });
    return { ok: true, value: { ...member } };
  },
};
