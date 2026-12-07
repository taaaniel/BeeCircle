import { styled } from '@mui/material/styles';

export const RailNav = styled('nav')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: theme.spacing(1),
  width: theme.spacing(12),
  height: '100%',
  padding: theme.spacing(2, 0.5),
  overflowY: 'auto',
  backgroundColor: theme.vars.palette.background.secondary,
  borderInlineEnd: `1px solid ${theme.vars.palette.divider}`,
}));

export const Mark = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  paddingBlockEnd: theme.spacing(1),
}));
