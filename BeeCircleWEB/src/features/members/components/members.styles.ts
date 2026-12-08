import CardActionArea from '@mui/material/CardActionArea';
import Skeleton from '@mui/material/Skeleton';
import { styled } from '@mui/material/styles';

export const PlainList = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

/** Whole member row as a link (router link via the theme's LinkComponent). */
export const RowLink = styled(CardActionArea)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
})) as typeof CardActionArea;

export const RowSkeleton = styled(Skeleton)(({ theme }) => ({
  height: theme.spacing(9),
  transform: 'none',
}));

export const Filters = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
}));

export const PaginationRow = styled('nav')({
  display: 'flex',
  justifyContent: 'center',
});

export const DetailsCard = styled('dl')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: theme.spacing(0.5, 2),
  margin: 0,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  '& > div': { display: 'contents' },
  '& dt': { ...theme.typography.body2, color: theme.vars.palette.text.secondary },
  '& dd': { ...theme.typography.body1, margin: 0, marginBlockEnd: theme.spacing(1.5) },
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: `${theme.spacing(28)} minmax(0, 1fr)`,
    '& dd': { marginBlockEnd: theme.spacing(1) },
  },
}));

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

export const Loading = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  padding: theme.spacing(4),
}));

export const Content = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));
