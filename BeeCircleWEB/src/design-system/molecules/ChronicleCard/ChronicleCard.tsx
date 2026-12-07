import Typography from '@mui/material/Typography';
import { useMessages } from '../../i18n';
import { formatDate } from '../../utils';
import { CardArea, type CardLinkProps } from '../CardArea';
import { Cover, SurfaceCard } from './ChronicleCard.styles';

export interface ChronicleCardProps extends CardLinkProps {
  title: string;
  /** ISO 8601 date. */
  date: string;
  excerpt: string;
  cover?: { src: string; alt: string };
}

/** Chronicle entry teaser with optional cover photo. */
export function ChronicleCard({ title, date, excerpt, cover, ...link }: ChronicleCardProps) {
  const { locale } = useMessages();
  return (
    <SurfaceCard>
      <CardArea {...link}>
        {cover && <Cover src={cover.src} alt={cover.alt} />}
        <Typography variant="subtitle1">{title}</Typography>
        <Typography variant="body2">{excerpt}</Typography>
        <Typography variant="caption">
          <time dateTime={date}>
            {formatDate(date, locale, { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </Typography>
      </CardArea>
    </SurfaceCard>
  );
}
