const TZ = 'Africa/Douala'; // Bamenda, Cameroon — WAT, UTC+1, no DST

function bamendaHour(d: Date): number {
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(d)) % 24;
}

/** Local time in Bamenda as HH:mm. */
export function bamendaTime(d: Date): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
}

/** 06:00 ≤ Bamenda time < 18:00. */
export function isDaytime(d: Date): boolean {
  const h = bamendaHour(d);
  return h >= 6 && h < 18;
}
