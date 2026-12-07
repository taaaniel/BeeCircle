import { useState } from 'react';
import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { SearchField, type SearchFieldProps } from './SearchField';

/** Story-only state holder so typing and clearing work in Storybook. */
function ControlledSearchField(props: SearchFieldProps) {
  const [value, setValue] = useState(props.value);
  return (
    <SearchField
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        props.onChange(next);
      }}
    />
  );
}

const meta = preview.meta({
  title: 'Molecules/SearchField',
  component: SearchField,
  render: (args) => <ControlledSearchField {...args} />,
  args: { value: '', onChange: fn(), label: 'Search members', placeholder: 'Search members…' },
});

export const Empty = meta.story({});
export const WithValue = meta.story({ args: { value: 'Smith' } });
export const Dark = meta.story({ args: { value: 'Smith' }, globals: { theme: 'dark' } });
