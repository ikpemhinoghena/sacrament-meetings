'use client';

import { useFormStatus } from 'react-dom';
import { logOut } from '@/lib/auth-actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="border-b-2 border-transparent pb-2 text-muted hover:border-bronze hover:text-ink disabled:cursor-progress">{pending ? 'Signing out…' : 'Sign out'}</button>;
}

export default function SignOutButton() {
  return <form action={logOut}><SubmitButton /></form>;
}
