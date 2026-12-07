import { useState } from 'react';
import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { FilterBar, type FilterOption } from './FilterBar';

type Status = 'active' | 'pending' | 'archived';

const options: FilterOption<Status>[] = [
  { value: 'active', label: 'Active (38)' },
  { value: 'pending', label: 'Pending (3)' },
  { value: 'archived', label: 'Archived (1)' },
];

/** Story-only state holder so chips toggle in Storybook. */
function ControlledFilterBar({ onChange }: { onChange: (selected: Status[]) => void }) {
  const [selected, setSelected] = useState<Status[]>(['active']);
  return (
    <FilterBar
      label="Filter members"
      options={options}
      selected={selected}
      onChange={(next) => {
        setSelected(next);
        onChange(next);
      }}
    />
  );
}

const meta = preview.meta({
  title: 'Molecules/FilterBar',
  component: ControlledFilterBar,
  args: { onChange: fn() },
});

export const Default = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
