import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const Row = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  minHeight: touchTarget,
  padding: theme.spacing(1.5, 2),
}));

export const Details = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  flexGrow: 1,
  minWidth: 0,
}));

export const Badges = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));
