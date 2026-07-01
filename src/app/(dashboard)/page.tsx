'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Mic, Phone, Sparkles } from 'lucide-react';
import { getStoredCalls, type CallLogEntry } from '@/lib/agent-store';

const metricCards = [
  { label: 'Calls today', value: '184', trend: '+12%' },
  { label: 'Avg. duration', value: '4m 20s', trend: '+8%' },
  { label: 'Success rate', value: '97.4%', trend: '+1.2%' },
];

export default function DashboardPage() {
  const [recentCalls, setRecentCalls] = useState<CallLogEntry[]>([]);
  const [followUpCount, setFollowUpCount] = useState(0);

  useEffect(() => {
    const calls = getStoredCalls();
    setRecentCalls(calls.slice(0, 3));
    setFollowUpCount(calls.filter((call) => call.sentiment === 'Needs follow-up').length);
  }, []);

  const liveCount = recentCalls.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Dashboard</p>
          <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
        </div>
        <Link href="/agents/new" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-medium text-white shadow-glow">
          <Mic className="h-4 w-4" /> New agent
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {metricCards.map((card) => (
          <div key={card.label} className="card">
            <p className="text-sm text-muted">{card.label}</p>
            <div className="mt-3 flex items-end justify-between">
              <p className="text-3xl font-semibold text-white">{card.value}</p>
              <span className="text-sm text-success">{card.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted">Recent activity</p>
              <h2 className="text-xl font-semibold text-white">Latest call logs</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-sm text-success">{liveCount} recent</div>
              {followUpCount > 0 && (
                <div className="rounded-full border border-amber-500 bg-amber-500/10 px-3 py-1 text-sm text-amber-300">{followUpCount} follow-up</div>
              )}
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {recentCalls.length > 0 ? (
              recentCalls.map((call) => (
                <Link
                  key={call.id}
                  href={`/calls/${call.id}`}
                  className={`block rounded-2xl border p-4 transition ${
                    call.sentiment === 'Needs follow-up'
                      ? 'border-amber-500/30 bg-amber-500/10 hover:border-amber-400'
                      : 'border-white/10 bg-[#08090A] hover:border-accent/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{call.agent}</p>
                      <p className="text-sm text-muted">{call.outcome} · {call.duration}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full border px-3 py-1 text-xs uppercase ${
                        call.sentiment === 'Positive' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300' :
                        call.sentiment === 'Needs follow-up' ? 'border-amber-500 bg-amber-500/10 text-amber-300' :
                        'border-slate-500 bg-slate-500/10 text-slate-300'
                      }`}>{call.sentiment}</span>
                      <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-sm text-cyan">View</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted line-clamp-2">{call.summary}</p>
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4 text-sm text-muted">No recent calls yet.</div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card rounded-3xl border border-amber-500/20 bg-[#08090A] p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-muted">Priorities</p>
                <h2 className="text-xl font-semibold text-white">Follow-up queue</h2>
              </div>
              <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm text-amber-300">{followUpCount} needed</div>
            </div>
            <p className="mt-4 text-sm text-muted">These calls require additional review or action based on sentiment analysis.</p>
            {followUpCount > 0 ? (
              <Link href="/calls" className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-500/15">
                View follow-up calls
              </Link>
            ) : (
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#070809] px-4 py-3 text-sm text-muted">No follow-ups are pending right now.</div>
            )}
          </div>

          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Quick actions</p>
                <h2 className="text-xl font-semibold text-white">Start from here</h2>
              </div>
            </div>
            <Link href="/agents/new" className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#08090A] p-4 transition hover:border-accent/40">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-accent/10 p-2 text-accent"><Sparkles className="h-4 w-4" /></div>
                <div>
                  <p className="font-medium text-white">Create a new agent</p>
                  <p className="text-sm text-muted">Receptionist or companion builder</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </Link>
            <Link href="/calls" className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#08090A] p-4 transition hover:border-accent/40">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-cyan/10 p-2 text-cyan"><Phone className="h-4 w-4" /></div>
                <div>
                  <p className="font-medium text-white">Review recent calls</p>
                  <p className="text-sm text-muted">Transcripts, summaries, and outcomes</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
