import { styled } from '@mui/material/styles';
import { HoneycombPattern } from '../../foundations/brand';

export const Root = styled('main')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100dvh',
  padding: theme.spacing(2),
  overflow: 'hidden',
  backgroundColor: theme.vars.palette.background.default,
}));

const Pattern = styled(HoneycombPattern)(({ theme }) => ({
  position: 'absolute',
  width: theme.spacing(40),
}));

export const TopPattern = styled(Pattern)(({ theme }) => ({
  insetBlockStart: theme.spacing(-4),
  insetInlineEnd: theme.spacing(-6),
}));

export const BottomPattern = styled(Pattern)(({ theme }) => ({
  insetBlockEnd: theme.spacing(-4),
  insetInlineStart: theme.spacing(-6),
}));

export const AuthCard = styled('section')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  width: '100%',
  maxWidth: theme.spacing(55),
  padding: theme.spacing(3, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.paper,
  border: `1px solid ${theme.vars.palette.divider}`,
  [theme.breakpoints.up('sm')]: { padding: theme.spacing(4) },
}));

export const Title = styled('h1')(({ theme }) => ({
  ...theme.typography.h1,
  margin: 0,
  color: theme.vars.palette.text.primary,
}));
