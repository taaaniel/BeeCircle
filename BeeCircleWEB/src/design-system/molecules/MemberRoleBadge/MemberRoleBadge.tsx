import { StatusChip } from '../../atoms';

export interface MemberRoleBadgeProps {
  /** Role name as configured by the circle, e.g. "Chair". */
  role: string;
}

/** Member role pill. */
export function MemberRoleBadge({ role }: MemberRoleBadgeProps) {
  return <StatusChip label={role} tone="neutral" />;
}
