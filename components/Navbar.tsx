'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, FileText, LayoutList, LogOut } from 'lucide-react';
import { useAuth } from '@/app/auth-context';

const links = [
  { href: '/jobs', label: 'Search', icon: Briefcase },
  { href: '/applications', label: 'Tracker', icon: LayoutList },
  { href: '/resume', label: 'Resume', icon: FileText },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  if (pathname === '/login' || pathname === '/signup') return null;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/jobs" className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal pulse-dot" />
          </span>
          <span className="font-display text-[17px] font-medium tracking-tight text-white">
            applier<span className="text-signal">.</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-panel text-signal' : 'text-mute hover:text-white'
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {user && (
            <>
              <span className="hidden font-mono text-xs text-mute sm:inline">{user.email}</span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-mute transition-colors hover:border-amber/40 hover:text-amber"
              >
                <LogOut size={13} /> Sign out
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
