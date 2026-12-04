'use server';

import { AuthError } from 'next-auth';
import { signIn, signOut } from '@/auth';

export async function authenticate(previousState: string | undefined, formData: FormData) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/meetings',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === 'CredentialsSignin') return 'Email or password is incorrect. Please try again.';
      return 'Unable to sign in right now. Please try again later.';
    }
    throw error;
  }
}

export async function logOut() {
  await signOut({ redirectTo: '/' });
}
