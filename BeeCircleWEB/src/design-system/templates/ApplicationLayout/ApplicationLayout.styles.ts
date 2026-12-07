import { styled } from '@mui/material/styles';

/** Full-viewport shell; only `Main` scrolls so header and navigation stay in place. */
export const Root = styled('div')({
  display: 'flex',
  height: '100dvh',
  overflow: 'hidden',
});

export const SkipLink = styled('a')(({ theme }) => ({
  position: 'absolute',
  insetInlineStart: theme.spacing(1),
  insetBlockStart: theme.spacing(1),
  zIndex: theme.zIndex.tooltip,
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  ...theme.typography.button,
  transform: 'translateY(-200%)',
  '&:focus': {
    transform: 'none',
    outline: `3px solid ${theme.vars.palette.secondary.main}`,
    outlineOffset: 2,
  },
}));

export const SideNavSlot = styled('div')({ flexShrink: 0, height: '100%' });

export const Body = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  minWidth: 0,
});

export const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  overflowY: 'auto',
  padding: theme.spacing(2),
  backgroundColor: theme.vars.palette.background.default,
  '&:focus': { outline: 'none' },
  [theme.breakpoints.up('md')]: { padding: theme.spacing(3) },
}));
