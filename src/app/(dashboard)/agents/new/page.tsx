'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowRight, Bot, Mic, PhoneCall, Sparkles } from 'lucide-react';
import { createAgentSeed, createCallLog, saveAgent, saveCallLog, type AgentDeployment, type AgentPersona } from '@/lib/agent-store';

const steps = [
  { title: 'Choose persona', description: 'Receptionist or companion' },
  { title: 'Configure voice', description: 'Voice, language, and style' },
  { title: 'Deploy phone flow', description: 'Twilio number and test call' },
];

const personas: Array<{
  key: AgentPersona;
  title: string;
  description: string;
  icon: typeof Bot;
  accent: string;
}> = [
  {
    key: 'receptionist',
    title: 'AI Receptionist',
    description: 'Professional call handling, booking, routing, and voicemail workflows.',
    icon: Bot,
    accent: 'border-accent/20 bg-accent/10 text-accent',
  },
  {
    key: 'companion',
    title: 'AI Companion',
    description: 'Warm, supportive, emotionally aware conversations with safe boundaries.',
    icon: Sparkles,
    accent: 'border-cyan/20 bg-cyan/10 text-cyan',
  },
];

export default function NewAgentPage() {
  const router = useRouter();
  const [selectedPersona, setSelectedPersona] = useState<AgentPersona>('receptionist');
  const [deployment, setDeployment] = useState<AgentDeployment>('browser');
  const [agentName, setAgentName] = useState('Nova');
  const [voice, setVoice] = useState('Evelyn');
  const [intro, setIntro] = useState('How can I help you today?');

  const activePersona = personas.find((persona) => persona.key === selectedPersona) ?? personas[0];

  const handleCreate = () => {
    const agent = createAgentSeed(agentName, selectedPersona, deployment, voice, intro);
    saveAgent(agent);
    saveCallLog(createCallLog(agent));
    toast.success(`${agent.name} is ready to go`);
    router.push('/agents');
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Agent Builder</p>
        <h1 className="text-3xl font-semibold text-white">Create your next voice agent</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="card space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
            <p className="text-sm text-muted">Build flow</p>
            <div className="mt-4 space-y-3">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3 rounded-xl border border-white/10 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">{index + 1}</div>
                  <div>
                    <p className="font-medium text-white">{step.title}</p>
                    <p className="text-sm text-muted">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {personas.map((persona) => {
              const Icon = persona.icon;
              const isActive = persona.key === selectedPersona;
              return (
                <button
                  key={persona.key}
                  type="button"
                  onClick={() => setSelectedPersona(persona.key)}
                  className={`rounded-2xl border p-5 text-left transition ${isActive ? persona.accent : 'border-white/10 bg-[#08090A] text-white'}`}
                >
                  <Icon className="h-8 w-8" />
                  <h2 className="mt-4 text-xl font-semibold">{persona.title}</h2>
                  <p className={`mt-2 text-sm ${isActive ? 'text-white/80' : 'text-muted'}`}>{persona.description}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-cyan/10 p-2 text-cyan"><Mic className="h-4 w-4" /></div>
              <div>
                <p className="font-medium text-white">Voice configuration</p>
                <p className="text-sm text-muted">Choose accent, language, speed, and memory settings.</p>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <label className="block text-sm text-muted">
                <span className="mb-2 block">Agent name</span>
                <input value={agentName} onChange={(event) => setAgentName(event.target.value)} className="w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none" />
              </label>
              <label className="block text-sm text-muted">
                <span className="mb-2 block">Voice</span>
                <input value={voice} onChange={(event) => setVoice(event.target.value)} className="w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none" />
              </label>
              <label className="block text-sm text-muted">
                <span className="mb-2 block">Greeting</span>
                <textarea value={intro} onChange={(event) => setIntro(event.target.value)} rows={3} className="w-full rounded-xl border border-white/10 bg-[#050607] px-3 py-2 text-white outline-none" />
              </label>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted">English</div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted">American</div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted">Warm</div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted">{activePersona.title}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-accent/10 p-2 text-accent"><PhoneCall className="h-4 w-4" /></div>
              <div>
                <p className="font-medium text-white">Phone deployment</p>
                <p className="text-sm text-muted">Provision a Twilio number or test in browser first.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => setDeployment('browser')} className={`rounded-full px-4 py-2 text-sm font-medium ${deployment === 'browser' ? 'bg-accent text-white' : 'border border-white/10 bg-white/5 text-muted'}`}>
                Test in browser
              </button>
              <button type="button" onClick={() => setDeployment('twilio')} className={`rounded-full px-4 py-2 text-sm font-medium ${deployment === 'twilio' ? 'bg-accent text-white' : 'border border-white/10 bg-white/5 text-muted'}`}>
                Connect Twilio
              </button>
            </div>
            <button type="button" onClick={handleCreate} className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-medium text-white">
              Create agent <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
