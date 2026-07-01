'use client';

import Link from 'next/link';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Mic, PhoneCall, Sparkles, Tag } from 'lucide-react';
import { getStoredAgents, saveAgent, type Agent } from '@/lib/agent-store';

interface AgentDetailPageProps {
  params: { id: string };
}

export default function AgentDetailPage({ params }: AgentDetailPageProps) {
  const [agent, setAgent] = useState<Agent | null>(null);
  const [name, setName] = useState('');
  const [voice, setVoice] = useState('');
  const [intro, setIntro] = useState('');
  const [status, setStatus] = useState<'Active' | 'Draft'>('Active');

  useEffect(() => {
    const stored = getStoredAgents();
    const current = stored.find((item) => item.id === params.id) ?? null;
    setAgent(current);
    if (current) {
      setName(current.name);
      setVoice(current.voice);
      setIntro(current.intro);
      setStatus(current.status);
    }
  }, [params.id]);

  if (!agent) {
    return (
      <div className="card">
        <p className="text-sm text-muted">Agent not found.</p>
        <Link href="/agents" className="mt-4 inline-flex items-center gap-2 text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to agents
        </Link>
      </div>
    );
  }

  const handleSave = () => {
    if (!agent) return;

    const updated = saveAgent({
      ...agent,
      name,
      voice,
      intro,
      status,
    });

    setAgent(updated.find((item) => item.id === agent.id) ?? agent);
    toast.success('Agent saved successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Agent details</p>
          <h1 className="text-3xl font-semibold text-white">{agent.name}</h1>
        </div>
        <Link href="/agents" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-accent transition hover:border-accent/40">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-accent/10 p-4 text-accent">
                <Mic className="h-6 w-6" />
              </div>
              <div className="grid gap-3">
                <div>
                  <p className="text-sm text-muted">Agent name</p>
                  <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none" />
                </div>
                <div>
                  <p className="text-sm text-muted">Voice</p>
                  <input value={voice} onChange={(event) => setVoice(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none" />
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <p className="text-sm text-muted">Persona</p>
                <p className="mt-2 text-white">{agent.type}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <p className="text-sm text-muted">Deployment</p>
                <p className="mt-2 text-white">{agent.deployment === 'twilio' ? 'Twilio' : 'Browser'}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-6">
            <div className="flex items-center gap-3">
              <Tag className="h-4 w-4 text-cyan" />
              <p className="text-sm text-muted">Greeting</p>
            </div>
            <textarea value={intro} onChange={(event) => setIntro(event.target.value)} rows={5} className="mt-3 w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-3 text-white outline-none" />
          </div>
        </div>

        <div className="card space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <label className="block text-sm text-muted">Status</label>
            <select value={status} onChange={(event) => setStatus(event.target.value as 'Active' | 'Draft')} className="mt-2 w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none">
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <p className="text-sm text-muted">Created</p>
            <p className="mt-2 text-white">{new Date(agent.createdAt).toLocaleString()}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Call preview</p>
                <p className="mt-1 text-white">{agent.deployment === 'twilio' ? 'Live route' : 'Browser demo'}</p>
              </div>
              <div className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-sm text-cyan">Ready</div>
            </div>
          </div>
          <button type="button" onClick={handleSave} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-white transition hover:bg-[#7B6CF0]">
            <CheckCircle2 className="h-4 w-4" /> Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
