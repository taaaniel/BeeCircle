/** Sorted "path:type" entries of a dictionary, e.g. "auth.login.title:string". */
export function dictionaryShape(value: object, prefix = ''): string[] {
  return Object.entries(value)
    .flatMap(([key, entry]: [string, unknown]) =>
      typeof entry === 'object' && entry !== null
        ? dictionaryShape(entry, `${prefix}${key}.`)
        : [`${prefix}${key}:${typeof entry}`],
    )
    .sort();
}

/** Non-empty string values (functions called with sample arguments). */
export function dictionaryValues(value: object): string[] {
  return Object.values(value).flatMap((entry: unknown): string[] => {
    if (typeof entry === 'function') return [String(entry(2))];
    if (typeof entry === 'object' && entry !== null) return dictionaryValues(entry);
    return [String(entry)];
  });
}
