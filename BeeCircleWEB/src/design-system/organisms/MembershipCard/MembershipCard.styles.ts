import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { HoneycombPattern } from '../../foundations/brand';

export const CardRoot = styled(Card)(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  maxWidth: theme.spacing(60),
  padding: theme.spacing(2.5),
  overflow: 'hidden',
  borderColor: theme.vars.palette.primary.main,
})) as typeof Card; // keeps the `component` prop

export const Pattern = styled(HoneycombPattern)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  insetInlineEnd: 0,
  width: theme.spacing(25),
}));

export const Brand = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
}));

export const Member = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

export const Details = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(0.5),
  minWidth: 0,
}));
