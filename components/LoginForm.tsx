'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/auth-actions';

export default function LoginForm() {
  const [error, action, pending] = useActionState(authenticate, undefined);
  return <form action={action} className="mt-8 space-y-6" aria-busy={pending}>
    <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label><input id="email" name="email" type="email" autoComplete="username" required maxLength={254} className="w-full border border-line bg-paper px-4 py-3" aria-describedby={error ? 'login-error' : undefined} /></div>
    <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required className="w-full border border-line bg-paper px-4 py-3" aria-describedby={error ? 'login-error' : undefined} /></div>
    <div id="login-error" aria-live="polite" aria-atomic="true">{error && <p className="text-sm text-danger">{error}</p>}</div>
    <button type="submit" disabled={pending} className="button disabled:cursor-progress disabled:opacity-60">{pending ? 'Signing in…' : 'Sign in'}</button>
  </form>;
}
