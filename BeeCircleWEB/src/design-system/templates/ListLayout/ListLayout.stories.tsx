import { useState } from 'react';
import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import { fn } from 'storybook/test';
import preview from '#storybook/preview';
import { FilterBar, MemberListItem, SearchField } from '../../molecules';
import { ApplicationLayout } from '../ApplicationLayout';
import { shellProps, viewports } from '../storyFixtures';
import { ListLayout } from './ListLayout';

type Filter = 'board' | 'active';

/** Story-only state so search and filters respond. */
function DemoFilters() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Filter[]>([]);
  return (
    <>
      <SearchField label="Search members" value={query} onChange={setQuery} />
      <FilterBar
        label="Filter members"
        options={[
          { value: 'board', label: 'Board (5)' },
          { value: 'active', label: 'Active (40)' },
        ]}
        selected={selected}
        onChange={setSelected}
      />
    </>
  );
}

const meta = preview.meta({
  title: 'Templates/ListLayout',
  component: ListLayout,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ApplicationLayout {...shellProps('Members', 'members')}>
        <Story />
      </ApplicationLayout>
    ),
  ],
  args: {
    title: 'Circle members',
    description: '“Nectar” Beekeepers’ Circle · 42 members',
    primaryAction: (
      <Button variant="contained" onClick={fn()}>
        Add member
      </Button>
    ),
    filters: <DemoFilters />,
    children: (
      <>
        <MemberListItem name="John Smith" role="Chairman" status="active" />
        <MemberListItem name="Anna Brown" role="Treasurer" status="active" />
        <MemberListItem name="Peter Green" role="Member" status="pending" />
        <MemberListItem name="Mary White" role="Member" status="suspended" />
      </>
    ),
    pagination: <Pagination count={5} />,
  },
});

export const Desktop = meta.story({ globals: viewports.desktop });
export const DesktopDark = meta.story({ globals: { ...viewports.desktop, theme: 'dark' } });
export const Tablet = meta.story({ globals: viewports.tablet });
export const TabletDark = meta.story({ globals: { ...viewports.tablet, theme: 'dark' } });
export const Mobile = meta.story({ globals: viewports.mobile });
export const MobileDark = meta.story({ globals: { ...viewports.mobile, theme: 'dark' } });
