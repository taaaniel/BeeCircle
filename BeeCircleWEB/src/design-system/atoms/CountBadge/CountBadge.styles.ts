import { styled } from '@mui/material/styles';

export const Pill = styled('span')(({ theme }) => ({
  display: 'inline-grid',
  placeItems: 'center',
  minWidth: '1.5rem',
  height: '1.5rem',
  paddingInline: theme.spacing(0.75),
  borderRadius: 999,
  backgroundColor: theme.vars.palette.primary.main,
  color: theme.vars.palette.primary.contrastText,
  ...theme.typography.caption,
  fontWeight: 700,
}));
