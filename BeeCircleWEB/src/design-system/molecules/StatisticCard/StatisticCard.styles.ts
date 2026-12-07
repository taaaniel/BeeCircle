import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

export const StatCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
}));

export const IconTile = styled('span')(({ theme }) => ({
  display: 'grid',
  placeItems: 'center',
  width: theme.spacing(6),
  height: theme.spacing(6),
  flexShrink: 0,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.secondary,
  color: theme.vars.palette.secondary.main,
}));

export const Texts = styled('div')({ display: 'flex', flexDirection: 'column' });
