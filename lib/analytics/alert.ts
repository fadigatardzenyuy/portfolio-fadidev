/** How long a ref link stays "already seen", so one visit sends one email, not one per page. */
export const ALERT_QUIET_MS = 12 * 60 * 60 * 1000;

type Opened = { ref: string; path: string; country: string; city: string; device: string; browser: string; referrer: string; origin: string };

/** Emails the owner (through Resend) that a ref link was opened. Does nothing without RESEND_API_KEY. */
export async function sendRefAlert(o: Opened): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const where = [o.city, o.country].filter(Boolean).join(', ') || 'Unknown location';
  const link = `${o.origin}/admin/ref/${encodeURIComponent(o.ref)}`;
  const text = [
    `Someone opened your link tagged "${o.ref}".`,
    '',
    `Page: ${o.path}`,
    `From: ${where}`,
    `Device: ${o.device}, ${o.browser}`,
    o.referrer ? `Came from: ${o.referrer}` : '',
    '',
    `Follow the visit: ${link}`,
  ]
    .filter((l, i, a) => l !== '' || a[i - 1] !== '')
    .join('\n');
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: 'Portfolio Analytics <onboarding@resend.dev>',
      to: [process.env.ALERT_EMAIL || 'fadidevstudio@gmail.com'],
      subject: `Your ref link "${o.ref}" was just opened`,
      text,
    }),
  });
}
