'use client';

import { useActionState } from 'react';
import { authenticate, type LoginState } from '@/lib/auth-actions';

const initialState: LoginState = { message: '' };

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(authenticate, initialState);
  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900"
          aria-describedby="email-help" />
        <p id="email-help" className="mt-1 text-xs text-slate-500">Use the administrator account provided for this app.</p>
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-700">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900" />
      </div>
      <p role="alert" aria-live="polite" className="text-sm text-red-700">{state.message}</p>
      <button disabled={pending} className="w-full rounded-lg bg-blue-800 px-4 py-3 font-semibold text-white hover:bg-blue-900 disabled:opacity-60">
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
