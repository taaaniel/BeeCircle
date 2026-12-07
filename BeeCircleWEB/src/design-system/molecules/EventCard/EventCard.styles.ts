import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

export const Body = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
}));

export const DateLabel = styled(Typography)(({ theme }) => ({
  color: theme.vars.palette.text.secondary,
  fontWeight: 700,
  textTransform: 'uppercase',
}));
