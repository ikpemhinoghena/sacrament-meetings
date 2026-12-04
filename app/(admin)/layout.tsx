import { Suspense, type ReactNode } from 'react';
import type { Metadata } from 'next';
import { requireAuth } from '@/lib/require-auth';

export const metadata: Metadata = { robots: { index: false, follow: false } };

async function AuthorizedContent({ children }: { children: ReactNode }) {
  await requireAuth();
  return children;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-6 py-12"><Suspense fallback={<p role="status">Loading meeting planner…</p>}><AuthorizedContent>{children}</AuthorizedContent></Suspense></div>;
}
