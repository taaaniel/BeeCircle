import Popover from '@mui/material/Popover';
import { styled } from '@mui/material/styles';

export const HeaderRoot = styled('header')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  backgroundColor: theme.vars.palette.background.paper,
  borderBlockEnd: `1px solid ${theme.vars.palette.divider}`,
  [theme.breakpoints.up('md')]: { flexWrap: 'nowrap', paddingInline: theme.spacing(3) },
}));

/** Decorative module icon badge (36px, same footprint as the BeeMark it replaces). */
export const ModuleIcon = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: theme.spacing(4.5),
  height: theme.spacing(4.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.primary.main,
  color: theme.vars.palette.primary.contrastText,
  '& .MuiSvgIcon-root': { fontSize: theme.spacing(2.75) },
}));

export const Title = styled('h1')(({ theme }) => ({
  ...theme.typography.h3,
  flexGrow: 1,
  minWidth: 0,
  margin: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: theme.vars.palette.text.primary,
}));

/** Below md the search wraps to its own full-width row. */
export const SearchSlot = styled('div')(({ theme }) => ({
  order: 1,
  flexBasis: '100%',
  [theme.breakpoints.up('md')]: { order: 0, flexBasis: theme.spacing(45), flexShrink: 1 },
}));

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

export const AvatarWithFlag = styled('span')({
  position: 'relative',
  display: 'inline-flex',
});

/** Current-language flag at the avatar's bottom-right, ringed by the header surface colour. */
export const FlagBadge = styled('span')(({ theme }) => ({
  position: 'absolute',
  insetInlineEnd: theme.spacing(-0.75),
  insetBlockEnd: theme.spacing(-0.25),
  display: 'inline-flex',
  borderRadius: theme.spacing(0.5),
  boxShadow: `0 0 0 2px ${theme.vars.palette.background.paper}`,
}));

export const UserPanel = styled(Popover)(({ theme }) => ({
  '& .MuiPopover-paper': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2),
    borderRadius: theme.shape.borderRadius,
  },
}));
