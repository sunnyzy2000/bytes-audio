'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle, Mic, ShieldCheck, Sparkles, Radio } from 'lucide-react';
import { useLocalAuth } from '@/components/local-auth-provider';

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
  const { isAuthenticated, user, signIn, signUp, signOut } = useLocalAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const sampleTranscript = [
    'Hello, thank you for calling Downtown Dental. How can I help you today?',
    'I need to reschedule my appointment for next week.',
    'Absolutely — I can move you to Thursday at 2:00 PM. Does that work?',
    'Yes, that works perfectly. Thank you!',
  ];

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    const success = mode === 'signup'
      ? await signUp({ name, email, password })
      : await signIn({ email, password });

    setIsSubmitting(false);
    setMessage(success ? (mode === 'signup' ? 'Account created locally.' : 'Signed in locally.') : 'That account could not be created or accessed.');
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const utterance = new SpeechSynthesisUtterance(sampleTranscript[0]);
    utterance.lang = 'en-US';
    utterance.rate = 1.05;
    utterance.pitch = 1.05;

    const speak = () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    };

    const stop = () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    };

    if (showSample) {
      speak();
    } else {
      stop();
    }

    return () => stop();
  }, [showSample]);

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
            {isAuthenticated ? (
              <button onClick={signOut} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-text transition hover:bg-white/10">Sign out</button>
            ) : (
              <button onClick={() => setMode('signin')} className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-text transition hover:bg-accent/20">Sign in</button>
            )}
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
              <button onClick={() => setMode(isAuthenticated ? 'signin' : 'signup')} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-white shadow-glow transition hover:bg-[#7B6CF0]">
                {isAuthenticated ? 'Open workspace' : 'Start free'} <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowSample((current) => !current)}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-text transition hover:bg-white/10"
              >
                <PlayCircle className="h-4 w-4" /> {showSample ? 'Hide demo' : 'Hear demo'}
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted">
              <span>• Twilio telephony</span>
              <span>• ElevenLabs + Deepgram</span>
              <span>• Live transcripts</span>
            </div>
            {showSample ? (
              <div className="mt-8 rounded-[32px] border border-white/10 bg-[#090A0C] p-6 shadow-glow">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan">Voice preview</p>
                    <p className="text-lg font-semibold text-white">Downtown Dental receptionist</p>
                  </div>
                  <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{isSpeaking ? 'Speaking' : 'Listening'}</span>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.18),transparent_60%)] p-5">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan">
                      <div className="absolute inset-0 rounded-full animate-pulse border border-cyan/40" />
                      <Mic className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-white">Sample voice AI response</p>
                      <p className="text-sm text-muted">Natural pace, warm tone, and clear intent</p>
                    </div>
                  </div>
                  <div className="mt-5 flex h-16 items-end gap-2">
                    {[20, 32, 24, 38, 28, 42, 30, 34].map((height, index) => (
                      <div key={index} className="flex-1 rounded-full bg-cyan/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-7 text-white">
                    “{sampleTranscript[0]}”
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-accent/25 via-cyan/10 to-transparent blur-3xl" />
            <div className="card relative overflow-hidden rounded-[24px] border-white/10 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Local account access</p>
                  <p className="text-lg font-semibold text-white">{isAuthenticated && user ? `${user.name} • Workspace ready` : 'Create or sign in locally'}</p>
                </div>
                <div className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-sm text-success">Local</div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-white/10 bg-[#08090A] p-4">
                {mode === 'signup' && (
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
                    placeholder="Your name"
                  />
                )}
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
                  placeholder="Email address"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
                  placeholder="Password"
                />
                <div className="flex items-center justify-between gap-3">
                  <button type="submit" disabled={isSubmitting} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7B6CF0] disabled:opacity-70">
                    {isSubmitting ? 'Working...' : mode === 'signup' ? 'Create account' : 'Sign in'}
                  </button>
                  <button type="button" onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')} className="text-sm text-cyan transition hover:text-cyan/80">
                    {mode === 'signin' ? 'Create account' : 'Already have one?'}
                  </button>
                </div>
                {message ? <p className="text-sm text-muted">{message}</p> : null}
              </form>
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
              <p className="mt-4 text-muted">See a sample receptionist call and the tone this local-first platform can deliver.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Voice preview</p>
                  <p className="text-sm text-muted">Receptionist • 24s</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSample((current) => !current)}
                  className="rounded-full bg-accent/10 px-4 py-2 text-sm text-accent"
                >
                  {showSample ? 'Stop demo' : 'Play demo'}
                </button>
              </div>
              {showSample ? (
                <div className="mt-4 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.16),transparent_72%)] p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan">
                      <div className="absolute inset-0 rounded-full animate-pulse border border-cyan/40" />
                      <Mic className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Listening and responding</p>
                      <p className="text-sm text-muted">Warm, human-paced voice output</p>
                    </div>
                  </div>
                  <div className="mt-4 flex h-14 items-end gap-2">
                    {[16, 28, 22, 34, 24, 40, 28].map((height, index) => (
                      <div key={index} className="flex-1 rounded-full bg-cyan/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white">“{sampleTranscript[0]}”</p>
                </div>
              ) : (
                <div className="mt-4 h-28 rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.12),transparent_60%)]" />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
