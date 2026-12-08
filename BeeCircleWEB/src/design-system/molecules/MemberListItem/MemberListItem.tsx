import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { UserAvatar } from '../../atoms';
import { MemberRoleBadge } from '../MemberRoleBadge';
import { MemberStatusBadge, type MemberStatus } from '../MemberStatusBadge';
import { Badges, Details, Row } from './MemberListItem.styles';

export interface MemberListItemProps {
  name: string;
  avatarSrc?: string;
  /** Role name; omitted = no role badge. */
  role?: string;
  /** Secondary line, e.g. membership number. */
  description?: string;
  status: MemberStatus;
  /** Trailing control, e.g. an IconButton with a menu. */
  action?: ReactNode;
}

/** Member row: avatar, name, optional description, role and status badges, optional action. */
export function MemberListItem({
  name,
  avatarSrc,
  role,
  description,
  status,
  action,
}: MemberListItemProps) {
  return (
    <Row>
      <UserAvatar name={name} src={avatarSrc} />
      <Details>
        <Typography variant="subtitle1" noWrap>
          {name}
        </Typography>
        {description && (
          <Typography variant="body2" color="textSecondary">
            {description}
          </Typography>
        )}
        <Badges>
          {role && <MemberRoleBadge role={role} />}
          <MemberStatusBadge status={status} />
        </Badges>
      </Details>
      {action}
    </Row>
  );
}
