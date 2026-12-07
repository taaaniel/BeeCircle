import { styled } from '@mui/material/styles';

export const LogoRoot = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  color: theme.vars.palette.text.primary,
}));

export const Wordmark = styled('span', { shouldForwardProp: (prop) => prop !== 'size' })<{
  size: number;
}>(({ size }) => ({
  fontSize: `${(size * 0.6) / 16}rem`,
  fontWeight: 800,
  lineHeight: 1,
  letterSpacing: '-0.02em',
}));
