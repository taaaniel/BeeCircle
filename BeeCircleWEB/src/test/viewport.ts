import { vi } from 'vitest';

/**
 * Make `window.matchMedia` answer width queries (`min-width` / `max-width` in px) for the given
 * viewport width; other queries do not match. Returns a function restoring the previous mock.
 */
export function mockViewportWidth(width: number) {
  const previous = window.matchMedia;
  window.matchMedia = (query: string) => {
    const conditions = [...query.matchAll(/\((min|max)-width:\s*([\d.]+)px\)/g)];
    const matches =
      conditions.length > 0 &&
      conditions.every(([, kind, px]) =>
        kind === 'min' ? width >= Number(px) : width <= Number(px),
      );
    return {
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
  };
  return () => {
    window.matchMedia = previous;
  };
}
