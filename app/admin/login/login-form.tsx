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
          className="mt-1.5 w-full rounded-[10px] border border-[#D9DFDA] bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-lime"
        />
      </label>
      {state?.error && (
        <p id="login-error" role="alert" className="text-[14px] text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="w-full rounded-[10px] bg-forest py-2.5 text-[15px] font-semibold text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 disabled:opacity-60">
        {pending ? 'Checking…' : 'Log in'}
      </button>
    </form>
  );
}
