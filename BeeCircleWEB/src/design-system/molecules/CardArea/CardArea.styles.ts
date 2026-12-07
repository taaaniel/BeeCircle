import CardActionArea from '@mui/material/CardActionArea';
import { styled, type Theme } from '@mui/material/styles';

const body = (theme: Theme) =>
  ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: theme.spacing(1),
    padding: theme.spacing(2),
  }) as const;

// Cast keeps CardActionArea's polymorphic `component`/`href` typing lost by `styled`.
export const ActionArea = styled(CardActionArea)(({ theme }) => ({
  ...body(theme),
  color: theme.vars.palette.text.primary,
})) as typeof CardActionArea;

export const StaticArea = styled('div')(({ theme }) => body(theme));
