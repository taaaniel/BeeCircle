import { FilterChip } from '../FilterChip';
import { ChipRow } from './FilterBar.styles';

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

export interface FilterBarProps<T extends string> {
  /** Accessible name of the group, e.g. "Filter members". */
  label: string;
  options: readonly FilterOption<T>[];
  selected: readonly T[];
  onChange: (selected: T[]) => void;
}

/** Group of toggle chips with controlled multi-selection. */
export function FilterBar<T extends string>({
  label,
  options,
  selected,
  onChange,
}: FilterBarProps<T>) {
  const toggle = (value: T) =>
    onChange(
      selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value],
    );

  return (
    <ChipRow role="group" aria-label={label}>
      {options.map((option) => (
        <FilterChip
          key={option.value}
          label={option.label}
          selected={selected.includes(option.value)}
          onClick={() => toggle(option.value)}
        />
      ))}
    </ChipRow>
  );
}
