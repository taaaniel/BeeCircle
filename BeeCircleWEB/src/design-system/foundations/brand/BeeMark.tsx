import { useTheme } from '@mui/material/styles';

interface BeeMarkProps {
  /** Size in px (square). */
  size?: number;
  /** Accessible label; omit when the mark is decorative (next to the word "BeeCircle"). */
  title?: string;
}

/** BeeCircle hexagon bee mark. Colors follow the active color scheme via CSS variables. */
export function BeeMark({ size = 40, title }: BeeMarkProps) {
  const { vars } = useTheme();
  const ink = vars.palette.primary.contrastText;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <polygon
        points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill={vars.palette.primary.main}
        stroke={vars.palette.secondary.main}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse
        cx="22"
        cy="25"
        rx="8.5"
        ry="5.5"
        fill={vars.palette.background.paper}
        opacity="0.9"
      />
      <ellipse
        cx="42"
        cy="25"
        rx="8.5"
        ry="5.5"
        fill={vars.palette.background.paper}
        opacity="0.9"
      />
      <ellipse cx="32" cy="37" rx="8.5" ry="12" fill={ink} />
      <rect x="23.5" y="33" width="17" height="3" fill={vars.palette.primary.main} />
      <rect x="23.5" y="40" width="17" height="3" fill={vars.palette.primary.main} />
      <circle cx="32" cy="21.5" r="4" fill={ink} />
    </svg>
  );
}
