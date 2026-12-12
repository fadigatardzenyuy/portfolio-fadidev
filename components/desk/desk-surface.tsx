/** Fixed desk background: faint dot grid + fine grain. Decorative only. */
export function DeskSurface() {
  return (
    <div
      aria-hidden="true"
      data-testid="desk-surface"
      className="desk-surface pointer-events-none fixed inset-0 -z-10 print:hidden"
    />
  );
}
