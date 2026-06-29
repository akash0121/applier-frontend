'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/app/auth-context';
import { getErrorMessage } from '@/lib/api';
import { ArrowRight } from 'lucide-react';

export default function SignupPage() {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await signup(name, email, password);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-57px)] items-center justify-center bg-grid">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-card border border-line bg-panel/80 p-8 shadow-glow"
      >
        <div className="mb-1 font-mono text-xs uppercase tracking-widest text-signal">Get started</div>
        <h1 className="mb-6 font-display text-2xl font-semibold text-white">Create your account</h1>

        <label className="mb-1 block text-xs font-medium text-mute">Full name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-white outline-none focus:border-signal"
          placeholder="Jane Doe"
        />

        <label className="mb-1 block text-xs font-medium text-mute">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-white outline-none focus:border-signal"
          placeholder="you@example.com"
        />

        <label className="mb-1 block text-xs font-medium text-mute">Password</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-5 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-white outline-none focus:border-signal"
          placeholder="At least 6 characters"
        />

        {error && <p className="mb-4 text-xs text-red-400">{error}</p>}

        <button
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {busy ? 'Creating account…' : 'Create account'} <ArrowRight size={15} />
        </button>

        <p className="mt-5 text-center text-sm text-mute">
          Already have an account?{' '}
          <Link href="/login" className="text-signal hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
