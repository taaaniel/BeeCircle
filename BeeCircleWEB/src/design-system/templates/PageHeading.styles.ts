import { styled } from '@mui/material/styles';

/** Section heading of page templates; the page `h1` is the AppHeader title. */
export const PageTitle = styled('h2')(({ theme }) => ({
  ...theme.typography.h2,
  margin: 0,
  color: theme.vars.palette.text.primary,
}));

/** Title + description (+ meta) block, next to optional actions. */
export const PageHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
}));

export const HeadingGroup = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  minWidth: 0,
}));

/** Action buttons: full width below sm (Figma mobile), inline from sm. */
export const PageActions = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  flexBasis: '100%',
  '& > *': { flexGrow: 1 },
  [theme.breakpoints.up('sm')]: { flexBasis: 'auto', '& > *': { flexGrow: 0 } },
}));
