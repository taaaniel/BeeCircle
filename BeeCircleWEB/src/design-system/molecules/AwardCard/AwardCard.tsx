import MilitaryTechOutlined from '@mui/icons-material/MilitaryTechOutlined';
import Typography from '@mui/material/Typography';
import { useMessages } from '../../i18n';
import { formatDate } from '../../utils';
import { Medal, SurfaceCard } from './AwardCard.styles';

export interface AwardCardProps {
  name: string;
  description: string;
  /** ISO 8601 date. */
  awardedAt: string;
  /** Recipient; omit on the member's own profile. */
  memberName?: string;
}

/** Award or distinction granted to a member. */
export function AwardCard({ name, description, awardedAt, memberName }: AwardCardProps) {
  const { t, locale } = useMessages();
  return (
    <SurfaceCard>
      <Medal aria-hidden>
        <MilitaryTechOutlined />
      </Medal>
      <Typography variant="h3" component="p">
        {name}
      </Typography>
      <Typography variant="body2">{description}</Typography>
      <Typography variant="caption">
        {t.awardCard.awarded}{' '}
        <time dateTime={awardedAt}>
          {formatDate(awardedAt, locale, { day: 'numeric', month: 'long', year: 'numeric' })}
        </time>
        {memberName && ` · ${memberName}`}
      </Typography>
    </SurfaceCard>
  );
}
