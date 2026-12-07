import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import { StatusChip } from '../../atoms';
import { useMessages } from '../../i18n';
import { formatDate } from '../../utils';
import { Body, DateLabel } from './EventCard.styles';

export interface EventCardProps {
  title: string;
  /** ISO 8601 date-time. */
  startsAt: string;
  place: string;
  /** Shows the "attendance confirmed" status instead of the action. */
  attendanceConfirmed?: boolean;
  /** Shows the "confirm attendance" action while attendance is not confirmed. */
  onConfirmAttendance?: () => void;
}

/** Upcoming event: date, title, time and place, optional attendance status/action. */
export function EventCard({
  title,
  startsAt,
  place,
  attendanceConfirmed = false,
  onConfirmAttendance,
}: EventCardProps) {
  const titleId = useId();
  const { t, locale } = useMessages();
  return (
    <Card>
      <Body>
        <DateLabel variant="caption">
          <time dateTime={startsAt}>
            {formatDate(startsAt, locale, { day: 'numeric', month: 'short' })}
          </time>
        </DateLabel>
        <Typography variant="subtitle1" id={titleId}>
          {title}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {formatDate(startsAt, locale, { hour: '2-digit', minute: '2-digit' })} · {place}
        </Typography>
        {attendanceConfirmed ? (
          <StatusChip label={t.eventCard.attendanceConfirmed} tone="success" />
        ) : (
          onConfirmAttendance && (
            <Button
              variant="contained"
              fullWidth
              onClick={onConfirmAttendance}
              aria-describedby={titleId}
            >
              {t.eventCard.confirmAttendance}
            </Button>
          )
        )}
      </Body>
    </Card>
  );
}
