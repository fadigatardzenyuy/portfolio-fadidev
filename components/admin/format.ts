const regions = new Intl.DisplayNames(['en'], { type: 'region' });

/** "CM" → "Cameroon"; empty or unknown codes → "Unknown". */
export const country = (code: string) => {
  if (!code || code === 'Unknown') return 'Unknown';
  try {
    return regions.of(code) ?? code;
  } catch {
    return code;
  }
};
export const place = (city: string, code: string) => (city && code ? `${city}, ${country(code)}` : country(code));
export const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
/** 45 → "45 s", 200 → "3 min 20 s", 3600 → "60 min". */
export const duration = (s: number) => (s < 60 ? `${s} s` : s % 60 && s < 600 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${Math.round(s / 60)} min`);
export const percent = (part: number, whole: number) => `${whole ? Math.round((part / whole) * 100) : 0}%`;

/** "▲ 50% vs previous 30 days", "No change …", or "New: nothing in the previous 30 days". */
export function change(now: number, before: number, days: number) {
  const span = `previous ${days} days`;
  if (!before) return now ? `New: nothing in the ${span}` : `No change vs ${span}`;
  const pct = Math.round(((now - before) / before) * 100);
  if (pct === 0) return `No change vs ${span}`;
  return `${pct > 0 ? '▲' : '▼'} ${Math.abs(pct)}% vs ${span}`;
}
