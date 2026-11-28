import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Leader sign in | Sacrament Meeting Planner',
  description: 'Sign in to manage sacrament meeting programs.',
  openGraph: {
    title: 'Leader sign in | Sacrament Meeting Planner',
    description: 'Secure sign in for meeting leaders.',
    images: ['/opengraph-image'],
  },
};

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Leader sign in</h1>
        <p className="mt-2 mb-6 text-slate-600">Sign in to create, edit, and manage meeting programs.</p>
        <LoginForm />
      </div>
    </main>
  );
}
