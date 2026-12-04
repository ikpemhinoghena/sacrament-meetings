import 'server-only';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';

export async function requireAuth() {
  await connection();
  const session = await auth();
  if (!session?.user) redirect('/login');
  return session;
}
