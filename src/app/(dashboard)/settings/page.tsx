'use client';

'use client';

import Link from 'next/link';
import { Settings as SettingsIcon, ShieldCheck, Sparkles, UserCircle2 } from 'lucide-react';
import { useLocalAuth } from '@/components/local-auth-provider';

const settings = [
  { label: 'Voice safety', value: 'Enabled' },
  { label: 'Fallback handling', value: 'Smart routing' },
  { label: 'Webhook logging', value: 'Active' },
];

export default function SettingsPage() {
  const { user, signOut } = useLocalAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Settings</p>
        <h1 className="text-3xl font-semibold text-white">Control center preferences</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.85fr]">
        <div className="card space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-accent/10 p-2 text-accent"><SettingsIcon className="h-4 w-4" /></div>
            <div>
              <p className="font-medium text-white">Workspace configuration</p>
              <p className="text-sm text-muted">Tune how your agents behave and how calls escalate.</p>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {settings.map((setting) => (
              <div key={setting.label} className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <p className="text-sm text-muted">{setting.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{setting.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card space-y-5 border border-white/10 bg-[#08090A] p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/5 text-white">
              <UserCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">Local profile</p>
              <p className="text-2xl font-semibold text-white">{user?.name ?? 'Guest user'}</p>
            </div>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#090A0C] p-4">
            <div>
              <p className="text-sm text-muted">Email</p>
              <p className="mt-1 text-sm font-medium text-white">{user?.email ?? 'Not signed in'}</p>
            </div>
            <div>
              <p className="text-sm text-muted">Account type</p>
              <p className="mt-1 text-sm font-medium text-white">Local-only</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="/profile" className="inline-flex items-center justify-center rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm text-text transition hover:bg-accent/20">
              View profile
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-muted">
          <ShieldCheck className="h-4 w-4 text-cyan" />
          <span className="text-sm">Security posture</span>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#08090A] p-4">
          <Sparkles className="h-4 w-4 text-accent" />
          <p className="text-sm text-muted">All deployment keys are encrypted and your latest audit passed.</p>
        </div>
      </div>
    </div>
  );
}
