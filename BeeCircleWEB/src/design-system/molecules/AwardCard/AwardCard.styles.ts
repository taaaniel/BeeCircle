import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// text.secondary on background.secondary is below AA: texts here use text.primary.
export const SurfaceCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  backgroundColor: theme.vars.palette.background.secondary,
}));

export const Medal = styled('span')(({ theme }) => ({
  display: 'grid',
  placeItems: 'center',
  width: theme.spacing(7),
  height: theme.spacing(7),
  marginBottom: theme.spacing(1),
  borderRadius: '50%',
  backgroundColor: theme.vars.palette.primary.main,
  color: theme.vars.palette.primary.contrastText,
}));
