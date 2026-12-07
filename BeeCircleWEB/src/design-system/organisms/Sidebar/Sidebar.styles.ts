import { styled } from '@mui/material/styles';

export const SidebarNav = styled('nav')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  width: theme.spacing(33),
  height: '100%',
  padding: theme.spacing(2, 1.5),
  overflowY: 'auto',
  backgroundColor: theme.vars.palette.background.secondary,
  borderInlineEnd: `1px solid ${theme.vars.palette.divider}`,
}));

export const Brand = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  paddingInline: theme.spacing(1),
}));

export const Items = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
}));
