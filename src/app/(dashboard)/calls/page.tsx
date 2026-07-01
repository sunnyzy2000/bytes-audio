'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getStoredCalls, type CallLogEntry } from '@/lib/agent-store';

export default function CallsPage() {
  const [calls, setCalls] = useState<CallLogEntry[]>([]);
  const [filter, setFilter] = useState<'all' | 'followUp'>('all');
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const searchParams = new URLSearchParams(window.location.search);
    const initialFilter = searchParams.get('filter') === 'followUp' ? 'followUp' : 'all';
    setFilter(initialFilter);
    setCalls(getStoredCalls());
  }, []);

  const followUpCount = useMemo(() => calls.filter((call) => call.sentiment === 'Needs follow-up').length, [calls]);
  const filteredCalls = useMemo(
    () => (filter === 'followUp' ? calls.filter((call) => call.sentiment === 'Needs follow-up') : calls),
    [calls, filter]
  );

  const updateFilter = (selected: 'all' | 'followUp') => {
    setFilter(selected);
    const params = new URLSearchParams(window.location.search);

    if (selected === 'followUp') {
      params.set('filter', 'followUp');
    } else {
      params.delete('filter');
    }

    const query = params.toString();
    router.replace(query ? `?${query}` : '/calls', { scroll: false });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Call logs</p>
        <h1 className="text-3xl font-semibold text-white">Conversation history</h1>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#08090A] p-4">
        <div>
          <p className="text-sm text-muted">Filter</p>
          <h2 className="text-lg font-semibold text-white">Call sentiment</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => updateFilter('all')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === 'all' ? 'bg-accent text-white' : 'border border-white/10 bg-[#050607] text-muted'
            }`}
          >
            All calls
          </button>
          <button
            type="button"
            onClick={() => updateFilter('followUp')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === 'followUp' ? 'bg-amber-500 text-white' : 'border border-amber-500/20 bg-[#050607] text-amber-300'
            }`}
          >
            Needs follow-up ({followUpCount})
          </button>
        </div>
      </div>
      <div className="card overflow-hidden">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-muted">
            <tr>
              <th className="px-3 py-3">Call ID</th>
              <th className="px-3 py-3">Agent</th>
              <th className="px-3 py-3">Outcome</th>
              <th className="px-3 py-3">Duration</th>
              <th className="px-3 py-3">Sentiment</th>
              <th className="px-3 py-3">Summary</th>
            </tr>
          </thead>
          <tbody>
            {filteredCalls.map((call) => (
              <tr key={call.id} className="border-b border-white/5 text-text hover:bg-white/5 transition">
                <td className="px-3 py-4">
                  <Link href={`/calls/${call.id}`} className="text-accent transition hover:text-white">{call.id}</Link>
                </td>
                <td className="px-3 py-4">{call.agent}</td>
                <td className="px-3 py-4">{call.outcome}</td>
                <td className="px-3 py-4">{call.duration}</td>
                <td className="px-3 py-4">
                  <span className={`rounded-full border px-2 py-1 text-xs font-semibold uppercase ${
                    call.sentiment === 'Positive' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300' :
                    call.sentiment === 'Needs follow-up' ? 'border-amber-500 bg-amber-500/10 text-amber-300' :
                    'border-slate-500 bg-slate-500/10 text-slate-300'
                  }`}>
                    {call.sentiment}
                  </span>
                </td>
                <td className="px-3 py-4 text-muted">{call.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
