import { Pill } from './CountBadge.styles';

export interface CountBadgeProps {
  count: number;
  /** Accessible description, e.g. "nieprzeczytane wiadomości". */
  label: string;
  /** Larger values show as "max+". */
  max?: number;
}

/** Inline count pill (e.g. next to "Wiadomości"). Renders nothing for 0. */
export function CountBadge({ count, label, max = 99 }: CountBadgeProps) {
  if (count <= 0) return null;
  return <Pill aria-label={`${count} ${label}`}>{count > max ? `${max}+` : count}</Pill>;
}
