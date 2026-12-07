import ButtonBase from '@mui/material/ButtonBase';
import { styled } from '@mui/material/styles';
import { touchTarget } from '../../tokens';

export const LinkRoot = styled(ButtonBase)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(0.5),
  minWidth: touchTarget,
  minHeight: touchTarget + 8,
  padding: theme.spacing(0.75, 0.25),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.text.primary,
  ...theme.typography.caption,
  '& .MuiSvgIcon-root': { color: theme.vars.palette.secondary.main },
  '&[aria-current="page"]': {
    backgroundColor: `rgb(${theme.vars.palette.primary.mainChannel} / 0.24)`,
    fontWeight: 700,
  },
})) as typeof ButtonBase; // keeps the `href` overload (renders <a>)

export const IconSlot = styled('span')({ position: 'relative', display: 'inline-flex' });

/** Count pinned to the icon's top-end corner. */
export const BadgeSlot = styled('span')({
  position: 'absolute',
  top: '-0.5rem',
  insetInlineStart: '0.875rem',
  display: 'inline-flex',
});

export const Label = styled('span')({
  maxWidth: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
