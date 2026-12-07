import Chip from '@mui/material/Chip';
import { styled } from '@mui/material/styles';

export type StatusTone = 'success' | 'warning' | 'error' | 'neutral';

/** Soft tinted pill; the label always carries the meaning (not color alone). */
export const SoftChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'tone' })<{
  tone: StatusTone;
}>(({ theme, tone }) => {
  // Warning/neutral use body text on a tint: honey text would fail WCAG contrast.
  const color =
    tone === 'success' || tone === 'error'
      ? theme.vars.palette[tone].main
      : theme.vars.palette.text.primary;
  const channel =
    tone === 'neutral'
      ? theme.vars.palette.text.primaryChannel
      : tone === 'warning'
        ? theme.vars.palette.primary.mainChannel
        : theme.vars.palette[tone].mainChannel;
  return {
    color,
    backgroundColor: `rgb(${channel} / ${tone === 'warning' ? 0.24 : 0.1})`,
    '& .MuiChip-icon': { color },
  };
});
