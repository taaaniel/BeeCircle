import type { ReactElement } from 'react';
import type { Locale } from '../../i18n';

/**
 * Official national flag colours. Allowed exception to "no hardcoded colours": they are fixed
 * identity colours of the flags, not theme colours, and must not change with light/dark mode.
 */
const FLAG_COLORS = {
  white: '#FFFFFF',
  black: '#000000',
  plRed: '#DC143C',
  ukBlue: '#012169',
  ukRed: '#C8102E',
  deRed: '#DD0000',
  deGold: '#FFCE00',
  czBlue: '#11457E',
  czRed: '#D7141A',
  skBlue: '#0B4EA2',
  skRed: '#EE1C25',
  frBlue: '#0055A4',
  frRed: '#EF4135',
  esRed: '#AA151B',
  esYellow: '#F1BF00',
  itGreen: '#009246',
  itRed: '#CE2B37',
  grBlue: '#0D5EAF',
  uaBlue: '#0057B7',
  uaYellow: '#FFD700',
  seBlue: '#006AA7',
  seYellow: '#FECC02',
} as const;

const c = FLAG_COLORS;

/** Greek stripe height: 9 stripes in a 20-unit-high box. */
const GR = 20 / 9;

/** Flag artwork in a shared 30×20 (3:2) viewBox; simplified where the real flag has detail. */
export const flagArtwork: Record<Locale, ReactElement> = {
  pl: (
    <>
      <rect width="30" height="10" fill={c.white} />
      <rect y="10" width="30" height="10" fill={c.plRed} />
    </>
  ),
  en: (
    <>
      <rect width="30" height="20" fill={c.ukBlue} />
      <path d="M0 0L30 20M30 0L0 20" stroke={c.white} strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke={c.ukRed} strokeWidth="1.4" />
      <path d="M15 0V20M0 10H30" stroke={c.white} strokeWidth="6" />
      <path d="M15 0V20M0 10H30" stroke={c.ukRed} strokeWidth="3.6" />
    </>
  ),
  de: (
    <>
      <rect width="30" height="7" fill={c.black} />
      <rect y="6.67" width="30" height="7" fill={c.deRed} />
      <rect y="13.33" width="30" height="6.67" fill={c.deGold} />
    </>
  ),
  cs: (
    <>
      <rect width="30" height="10" fill={c.white} />
      <rect y="10" width="30" height="10" fill={c.czRed} />
      <path d="M0 0L15 10L0 20Z" fill={c.czBlue} />
    </>
  ),
  sk: (
    <>
      <rect width="30" height="7" fill={c.white} />
      <rect y="6.67" width="30" height="7" fill={c.skBlue} />
      <rect y="13.33" width="30" height="6.67" fill={c.skRed} />
      <path
        d="M6.5 4H14.5V10C14.5 13.5 12.5 15 10.5 16C8.5 15 6.5 13.5 6.5 10Z"
        fill={c.skRed}
        stroke={c.white}
        strokeWidth="0.6"
      />
      <path d="M10.5 5.5V12.5M8.8 7.3H12.2M8 9.3H13" stroke={c.white} strokeWidth="0.9" />
      <path
        d="M7.4 13.6Q8.9 11.9 10.5 13.3Q12.1 11.9 13.6 13.6Q12.3 15 10.5 15.6Q8.7 15 7.4 13.6Z"
        fill={c.skBlue}
      />
    </>
  ),
  fr: (
    <>
      <rect width="10.5" height="20" fill={c.frBlue} />
      <rect x="10" width="10.5" height="20" fill={c.white} />
      <rect x="20" width="10" height="20" fill={c.frRed} />
    </>
  ),
  es: (
    <>
      <rect width="30" height="20" fill={c.esRed} />
      <rect y="5" width="30" height="10" fill={c.esYellow} />
    </>
  ),
  it: (
    <>
      <rect width="10.5" height="20" fill={c.itGreen} />
      <rect x="10" width="10.5" height="20" fill={c.white} />
      <rect x="20" width="10" height="20" fill={c.itRed} />
    </>
  ),
  el: (
    <>
      <rect width="30" height="20" fill={c.grBlue} />
      {[1, 3, 5, 7].map((stripe) => (
        <rect key={stripe} y={stripe * GR} width="30" height={GR} fill={c.white} />
      ))}
      <rect width={5 * GR} height={5 * GR} fill={c.grBlue} />
      <rect y={2 * GR} width={5 * GR} height={GR} fill={c.white} />
      <rect x={2 * GR} width={GR} height={5 * GR} fill={c.white} />
    </>
  ),
  uk: (
    <>
      <rect width="30" height="10" fill={c.uaBlue} />
      <rect y="10" width="30" height="10" fill={c.uaYellow} />
    </>
  ),
  sv: (
    <>
      <rect width="30" height="20" fill={c.seBlue} />
      <rect x="9.4" width="3.8" height="20" fill={c.seYellow} />
      <rect y="8" width="30" height="4" fill={c.seYellow} />
    </>
  ),
};
