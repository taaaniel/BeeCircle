import MoreVert from '@mui/icons-material/MoreVert';
import IconButton from '@mui/material/IconButton';
import preview from '#storybook/preview';
import { MemberListItem } from './MemberListItem';

const meta = preview.meta({
  title: 'Molecules/MemberListItem',
  component: MemberListItem,
  args: { name: 'John Smith', role: 'Chair', status: 'active' },
});

export const Default = meta.story({});
export const WithAction = meta.story({
  args: {
    action: (
      <IconButton aria-label="Options for member John Smith">
        <MoreVert />
      </IconButton>
    ),
  },
});
export const Pending = meta.story({
  args: { name: 'Anna Brown', role: 'Member', status: 'pending' },
});
export const WithDescription = meta.story({
  args: { role: undefined, description: 'No. N-014 · No app account' },
});
export const Dark = meta.story({ globals: { theme: 'dark' } });
