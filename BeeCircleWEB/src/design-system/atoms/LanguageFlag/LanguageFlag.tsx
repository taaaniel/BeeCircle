import type { Locale } from '../../i18n';
import { flagArtwork } from './flags';
import { FlagFrame } from './LanguageFlag.styles';

export interface LanguageFlagProps {
  locale: Locale;
  /** Height in px (width is 1.5×), e.g. 12, 16, 20, 24. */
  size?: number;
}

/** Decorative flag of a UI language (inline SVG, not emoji); always pair it with a text label. */
export function LanguageFlag({ locale, size = 16 }: LanguageFlagProps) {
  return (
    <FlagFrame size={size} aria-hidden="true" data-locale={locale}>
      <svg viewBox="0 0 30 20" preserveAspectRatio="none" focusable="false">
        {flagArtwork[locale]}
      </svg>
    </FlagFrame>
  );
}
