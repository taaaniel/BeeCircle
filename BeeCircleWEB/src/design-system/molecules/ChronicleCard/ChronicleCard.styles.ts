import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// text.secondary on background.secondary is below AA: texts here use text.primary.
export const SurfaceCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.vars.palette.background.secondary,
}));

export const Cover = styled('img')(({ theme }) => ({
  display: 'block',
  width: '100%',
  height: theme.spacing(20),
  objectFit: 'cover',
}));
