import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import { useMessages } from '../../i18n';
import { formatDate, formatFileSize } from '../../utils';
import { Body, FileLabel } from './DocumentCard.styles';

export interface DocumentCardProps {
  name: string;
  /** e.g. "Organisational document". */
  category: string;
  /** e.g. "PDF". */
  fileType: string;
  sizeBytes: number;
  /** ISO 8601 date. */
  addedAt: string;
  /** File URL opened by the "open document" link. */
  href: string;
}

/** Document entry with file details and an open link. */
export function DocumentCard({
  name,
  category,
  fileType,
  sizeBytes,
  addedAt,
  href,
}: DocumentCardProps) {
  const nameId = useId();
  const { t, locale } = useMessages();
  return (
    <Card>
      <Body>
        <FileLabel variant="caption">
          {fileType} · {formatFileSize(sizeBytes, locale)}
        </FileLabel>
        <Typography variant="subtitle1" id={nameId}>
          {name}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {category} · {t.documentCard.added}{' '}
          <time dateTime={addedAt}>
            {formatDate(addedAt, locale, { day: '2-digit', month: '2-digit', year: 'numeric' })}
          </time>
        </Typography>
        <Button
          variant="contained"
          fullWidth
          href={href}
          target="_blank"
          rel="noopener"
          aria-describedby={nameId}
        >
          {t.documentCard.open}
        </Button>
      </Body>
    </Card>
  );
}
