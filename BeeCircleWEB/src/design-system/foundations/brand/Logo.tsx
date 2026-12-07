import { BeeMark } from './BeeMark';
import { LogoRoot, Wordmark } from './Logo.styles';

interface LogoProps {
  /** Mark height in px; the wordmark scales with it. */
  size?: number;
  /** Show only the mark (e.g. collapsed navigation rail). */
  markOnly?: boolean;
}

/** BeeCircle logo: hexagon mark + wordmark. */
export function Logo({ size = 40, markOnly = false }: LogoProps) {
  if (markOnly) return <BeeMark size={size} title="BeeCircle" />;
  return (
    <LogoRoot>
      <BeeMark size={size} />
      <Wordmark size={size}>BeeCircle</Wordmark>
    </LogoRoot>
  );
}
