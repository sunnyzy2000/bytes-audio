'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Plus, Sparkles, Phone } from 'lucide-react';
import { getStoredAgents, type Agent } from '@/lib/agent-store';

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    setAgents(getStoredAgents());
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Agents</p>
          <h1 className="text-3xl font-semibold text-white">Your voice agents</h1>
        </div>
        <Link href="/agents/new" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-medium text-white shadow-glow">
          <Plus className="h-4 w-4" /> Create agent
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {agents.map((agent) => (
          <Link key={agent.id} href={`/agents/${agent.id}`} className="card block transition hover:border-accent/40">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-white">{agent.name}</p>
                <p className="mt-1 text-sm text-muted">{agent.type}</p>
              </div>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-sm text-accent">{agent.status}</span>
            </div>
            <p className="mt-3 text-sm text-muted">{agent.intro}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#08090A] px-3 py-2">
                <Sparkles className="h-4 w-4 text-cyan" /> {agent.voice}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#08090A] px-3 py-2">
                <Phone className="h-4 w-4 text-cyan" /> {agent.deployment === 'twilio' ? 'Twilio ready' : 'Browser ready'}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
