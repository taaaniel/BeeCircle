import { styled } from '@mui/material/styles';

export const CenteredStatus = styled('main')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100dvh',
  padding: theme.spacing(2),
}));
