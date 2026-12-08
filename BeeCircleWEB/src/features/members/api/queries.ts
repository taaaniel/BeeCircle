import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../authentication';
import type { MemberInputDto, MemberListParams, MemberUpdateDto } from './dto';
import { archiveMember, createMember, getMember, getMembers, updateMember } from './membersApi';

/** Keys start with the association id, so switching association never reuses cached data. */
export const membersKeys = {
  all: (aid: string) => ['members', aid] as const,
  list: (aid: string, params: MemberListParams) => ['members', aid, 'list', params] as const,
  detail: (aid: string, id: string) => ['members', aid, 'detail', id] as const,
};

/** Selected association id (member routes are rendered only inside RequireAssociation). */
function useAssociationId(): string {
  const { association } = useAuth();
  if (!association) throw new Error('Members require a selected association.');
  return association.id;
}

export function useMembers(params: MemberListParams) {
  const aid = useAssociationId();
  return useQuery({
    queryKey: membersKeys.list(aid, params),
    queryFn: ({ signal }) => getMembers(aid, params, signal),
    placeholderData: keepPreviousData,
  });
}

export function useMember(id: string) {
  const aid = useAssociationId();
  return useQuery({
    queryKey: membersKeys.detail(aid, id),
    queryFn: ({ signal }) => getMember(aid, id, signal),
  });
}

function useInvalidateMembers() {
  const aid = useAssociationId();
  const queryClient = useQueryClient();
  return {
    aid,
    invalidate: () => queryClient.invalidateQueries({ queryKey: membersKeys.all(aid) }),
  };
}

export function useCreateMember() {
  const { aid, invalidate } = useInvalidateMembers();
  return useMutation({
    mutationFn: (body: MemberInputDto) => createMember(aid, body),
    onSuccess: invalidate,
  });
}

export function useUpdateMember(id: string) {
  const { aid, invalidate } = useInvalidateMembers();
  return useMutation({
    mutationFn: (body: MemberUpdateDto) => updateMember(aid, id, body),
    onSuccess: invalidate,
  });
}

export function useArchiveMember(id: string) {
  const { aid, invalidate } = useInvalidateMembers();
  return useMutation({
    mutationFn: (version: number) => archiveMember(aid, id, version),
    onSuccess: invalidate,
  });
}
