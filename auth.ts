import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';
import { neon } from '@neondatabase/serverless';
import { z } from 'zod';
import { authConfig } from './auth.config';

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(12).refine((value) => Buffer.byteLength(value, 'utf8') <= 72),
});

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [Credentials({
    credentials: { email: { type: 'email' }, password: { type: 'password' } },
    async authorize(credentials) {
      const parsed = credentialsSchema.safeParse(credentials);
      if (!parsed.success) return null;
      const url = process.env.DATABASE_URL;
      if (!url) throw new Error('Authentication database is not configured.');
      const sql = neon(url);
      const rows = await sql`SELECT id, email, password_hash FROM bishopric_users WHERE email = ${parsed.data.email} LIMIT 1`;
      const user = rows[0];
      if (!user || !await compare(parsed.data.password, user.password_hash)) return null;
      return { id: String(user.id), email: user.email };
    },
  })],
});
