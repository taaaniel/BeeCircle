import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ConfirmDialog,
  MemberRoleBadge,
  MemberStatusBadge,
} from '../../../design-system/molecules';
import { DetailsLayout } from '../../../design-system/templates';
import { formatDate } from '../../../design-system/utils';
import { useAppMessages } from '../../../shared/i18n';
import { usePermissions } from '../../../shared/permissions';
import { useArchiveMember, useMember } from '../api';
import { MemberLoadState } from '../components/MemberLoadState';
import { Actions, Content, DetailsCard } from '../components/members.styles';
import { memberPaths } from '../paths';

export function MemberDetailsPage() {
  const { memberId = '' } = useParams();
  const { t, locale } = useAppMessages();
  const d = t.members.details;
  const { can } = usePermissions();
  const query = useMember(memberId);
  const archive = useArchiveMember(memberId);
  const [confirming, setConfirming] = useState(false);
  const member = query.data;

  if (!member) return <MemberLoadState error={query.error} onRetry={() => void query.refetch()} />;

  const name = `${member.firstName} ${member.lastName}`;
  const date = (iso: string) => formatDate(iso, locale, { dateStyle: 'long' });
  const editable = can('members.manage') && member.status !== 'archived';
  const rows: [string, string | null][] = [
    [d.membershipNumber, member.membershipNumber],
    [d.joinedOn, date(member.joinedOn)],
    ...(member.leftOn ? [[d.leftOn, date(member.leftOn)] as [string, string]] : []),
    [d.account, member.hasAccount ? d.hasAccount : t.members.noAccount],
    [d.email, member.email],
    [d.phone, member.phone],
    [d.address, member.address],
    [d.beeColonyCount, member.beeColonyCount === null ? null : String(member.beeColonyCount)],
    [d.notes, member.notes],
  ];

  return (
    <DetailsLayout
      title={name}
      backHref={memberPaths.list}
      backLabel={d.back}
      meta={
        <>
          <MemberStatusBadge status={member.status} />
          {member.isHonorary && <MemberRoleBadge role={t.members.honorary} />}
        </>
      }
      actions={
        editable ? (
          <Actions>
            <Button variant="contained" href={memberPaths.edit(member.id)}>
              {d.edit}
            </Button>
            <Button variant="outlined" color="error" onClick={() => setConfirming(true)}>
              {d.archive}
            </Button>
          </Actions>
        ) : undefined
      }
    >
      <Content>
        {member.status === 'archived' && <Alert severity="info">{d.archivedInfo}</Alert>}
        {!member.hasAccount && <Alert severity="warning">{d.noAccountHint}</Alert>}
        {archive.isError && <Alert severity="error">{d.archiveFailed}</Alert>}
        <DetailsCard>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value ?? d.none}</dd>
            </div>
          ))}
        </DetailsCard>
      </Content>
      <ConfirmDialog
        open={confirming}
        title={d.archiveTitle}
        description={d.archiveDescription(name)}
        confirmLabel={d.archiveConfirm}
        destructive
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          archive.mutate(member.version);
        }}
      />
    </DetailsLayout>
  );
}
