'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';
import SignOutButton from './SignOutButton';

export default function NavLinks({ authenticated }: { authenticated: boolean }): ReactElement {
  const pathname = usePathname();
  return <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
    {[['/', 'Home'], ['/meetings', 'Meetings'], ['/meetings/current', 'Current Program']].map(([href, label]) => {
      const active = href === '/meetings' ? pathname.startsWith('/meetings') && pathname !== '/meetings/current' : pathname === href;
      return <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`border-b-2 pb-2 ${active ? 'border-bronze text-ink' : 'border-transparent text-muted hover:border-bronze hover:text-ink'}`}>{label}</Link>;
    })}
    {authenticated ? <SignOutButton /> : <Link href="/login" aria-current={pathname === '/login' ? 'page' : undefined} className={`border-b-2 pb-2 ${pathname === '/login' ? 'border-bronze text-ink' : 'border-transparent text-muted hover:border-bronze hover:text-ink'}`}>Sign in</Link>}
  </nav>;
}
