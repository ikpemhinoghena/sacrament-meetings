import type { Metadata } from 'next';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Bishopric sign in',
  description: 'Sign in to manage Palm Grove Ward sacrament meeting programs.',
  robots: { index: false, follow: false },
};

async function Login() {
  await connection();
  if ((await auth())?.user) redirect('/meetings');
  return <LoginForm />;
}

export default function LoginPage() {
  return <section className="mx-auto max-w-lg px-6 py-12 sm:py-20"><p className="eyebrow">Bishopric planning</p><h1 className="mt-4 font-serif text-4xl text-navy">Sign in</h1><p className="mt-5 leading-7 text-muted">Authorized bishopric members can sign in to prepare and manage meeting programs.</p><Suspense fallback={<p role="status" className="mt-8">Loading sign in…</p>}><Login /></Suspense></section>;
}
