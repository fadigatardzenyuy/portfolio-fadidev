/** A ref tag as stored: lowercase letters, digits, '-' and '_', at most 60 characters. Safe to use in the browser. */
export const cleanRef = (ref: string) =>
  ref
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 60);
