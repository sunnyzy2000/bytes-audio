'use client';

import Link from 'next/link';
import { ArrowRight, PlayCircle, Mic, ShieldCheck, Sparkles, Radio } from 'lucide-react';

const features = [
  {
    title: 'Ultra-low latency voice AI',
    description: 'Real-time conversations with streaming STT, LLM, and TTS orchestration.',
    icon: Radio,
  },
  {
    title: 'Premium receptionist workflows',
    description: 'Route calls, book appointments, take messages, and keep your business moving.',
    icon: ShieldCheck,
  },
  {
    title: 'Warm companion experiences',
    description: 'Create emotionally aware, safe, and engaging voice companions for personal use.',
    icon: Sparkles,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(108,92,231,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(0,212,255,0.14),transparent_28%)]">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 lg:px-8">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan text-lg font-semibold">B</div>
            <div>
              <p className="font-semibold text-text">Bytes Audio</p>
              <p className="text-sm text-muted">AI voice agents, reimagined</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a href="#features" className="transition hover:text-text">Features</a>
            <a href="#demo" className="transition hover:text-text">Demo</a>
            <Link href="/agents" className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-text transition hover:bg-accent/20">Launch app</Link>
          </nav>
        </header>

        <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-sm text-cyan">
              <Mic className="h-4 w-4" />
              Real voice conversations with human-like pacing
            </div>
            <h1 className="max-w-2xl font-display text-5xl font-semibold leading-tight text-white sm:text-6xl">
              AI voices that actually sound human.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Deploy an AI receptionist or AI companion in minutes. Real conversations, premium voice quality, and production-grade call workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/agents/new" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-white shadow-glow transition hover:bg-[#7B6CF0]">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#demo" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-text transition hover:bg-white/10">
                <PlayCircle className="h-4 w-4" /> Hear a demo
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted">
              <span>• Twilio telephony</span>
              <span>• ElevenLabs + Deepgram</span>
              <span>• Live transcripts</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-accent/25 via-cyan/10 to-transparent blur-3xl" />
            <div className="card relative overflow-hidden rounded-[24px] border-white/10 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Live call preview</p>
                  <p className="text-lg font-semibold text-white">Sophia • Downtown Dental</p>
                </div>
                <div className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-sm text-success">Live</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan">
                    <div className="absolute inset-0 rounded-full animate-pulse border border-cyan/40" />
                    <Mic className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Agent is listening</p>
                    <p className="text-sm text-muted">Streaming voice and transcript in real time</p>
                  </div>
                </div>
                <div className="h-24 rounded-xl border border-white/10 bg-[linear-gradient(90deg,rgba(0,212,255,0.18),rgba(108,92,231,0.22))] p-4">
                  <div className="flex h-full items-end gap-1">
                    {[11, 22, 18, 35, 20, 30, 14, 24, 13, 32, 18, 26].map((height, index) => (
                      <div key={index} className="w-full rounded-full bg-cyan/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted">“Hello, thank you for calling Downtown Dental. How can I help today?”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan">Features</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Designed for premium voice experiences at scale.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="card overflow-hidden rounded-[24px] border-white/10">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan">Demo</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Hear the experience in action.</h2>
              <p className="mt-4 text-muted">A short preview of the response quality, pacing, and warmth that your brand can deliver with Bytes Audio.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Sample call</p>
                  <p className="text-sm text-muted">Receptionist • 24s</p>
                </div>
                <button className="rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">Play sample</button>
              </div>
              <div className="mt-4 h-24 rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.18),transparent_60%)]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
