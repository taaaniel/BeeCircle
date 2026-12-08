import { useNavigate } from 'react-router-dom';
import { useAppMessages } from '../../../shared/i18n';
import { useCreateMember } from '../api';
import { MemberForm } from '../components/MemberForm';
import { emptyMemberForm, toMemberInput } from '../components/memberFormSchema';
import { memberPaths } from '../paths';

export function MemberCreatePage() {
  const { t } = useAppMessages();
  const navigate = useNavigate();
  const create = useCreateMember();
  return (
    <MemberForm
      title={t.members.form.createTitle}
      defaultValues={emptyMemberForm}
      cancelHref={memberPaths.list}
      onSubmit={async (values) => {
        const member = await create.mutateAsync(toMemberInput(values));
        await navigate(memberPaths.details(member.id));
      }}
    />
  );
}
