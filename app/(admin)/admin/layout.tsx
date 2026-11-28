import Link from 'next/link';
import type { ReactNode } from 'react';
import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect('/login?callbackUrl=%2Fadmin%2Fmeetings%2Fnew');

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <h1 className="text-lg font-bold text-slate-900">Meeting Administration</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">Signed in as {session.user.name ?? session.user.email}</span>
            <Link href="/meetings" className="font-medium text-blue-800 hover:underline">Public meetings</Link>
            <form action={async () => {
              'use server';
              await signOut({ redirectTo: '/login' });
            }}>
              <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
    </div>
  );
}
