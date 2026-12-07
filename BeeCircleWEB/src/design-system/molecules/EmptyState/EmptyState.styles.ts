import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

/** Shared layout for EmptyState and ErrorState. */
export const StateCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: theme.spacing(1),
  padding: theme.spacing(2.5),
  '& .MuiButton-root': { marginTop: theme.spacing(1) },
}));
