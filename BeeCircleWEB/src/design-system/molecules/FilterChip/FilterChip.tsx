import { ToggleChip } from './FilterChip.styles';

export interface FilterChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

/** Toggleable filter pill; selection is exposed via aria-pressed. */
export function FilterChip({ label, selected, onClick }: FilterChipProps) {
  return (
    <ToggleChip
      label={label}
      variant={selected ? 'filled' : 'outlined'}
      aria-pressed={selected}
      onClick={onClick}
    />
  );
}
