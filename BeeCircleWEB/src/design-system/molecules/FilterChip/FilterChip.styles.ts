import Chip from '@mui/material/Chip';
import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const ToggleChip = styled(Chip)(({ theme }) => ({
  height: touchTarget,
  paddingInline: theme.spacing(0.5),
  '&.MuiChip-filled': {
    backgroundColor: theme.vars.palette.primary.main,
    color: theme.vars.palette.primary.contrastText,
  },
  '&.MuiChip-filled:hover': { backgroundColor: theme.vars.palette.primary.dark },
}));
