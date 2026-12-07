import ListItemButton from '@mui/material/ListItemButton';
import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const NavButton = styled(ListItemButton)(({ theme }) => ({
  gap: theme.spacing(1.5),
  minHeight: touchTarget,
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.text.primary,
  ...theme.typography.subtitle2,
  '& .MuiSvgIcon-root': { color: theme.vars.palette.secondary.main },
  '&.Mui-selected, &.Mui-selected:hover': {
    backgroundColor: `rgb(${theme.vars.palette.primary.mainChannel} / 0.24)`,
  },
}));

export const NavLabel = styled('span')({ flexGrow: 1 });
