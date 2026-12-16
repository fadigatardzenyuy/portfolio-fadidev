import { BRAND } from './seo';

/**
 * The "A" monogram: a lime geometric A on a forest tile.
 * Drawn on a 64-unit grid as paths, so it renders the same in favicons, app icons and share cards.
 */
const A_STROKES = 'M20 47 L32 16 L44 47';
const A_BAR = 'M25 37 H39';

/** SVG source, for favicon.svg and anything that wants a plain string. `radius` 0 = full-bleed (maskable / Apple). */
export function logoSvg(radius = 16): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${BRAND.forest}"/><path d="${A_STROKES}" fill="none" stroke="${BRAND.lime}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${A_BAR}" fill="none" stroke="${BRAND.lime}" stroke-width="6" stroke-linecap="round"/></svg>`;
}

/** The same mark as JSX, for next/og ImageResponse (icons and share cards).
 *  `invert` = lime tile with a forest A, for dark backgrounds. */
export function LogoMark({ size, radius = 16, invert = false }: { size: number; radius?: number; invert?: boolean }) {
  const tile = invert ? BRAND.lime : BRAND.forest;
  const ink = invert ? BRAND.forest : BRAND.lime;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx={radius} fill={tile} />
      <path d={A_STROKES} fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d={A_BAR} fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
