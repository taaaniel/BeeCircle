import { http, HttpResponse } from 'msw';
import { z } from 'zod';
import { MEMBER_STATUSES, type MemberStatus } from '../../features/members/api/dto';
import { API_BASE_URL } from '../../shared/api';
import type { Permission } from '../../shared/permissions';
import { membersRepository, type MemberRepositoryError } from '../repositories/membersRepository';
import { problem, withSimulation } from '../utils';
import { associationAccess } from './auth';

const BASE = `${API_BASE_URL}/associations/:aid/members`;

const optionalText = z
  .string()
  .trim()
  .nullish()
  .transform((value) => value || null);

const memberInputSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required.'),
  lastName: z.string().trim().min(1, 'Last name is required.'),
  membershipNumber: z.string().trim().min(1, 'Membership number is required.'),
  joinedOn: z.iso.date('Joined on must be a date (YYYY-MM-DD).'),
  email: z
    .union([z.literal(''), z.email('Email is invalid.')])
    .nullish()
    .transform((value) => value || null),
  phone: optionalText,
  address: optionalText,
  beeColonyCount: z
    .number()
    .int()
    .min(0, 'Bee colony count must be 0 or more.')
    .nullish()
    .transform((value) => value ?? null),
  notes: optionalText,
});
const versionSchema = z.object({ version: z.number().int() });

type Params = { aid: string; id?: string };

/** 401/404 via `associationAccess`, 403 without the permission in THAT association. */
function authorize(aid: string, permission: Permission) {
  const access = associationAccess(aid);
  if (access.denied) return access.denied;
  if (!access.permissions.has(permission)) {
    return problem(403, { detail: `Permission '${permission}' is required.` });
  }
  return undefined;
}

async function readBody<T>(request: Request, schema: z.ZodType<T>) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (parsed.success) return { ok: true, data: parsed.data } as const;
  const errors: Record<string, string[]> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? 'body');
    errors[key] = [...(errors[key] ?? []), issue.message];
  }
  return {
    ok: false,
    response: problem(400, { title: 'One or more validation errors occurred.', errors }),
  } as const;
}

const memberNotFound = () => problem(404, { detail: 'Member was not found.' });

function repositoryError(error: MemberRepositoryError) {
  switch (error) {
    case 'notFound':
      return memberNotFound();
    case 'duplicateNumber':
      return problem(409, {
        detail: 'Membership number is already used in this association.',
        errors: { membershipNumber: ['Membership number is already used.'] },
      });
    case 'versionConflict':
      return problem(409, { detail: 'The member was changed by someone else. Reload the data.' });
    case 'archived':
      return problem(409, { detail: 'Archived members cannot be changed.' });
  }
}

const isStatus = (value: string): value is MemberStatus =>
  (MEMBER_STATUSES as readonly string[]).includes(value);

export const membersHandlers = [
  http.get<Params>(
    BASE,
    withSimulation(({ request, params }) => {
      const denied = authorize(params.aid, 'members.read');
      if (denied) return denied;
      const query = new URL(request.url).searchParams;
      const toNumber = (key: string) => Number(query.get(key)) || undefined;
      return HttpResponse.json(
        membersRepository.list(params.aid, {
          search: query.get('search') ?? undefined,
          status: query.getAll('status').filter(isStatus),
          page: toNumber('page'),
          pageSize: toNumber('pageSize'),
          sort: query.get('sort') ?? undefined,
        }),
      );
    }),
  ),
  http.get<Params>(
    `${BASE}/:id`,
    withSimulation(({ params }) => {
      const denied = authorize(params.aid, 'members.read');
      if (denied) return denied;
      const member = membersRepository.get(params.aid, params.id ?? '');
      return member ? HttpResponse.json(member) : memberNotFound();
    }),
  ),
  http.post<Params>(
    BASE,
    withSimulation(async ({ request, params }) => {
      const denied = authorize(params.aid, 'members.manage');
      if (denied) return denied;
      const body = await readBody(request, memberInputSchema);
      if (!body.ok) return body.response;
      const result = membersRepository.create(params.aid, body.data);
      if (!result.ok) return repositoryError(result.error);
      return HttpResponse.json(result.value, {
        status: 201,
        headers: {
          Location: `${API_BASE_URL}/associations/${params.aid}/members/${result.value.id}`,
        },
      });
    }),
  ),
  http.put<Params>(
    `${BASE}/:id`,
    withSimulation(async ({ request, params }) => {
      const denied = authorize(params.aid, 'members.manage');
      if (denied) return denied;
      const body = await readBody(request, memberInputSchema.extend(versionSchema.shape));
      if (!body.ok) return body.response;
      const result = membersRepository.update(params.aid, params.id ?? '', body.data);
      return result.ok ? HttpResponse.json(result.value) : repositoryError(result.error);
    }),
  ),
  http.post<Params>(
    `${BASE}/:id/archive`,
    withSimulation(async ({ request, params }) => {
      const denied = authorize(params.aid, 'members.manage');
      if (denied) return denied;
      const body = await readBody(request, versionSchema);
      if (!body.ok) return body.response;
      const result = membersRepository.archive(params.aid, params.id ?? '', body.data.version);
      return result.ok ? HttpResponse.json(result.value) : repositoryError(result.error);
    }),
  ),
];
