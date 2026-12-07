import { StatusChip, type StatusTone } from '../../atoms';
import { useMessages } from '../../i18n';

export type MemberStatus = 'active' | 'pending' | 'suspended' | 'archived';

const tones: Record<MemberStatus, StatusTone> = {
  active: 'success',
  pending: 'warning',
  suspended: 'error',
  archived: 'neutral',
};

export interface MemberStatusBadgeProps {
  status: MemberStatus;
}

/** Membership status pill with a localized label. */
export function MemberStatusBadge({ status }: MemberStatusBadgeProps) {
  const { t } = useMessages();
  return <StatusChip label={t.memberStatus[status]} tone={tones[status]} />;
}
