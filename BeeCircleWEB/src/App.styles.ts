import Container from '@mui/material/Container';
import { styled } from '@mui/material/styles';

export const Page = styled(Container)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  paddingBlock: theme.spacing(6),
}));
