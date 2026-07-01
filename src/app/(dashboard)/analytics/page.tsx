import { Activity, BarChart3, Clock3 } from 'lucide-react';

const summaries = [
  { label: 'Resolution rate', value: '94%', detail: '+4.2% vs last week' },
  { label: 'Avg. wait time', value: '12s', detail: '-2.1s improved' },
  { label: 'Bookings captured', value: '86', detail: '24 this week' },
];

const trends = [
  { label: 'Voice quality', value: '98%', tone: 'Excellent' },
  { label: 'Fallback rate', value: '2.1%', tone: 'Low' },
  { label: 'Customer satisfaction', value: '4.8/5', tone: 'Strong' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Analytics</p>
        <h1 className="text-3xl font-semibold text-white">Performance at a glance</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {summaries.map((item) => (
          <div key={item.label} className="card">
            <div className="flex items-center gap-2 text-muted">
              <BarChart3 className="h-4 w-4 text-cyan" />
              <span className="text-sm">{item.label}</span>
            </div>
            <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
            <p className="mt-2 text-sm text-muted">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Conversation insights</p>
              <h2 className="text-xl font-semibold text-white">Weekly activity</h2>
            </div>
            <div className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-sm text-accent">Live</div>
          </div>
          <div className="mt-6 space-y-4">
            {[120, 98, 144, 166, 188, 176, 204].map((value, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>Day {index + 1}</span>
                  <span>{value} calls</span>
                </div>
                <div className="h-2 rounded-full bg-[#08090A]">
                  <div className="h-2 rounded-full bg-gradient-to-r from-accent to-cyan" style={{ width: `${(value / 220) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-cyan/10 p-2 text-cyan"><Activity className="h-4 w-4" /></div>
            <div>
              <p className="font-medium text-white">Health score</p>
              <p className="text-sm text-muted">Operational benchmark</p>
            </div>
          </div>
          <div className="space-y-3">
            {trends.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted">{item.label}</p>
                  <span className="text-sm text-accent">{item.tone}</span>
                </div>
                <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-muted">
            <Clock3 className="h-4 w-4 text-cyan" />
            Next review in 24 hours
          </div>
        </div>
      </div>
    </div>
  );
}
