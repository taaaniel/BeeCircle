import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

export const SubjectRow = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

/** Shape cue for unread; the state is also announced as text. */
export const UnreadDot = styled('span')(({ theme }) => ({
  width: theme.spacing(1.25),
  height: theme.spacing(1.25),
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: theme.vars.palette.primary.main,
}));

export const VisuallyHidden = styled('span')({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
});

export const Preview = styled(Typography)({
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});
