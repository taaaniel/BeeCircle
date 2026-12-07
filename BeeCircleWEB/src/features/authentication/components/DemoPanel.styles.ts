import { styled } from '@mui/material/styles';

export const PanelRoot = styled('section')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.5),
  marginBlockEnd: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: `1px dashed ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
}));

export const Field = styled('div')(({ theme }) => ({
  flex: '1 1 14rem',
  minWidth: 0,
  [theme.breakpoints.up('md')]: { flexGrow: 0 },
}));
