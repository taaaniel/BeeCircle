import { styled } from '@mui/material/styles';

export const MasterDetailRoot = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  alignItems: 'start',
  gap: theme.spacing(3),
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: `minmax(0, 1fr) ${theme.spacing(36)}`,
  },
  [theme.breakpoints.up('lg')]: {
    gridTemplateColumns: `minmax(0, 1fr) ${theme.spacing(43)}`,
  },
}));

export const ListPane = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
}));

export const DetailPane = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: theme.spacing(1.5),
  '& > .MuiButton-root': { alignSelf: 'flex-start', marginInlineStart: theme.spacing(-1.5) },
}));
