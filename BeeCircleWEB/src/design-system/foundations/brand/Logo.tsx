import { useMessages } from '../../i18n';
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
  const { t } = useMessages();
  if (markOnly) return <BeeMark size={size} title={t.brand.name} />;
  return (
    <LogoRoot>
      <BeeMark size={size} />
      <Wordmark size={size}>{t.brand.name}</Wordmark>
    </LogoRoot>
  );
}
