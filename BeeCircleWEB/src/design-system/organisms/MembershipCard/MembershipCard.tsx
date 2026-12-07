import Typography from '@mui/material/Typography';
import { UserAvatar } from '../../atoms';
import { Logo } from '../../foundations/brand';
import { useMessages } from '../../i18n';

import { MemberStatusBadge, type MemberStatus } from '../../molecules';
import { formatDate } from '../../utils';
import { Brand, CardRoot, Details, Member, Pattern } from './MembershipCard.styles';

export interface MembershipCardProps {
  memberName: string;
  associationName: string;
  memberNumber: string;
  /** ISO 8601 date (`YYYY-MM-DD`). */
  validUntil: string;
  status: MemberStatus;
  avatarSrc?: string;
}

/** Digital membership card; QR code comes with WEB-017. */
export function MembershipCard({
  memberName,
  associationName,
  memberNumber,
  validUntil,
  status,
  avatarSrc,
}: MembershipCardProps) {
  const { t, locale } = useMessages();
  return (
    <CardRoot component="article" aria-label={t.membershipCard.title}>
      <Pattern />
      <Brand>
        <Logo size={32} />
        <Typography variant="body2">{associationName}</Typography>
        <Typography variant="overline">{t.membershipCard.title}</Typography>
      </Brand>
      <Member>
        <UserAvatar name={memberName} src={avatarSrc} size={80} />
        <Details>
          <Typography variant="h3" component="h2">
            {memberName}
          </Typography>
          <Typography variant="body2">{t.membershipCard.memberNumber(memberNumber)}</Typography>
          <Typography variant="body2">
            {t.membershipCard.validUntil}{' '}
            <time dateTime={validUntil}>
              {formatDate(validUntil, locale, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
              })}
            </time>
          </Typography>
          <MemberStatusBadge status={status} />
        </Details>
      </Member>
    </CardRoot>
  );
}
