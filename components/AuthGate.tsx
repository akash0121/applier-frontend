'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/app/auth-context';

const PUBLIC_PATHS = ['/login', '/signup'];

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!user && !PUBLIC_PATHS.includes(pathname)) {
      router.replace('/login');
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center font-mono text-sm text-mute">
        loading session…
      </div>
    );
  }

  if (!user && !PUBLIC_PATHS.includes(pathname)) return null;

  return <>{children}</>;
}
