import { Settings as SettingsIcon, ShieldCheck, Sparkles } from 'lucide-react';

const settings = [
  { label: 'Voice safety', value: 'Enabled' },
  { label: 'Fallback handling', value: 'Smart routing' },
  { label: 'Webhook logging', value: 'Active' },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Settings</p>
        <h1 className="text-3xl font-semibold text-white">Control center preferences</h1>
      </div>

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
