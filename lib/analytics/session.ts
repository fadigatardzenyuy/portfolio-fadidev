import { createHmac, timingSafeEqual } from 'node:crypto';

export const SESSION_COOKIE = 'pf_admin';
export const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days
const MIN_SECRET = 24;

const sign = (secret: string, exp: string) => createHmac('sha256', secret).update(exp).digest('hex');
const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/** "expiry.signature": proves the holder logged in, without storing sessions anywhere. */
export function signSession(secret: string, now = Date.now(), ttl = SESSION_TTL_MS): string {
  const exp = String(now + ttl);
  return `${exp}.${sign(secret, exp)}`;
}

export function verifySession(token: string | undefined, secret: string | undefined, now = Date.now()): boolean {
  if (!token || !secret || secret.length < MIN_SECRET) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [exp, sig] = parts;
  if (!/^\d+$/.test(exp) || Number(exp) < now) return false;
  return same(sig, sign(secret, exp));
}

/** Compares the typed password with ADMIN_PASSWORD; an empty or unset password never matches. */
export function passwordMatches(input: string, expected: string | undefined): boolean {
  if (!expected || !input) return false;
  return same(input, expected);
}
