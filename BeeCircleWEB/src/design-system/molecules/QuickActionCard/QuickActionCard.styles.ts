import CardActionArea from '@mui/material/CardActionArea';
import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const ActionArea = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: theme.spacing(2),
  minHeight: touchTarget,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.secondary,
  color: theme.vars.palette.text.primary,
  '& .MuiSvgIcon-root': { color: theme.vars.palette.secondary.main },
}));

export const Texts = styled('span')({ display: 'flex', flexDirection: 'column' });
