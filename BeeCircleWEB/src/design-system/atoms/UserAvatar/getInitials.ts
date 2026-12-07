/** Up to two uppercase initials from a full name (Polish locale). */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase('pl-PL'))
    .join('');
}
