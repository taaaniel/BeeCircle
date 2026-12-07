import { styled } from '@mui/material/styles';

export const BottomNav = styled('nav')(({ theme }) => ({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(0, 1fr)',
  padding: theme.spacing(0.75, 0.5),
  paddingBlockEnd: `calc(${theme.spacing(0.75)} + env(safe-area-inset-bottom))`,
  backgroundColor: theme.vars.palette.background.paper,
  borderBlockStart: `1px solid ${theme.vars.palette.divider}`,
}));
