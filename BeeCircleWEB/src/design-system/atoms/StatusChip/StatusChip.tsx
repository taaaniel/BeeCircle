import type { ReactElement } from 'react';
import { SoftChip, type StatusTone } from './StatusChip.styles';

export interface StatusChipProps {
  label: string;
  tone?: StatusTone;
  icon?: ReactElement;
}

/** Status pill (e.g. "Aktywny", "Wersja robocza", "Zaległość"). */
export function StatusChip({ label, tone = 'neutral', icon }: StatusChipProps) {
  return <SoftChip label={label} tone={tone} icon={icon} size="small" />;
}
