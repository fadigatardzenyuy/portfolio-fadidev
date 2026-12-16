/** Label for the custom cursor: the nearest ancestor's `data-cursor`, or null. */
export function cursorLabel(el: Element | null): string | null {
  const host = el?.closest?.('[data-cursor]');
  return host?.getAttribute('data-cursor') || null;
}
