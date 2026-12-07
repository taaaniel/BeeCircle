import Typography from '@mui/material/Typography';
import type { ReactElement } from 'react';
import { IconTile, StatCard, Texts } from './StatisticCard.styles';

export interface StatisticCardProps {
  label: string;
  value: string | number;
  icon?: ReactElement;
  /** Short change description, e.g. "+3 this month". */
  trend?: string;
}

/** Key number with a label (dashboard tile). */
export function StatisticCard({ label, value, icon, trend }: StatisticCardProps) {
  return (
    <StatCard>
      {icon && <IconTile aria-hidden>{icon}</IconTile>}
      <Texts>
        <Typography variant="h2" component="p">
          {value}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {label}
        </Typography>
        {trend && <Typography variant="caption">{trend}</Typography>}
      </Texts>
    </StatCard>
  );
}
