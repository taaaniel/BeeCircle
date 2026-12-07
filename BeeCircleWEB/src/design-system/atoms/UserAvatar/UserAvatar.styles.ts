import Avatar from '@mui/material/Avatar';
import { styled } from '@mui/material/styles';

export const SizedAvatar = styled(Avatar, { shouldForwardProp: (prop) => prop !== 'size' })<{
  size: number;
}>(({ size }) => ({
  width: size,
  height: size,
  fontSize: `${(size * 0.38) / 16}rem`,
}));
