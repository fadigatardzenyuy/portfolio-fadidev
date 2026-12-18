'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { passwordMatches, SESSION_COOKIE, SESSION_TTL_MS, signSession } from '@/lib/analytics/session';

/** Checks the password against ADMIN_PASSWORD and starts a 30-day session. */
export async function login(_prev: { error?: string } | undefined, form: FormData): Promise<{ error?: string }> {
  const password = String(form.get('password') ?? '');
  const secret = process.env.ADMIN_SECRET;
  if (!secret || !passwordMatches(password, process.env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: 'Wrong password.' };
  }
  (await cookies()).set(SESSION_COOKIE, signSession(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_MS / 1000,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/admin/login');
}
