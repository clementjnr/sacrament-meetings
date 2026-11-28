'use server';

import { AuthError } from 'next-auth';
import { signIn } from '@/auth';
import { redirect } from 'next/navigation';

export type LoginState = { message: string };

export async function authenticate(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return { message: 'Enter your email and password.' };
  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: String(formData.get('callbackUrl') ?? '/admin/meetings/new'),
    });
  } catch (error) {
    if (error instanceof AuthError) return { message: 'Email or password is incorrect.' };
    throw error;
  }
  redirect('/admin/meetings/new');
}
