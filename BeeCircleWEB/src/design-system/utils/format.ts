import { intlLocales, type Locale } from '../i18n';

/** Formats an ISO 8601 date (`YYYY-MM-DD`, read as local midnight) or date-time. */
export function formatDate(
  iso: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions,
): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00` : iso);
  return new Intl.DateTimeFormat(intlLocales[locale], options).format(date);
}

/** Formats a byte count, e.g. 1258291 → "1,2 MB" (pl) / "1.2 MB" (en). */
export function formatFileSize(bytes: number, locale: Locale): string {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;
  const exponent = Math.min(Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(1024)), 3);
  return new Intl.NumberFormat(intlLocales[locale], {
    style: 'unit',
    unit: units[exponent],
    unitDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(bytes / 1024 ** exponent);
}

/** Formats integer grosz as PLN, e.g. 60000 → "600,00 zł" (pl) / "PLN 600.00" (en). */
export function formatMoney(grosz: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocales[locale], { style: 'currency', currency: 'PLN' }).format(
    grosz / 100,
  );
}
