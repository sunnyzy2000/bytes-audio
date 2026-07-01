'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { BarChart3, Bot, ContactRound, Headphones, PhoneCall, Radio, Settings, ShieldCheck, UserCircle2, Wallet } from 'lucide-react';
import { useLocalAuth } from '@/components/local-auth-provider';

const navItems = [
  { href: '/agents', label: 'My Agents', icon: Bot },
  { href: '/calls', label: 'Call Logs', icon: PhoneCall },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/numbers', label: 'Phone Numbers', icon: Radio },
  { href: '/contacts', label: 'Contacts', icon: ContactRound },
  { href: '/billing', label: 'Billing', icon: Wallet },
  { href: '/profile', label: 'Profile', icon: UserCircle2 },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user } = useLocalAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-text">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-border bg-[#08090A] px-4 py-4 lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between lg:block">
            <a href="/" className="flex items-center gap-3 px-2 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan font-semibold">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'B'}
              </div>
              <div>
                <p className="font-semibold text-white">Bytes Audio</p>
                <p className="text-sm text-muted">Control center</p>
              </div>
            </a>
          </div>
          {isAuthenticated ? (
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-muted">
              <p className="font-semibold text-white">Signed in</p>
              <p>{user?.name ?? 'Agent user'}</p>
              <p className="truncate text-xs text-white/70">{user?.email ?? 'Local-only session'}</p>
            </div>
          ) : null}
          <nav className="mt-6 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted transition hover:bg-surface3 hover:text-white">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-white">Agent health</p>
                <p className="text-sm text-muted">All channels healthy</p>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
