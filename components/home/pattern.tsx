/** Decorative geometric pattern (diamonds and zigzags, after Cameroonian Ndop cloth). */
export function Pattern({ className = '', id = 'ndop' }: { className?: string; id?: string }) {
  return (
    <svg aria-hidden="true" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M28 6 L50 28 L28 50 L6 28 Z" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M28 18 L38 28 L28 38 L18 28 Z" fill="currentColor" />
          <path d="M0 0 L8 8 M56 0 L48 8 M0 56 L8 48 M56 56 L48 48" stroke="currentColor" strokeWidth="3" />
        </pattern>
        <radialGradient id={`${id}-fade`} cx="60%" cy="45%" r="60%">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} mask={`url(#${id}-mask)`} />
    </svg>
  );
}
