type Rect = { left: number; top: number; width: number; height: number };

const clamp = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));

/** How far a magnetic element leans toward the pointer: strength × distance from its centre, at most half its size. */
export function magnetOffset(px: number, py: number, rect: Rect, strength: number): { x: number; y: number } {
  const dx = px - (rect.left + rect.width / 2);
  const dy = py - (rect.top + rect.height / 2);
  return {
    x: Math.round(clamp(dx * strength, rect.width / 2)) || 0,
    y: Math.round(clamp(dy * strength, rect.height / 2)) || 0,
  };
}
