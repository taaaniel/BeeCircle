import { styled } from '@mui/material/styles';

export const SwatchGrid = styled('ul')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  gap: theme.spacing(2),
  padding: 0,
  margin: 0,
  listStyle: 'none',
}));

export const Swatch = styled('span', { shouldForwardProp: (prop) => prop !== 'color' })<{
  color: string;
}>(({ theme, color }) => ({
  backgroundColor: color,
  display: 'block',
  height: 72,
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.vars.palette.divider}`,
  marginBottom: theme.spacing(1),
}));

export const ScaleRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(1.5),
}));

export const ScaleLabel = styled('code')({ minWidth: 96 });

export const SpacingBar = styled('span', { shouldForwardProp: (prop) => prop !== 'size' })<{
  size: number;
}>(({ theme, size }) => ({
  width: size,
  height: 16,
  borderRadius: 4,
  backgroundColor: theme.vars.palette.primary.main,
}));

export const RadiusItem = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

export const RadiusRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(3),
}));

export const RadiusBox = styled('span', { shouldForwardProp: (prop) => prop !== 'radius' })<{
  radius: number;
}>(({ theme, radius }) => ({
  borderRadius: radius,
  width: 72,
  height: 72,
  backgroundColor: theme.vars.palette.background.secondary,
  border: `2px solid ${theme.vars.palette.primary.main}`,
}));
