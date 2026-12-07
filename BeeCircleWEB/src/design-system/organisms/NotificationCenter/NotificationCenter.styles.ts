import ListItemButton from '@mui/material/ListItemButton';
import Popover from '@mui/material/Popover';
import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const TriggerIcon = styled('span')({ position: 'relative', display: 'inline-flex' });

/** Count pinned to the bell's top-end corner. */
export const TriggerBadge = styled('span')({
  position: 'absolute',
  top: '-0.625rem',
  insetInlineStart: '0.875rem',
  display: 'inline-flex',
});

export const Panel = styled(Popover)(({ theme }) => ({
  '& .MuiPopover-paper': {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    width: `min(${theme.spacing(45)}, calc(100vw - ${theme.spacing(4)}))`,
    padding: theme.spacing(2),
    borderRadius: theme.shape.borderRadius,
  },
}));

export const PanelHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(1),
}));

export const Items = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

export const ItemLink = styled(ListItemButton)(({ theme }) => ({
  gap: theme.spacing(1.5),
  minHeight: touchTarget,
  padding: theme.spacing(1.5),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  '& .MuiSvgIcon-root': { color: theme.vars.palette.secondary.main },
})) as typeof ListItemButton; // keeps the `href` overload (renders <a>)

export const ItemText = styled('span')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.25),
  flexGrow: 1,
  minWidth: 0,
}));

/** Shape cue for unread; the state is also announced as text. */
export const UnreadDot = styled('span')(({ theme }) => ({
  width: theme.spacing(1.25),
  height: theme.spacing(1.25),
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: theme.vars.palette.primary.main,
}));
