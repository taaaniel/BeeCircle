import { styled } from '@mui/material/styles';

export const FormRoot = styled('form')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  maxWidth: theme.spacing(90),
}));

export const Fields = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

/** Sticks to the bottom of the scrolling `<main>`; buttons full width on phones, end-aligned from sm. */
export const ActionsBar = styled('div')(({ theme }) => ({
  position: 'sticky',
  insetBlockEnd: 0,
  display: 'flex',
  flexDirection: 'column-reverse',
  gap: theme.spacing(1),
  paddingBlock: theme.spacing(1.5),
  backgroundColor: theme.vars.palette.background.default,
  borderBlockStart: `1px solid ${theme.vars.palette.divider}`,
  [theme.breakpoints.up('sm')]: { flexDirection: 'row', justifyContent: 'flex-end' },
}));
