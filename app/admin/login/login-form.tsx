'use client';

import { useActionState } from 'react';

import { login } from '../actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-6 space-y-3">
      <label className="block">
        <span className="text-[14px] font-medium text-ink">Password</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={state?.error ? 'true' : undefined}
          aria-describedby={state?.error ? 'login-error' : undefined}
          className="mt-1.5 w-full rounded-[12px] border border-hairline bg-paper px-4 py-3 text-[15px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-lime"
        />
      </label>
      {state?.error && (
        <p id="login-error" role="alert" className="text-[14px] text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="w-full rounded-full bg-forest py-3 text-[15px] font-semibold text-paper disabled:opacity-60">
        {pending ? 'Checking…' : 'Log in'}
      </button>
    </form>
  );
}
