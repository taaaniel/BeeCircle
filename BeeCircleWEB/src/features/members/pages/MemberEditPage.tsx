import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAppMessages } from '../../../shared/i18n';
import { useMember, useUpdateMember } from '../api';
import { MemberForm } from '../components/MemberForm';
import { MemberLoadState } from '../components/MemberLoadState';
import { toMemberFormValues, toMemberInput } from '../components/memberFormSchema';
import { memberPaths } from '../paths';

export function MemberEditPage() {
  const { memberId = '' } = useParams();
  const { t } = useAppMessages();
  const navigate = useNavigate();
  const query = useMember(memberId);
  const update = useUpdateMember(memberId);
  const member = query.data;

  if (!member) return <MemberLoadState error={query.error} onRetry={() => void query.refetch()} />;
  // Archived members are read-only (the API answers 409): back to the details.
  if (member.status === 'archived') return <Navigate to={memberPaths.details(member.id)} replace />;

  return (
    <MemberForm
      key={member.id}
      title={t.members.form.editTitle}
      defaultValues={toMemberFormValues(member)}
      cancelHref={memberPaths.details(member.id)}
      onSubmit={async (values) => {
        await update.mutateAsync({
          ...toMemberInput(values, member.beeColonyCount),
          version: member.version,
        });
        await navigate(memberPaths.details(member.id));
      }}
    />
  );
}
