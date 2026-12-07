import { styled } from '@mui/material/styles';

export const Heading = styled('h2')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  margin: 0,
  ...theme.typography.subtitle1,
  color: theme.vars.palette.error.main,
  '& .MuiSvgIcon-root': { color: theme.vars.palette.secondary.main },
}));
