'use client';

import { useLocalAuth } from '@/components/local-auth-provider';
import { ShieldCheck, Sparkles, UserCircle2 } from 'lucide-react';

export default function ProfilePage() {
  const { user, signOut } = useLocalAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Profile</p>
        <h1 className="text-3xl font-semibold text-white">Your local workspace</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_0.9fr]">
        <div className="card space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 text-white">
              <UserCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm text-muted">Signed in as</p>
              <p className="text-2xl font-semibold text-white">{user?.name ?? 'Guest user'}</p>
              <p className="mt-1 text-sm text-muted">{user?.email ?? 'No email available'}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
            <p className="text-sm text-muted">Account type</p>
            <p className="mt-2 text-lg font-semibold text-white">Local-only workspace</p>
            <p className="mt-2 text-sm leading-6 text-muted">All account data is stored in your browser and local SQLite database by default. No hosted auth provider is required.</p>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            Sign out
          </button>
        </div>

        <div className="card space-y-5 border border-white/10 bg-[#08090A] p-6">
          <div className="flex items-center gap-3 text-muted">
            <ShieldCheck className="h-5 w-5 text-cyan" />
            <p className="text-sm">Workspace health</p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
              <p className="text-sm text-muted">Profile sync</p>
              <p className="mt-2 text-lg font-semibold text-white">Local storage + SQLite</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
              <p className="text-sm text-muted">Session protection</p>
              <p className="mt-2 text-lg font-semibold text-white">Client-only authentication</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
              <p className="text-sm text-muted">Platform mode</p>
              <p className="mt-2 text-lg font-semibold text-white">Free / local-first</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-muted">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm">Next step</span>
        </div>
        <p className="mt-4 text-sm text-muted">Use this page as your local account hub. The platform is currently designed to stay free and local-first until you choose to wire in hosted providers.</p>
      </div>
    </div>
  );
}
