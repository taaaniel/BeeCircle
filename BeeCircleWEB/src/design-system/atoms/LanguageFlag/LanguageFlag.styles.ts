import { styled } from '@mui/material/styles';

/** 3:2 box sized by height; the inner border keeps white flag parts visible on light surfaces. */
export const FlagFrame = styled('span', { shouldForwardProp: (prop) => prop !== 'size' })<{
  size: number;
}>(({ theme, size }) => ({
  position: 'relative',
  display: 'inline-flex',
  flexShrink: 0,
  width: size * 1.5,
  height: size,
  overflow: 'hidden',
  borderRadius: Math.max(2, size / 6),
  '& > svg': { display: 'block', width: '100%', height: '100%' },
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    border: `1px solid ${theme.vars.palette.divider}`,
    pointerEvents: 'none',
  },
}));
