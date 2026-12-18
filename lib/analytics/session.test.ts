import { describe, expect, it } from 'vitest';
import { passwordMatches, signSession, verifySession } from './session';

describe('admin session', () => {
  const secret = 'test-secret-that-is-long-enough';
  const now = new Date('2026-12-18T12:00:00Z').getTime();

  it('accepts its own token until it expires', () => {
    const t = signSession(secret, now, 60_000);
    expect(verifySession(t, secret, now + 30_000)).toBe(true);
    expect(verifySession(t, secret, now + 61_000)).toBe(false);
  });

  it('rejects tampered, foreign or empty tokens', () => {
    const t = signSession(secret, now, 60_000);
    const [exp, sig] = t.split('.');
    expect(verifySession(`${Number(exp) + 999999}.${sig}`, secret, now)).toBe(false);
    expect(verifySession(t, 'another-secret-entirely-xxxxx', now)).toBe(false);
    for (const bad of ['', 'abc', '1.2.3', undefined]) expect(verifySession(bad, secret, now)).toBe(false);
  });

  it('refuses to work without a real secret', () => {
    expect(verifySession(signSession('short', now, 60_000), 'short', now)).toBe(false);
  });

  it('checks the password in constant time and never matches an unset password', () => {
    expect(passwordMatches('hunter2', 'hunter2')).toBe(true);
    expect(passwordMatches('hunter3', 'hunter2')).toBe(false);
    expect(passwordMatches('', '')).toBe(false);
    expect(passwordMatches('x', undefined)).toBe(false);
  });
});
