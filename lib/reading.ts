/** Percent (0–100) of the scrollable page already scrolled past. */
export function readingProgress(scrollY: number, docHeight: number, viewport: number): number {
  const scrollable = docHeight - viewport;
  if (scrollable <= 0) return 100;
  return Math.round(Math.min(100, Math.max(0, (scrollY / scrollable) * 100)));
}
