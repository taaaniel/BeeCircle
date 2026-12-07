import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { StatusChip, type StatusTone } from '../../atoms';
import { useMessages } from '../../i18n';
import { formatDate } from '../../utils';
import { CardArea, type CardLinkProps } from '../CardArea';
import { ChipRow } from './ProtocolCard.styles';

export type ProtocolStatus = 'draft' | 'submitted' | 'approved' | 'locked';

const tones: Record<ProtocolStatus, StatusTone> = {
  draft: 'neutral',
  submitted: 'warning',
  approved: 'success',
  locked: 'neutral',
};

export interface ProtocolCardProps extends CardLinkProps {
  title: string;
  /** e.g. "Board meeting". */
  meetingName: string;
  /** ISO 8601 date. */
  meetingDate: string;
  status: ProtocolStatus;
}

/** Meeting protocol summary with its workflow status. */
export function ProtocolCard({
  title,
  meetingName,
  meetingDate,
  status,
  ...link
}: ProtocolCardProps) {
  const { t, locale } = useMessages();
  return (
    <Card>
      <CardArea {...link}>
        <Typography variant="subtitle1">{title}</Typography>
        <Typography variant="body2" color="textSecondary">
          {meetingName} ·{' '}
          <time dateTime={meetingDate}>
            {formatDate(meetingDate, locale, { day: '2-digit', month: '2-digit', year: 'numeric' })}
          </time>
        </Typography>
        <ChipRow>
          <StatusChip label={t.protocolStatus[status]} tone={tones[status]} />
        </ChipRow>
      </CardArea>
    </Card>
  );
}
