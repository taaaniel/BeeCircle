export const LOGIN_PATH = '/logowanie';
export const SELECT_ASSOCIATION_PATH = '/wybor-kola';

/** Return path stored by route guards in `location.state.from`; only same-app paths. */
export function getReturnPath(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state) {
    const { from } = state;
    if (typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')) return from;
  }
  return '/';
}
