import { styled } from '@mui/material/styles';

export const DetailsRoot = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

export const BackSlot = styled('div')(({ theme }) => ({
  marginInlineStart: theme.spacing(-1.5),
}));

export const Meta = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

/** One column on phones; from md an optional second child becomes a fixed-width aside. */
export const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  alignItems: 'start',
  gap: theme.spacing(2),
  [theme.breakpoints.up('md')]: {
    gridAutoFlow: 'column',
    gridAutoColumns: theme.spacing(36),
    gap: theme.spacing(3),
  },
  [theme.breakpoints.up('lg')]: { gridAutoColumns: theme.spacing(43) },
}));
