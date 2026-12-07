import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const ChoiceList = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

/** Full-width two-line choice (name + description). */
export const ChoiceButton = styled(Button)(({ theme }) => ({
  width: '100%',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(0.25),
  paddingBlock: theme.spacing(1.5),
  textAlign: 'start',
}));

export const Loading = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  padding: theme.spacing(2),
}));
