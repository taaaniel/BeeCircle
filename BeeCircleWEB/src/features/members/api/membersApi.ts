import { apiClient, type PagedResult } from '../../../shared/api';
import type {
  MemberDto,
  MemberInputDto,
  MemberListItemDto,
  MemberListParams,
  MemberUpdateDto,
} from './dto';

const base = (aid: string) => `/associations/${encodeURIComponent(aid)}/members`;
const one = (aid: string, id: string) => `${base(aid)}/${encodeURIComponent(id)}`;

export const getMembers = (aid: string, params: MemberListParams, signal?: AbortSignal) =>
  apiClient.get<PagedResult<MemberListItemDto>>(base(aid), {
    query: { ...params, search: params.search || undefined },
    signal,
  });

export const getMember = (aid: string, id: string, signal?: AbortSignal) =>
  apiClient.get<MemberDto>(one(aid, id), { signal });

export const createMember = (aid: string, body: MemberInputDto) =>
  apiClient.post<MemberDto>(base(aid), body);

export const updateMember = (aid: string, id: string, body: MemberUpdateDto) =>
  apiClient.put<MemberDto>(one(aid, id), body);

export const archiveMember = (aid: string, id: string, version: number) =>
  apiClient.post<MemberDto>(`${one(aid, id)}/archive`, { version });
