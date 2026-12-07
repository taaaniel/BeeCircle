import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { useMessages } from '../../i18n';
import { formatDate } from '../../utils';
import { CardArea, type CardLinkProps } from '../CardArea';
import { Preview, SubjectRow, UnreadDot, VisuallyHidden } from './MessageCard.styles';

export interface MessageCardProps extends CardLinkProps {
  sender: string;
  subject: string;
  preview: string;
  /** ISO 8601 date-time. */
  sentAt: string;
  unread?: boolean;
}

/** Message summary for the inbox; unread is marked by a dot and announced as text. */
export function MessageCard({
  sender,
  subject,
  preview,
  sentAt,
  unread = false,
  ...link
}: MessageCardProps) {
  const { t, locale } = useMessages();
  return (
    <Card>
      <CardArea {...link}>
        <SubjectRow>
          {unread && <UnreadDot aria-hidden />}
          <Typography variant="subtitle1" component="span">
            {unread && <VisuallyHidden>{t.messageCard.unread}</VisuallyHidden>} {subject}
          </Typography>
        </SubjectRow>
        <Typography variant="body2" color="textSecondary">
          {sender} ·{' '}
          <time dateTime={sentAt}>
            {formatDate(sentAt, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
          </time>
        </Typography>
        <Preview variant="body2">{preview}</Preview>
      </CardArea>
    </Card>
  );
}
