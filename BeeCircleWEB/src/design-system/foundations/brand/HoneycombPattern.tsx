import { styled } from '@mui/material/styles';

const Svg = styled('svg')(({ theme }) => ({
  color: theme.vars.palette.primary.main,
  opacity: 0.35,
  pointerEvents: 'none',
}));

const R = 28;
const hexPoints = (cx: number, cy: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const cells = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 4 }, (_, col) => ({
    key: `${row}-${col}`,
    points: hexPoints(col * 48.5 + (row % 2) * 24.25 + 30, row * 42 + 30),
  })),
).flat();

/** Decorative honeycomb outline (subtle background accent). */
export function HoneycombPattern({ className }: { className?: string }) {
  return (
    <Svg className={className} viewBox="0 0 230 190" aria-hidden focusable="false">
      {cells.map((c) => (
        <polygon key={c.key} points={c.points} fill="none" stroke="currentColor" strokeWidth="2" />
      ))}
    </Svg>
  );
}
