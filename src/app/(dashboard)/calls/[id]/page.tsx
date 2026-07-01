'use client';

import Link from 'next/link';
import { toast } from 'sonner';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock3, PhoneCall, Search, Settings2 } from 'lucide-react';
import { getStoredCalls, saveCallLog, type CallLogEntry } from '@/lib/agent-store';

interface CallDetailPageProps {
  params: { id: string };
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  return text.split(regex).map((part, index) =>
    regex.test(part) ? (
      <mark key={index} className="rounded bg-cyan/20 px-1 text-white">
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

export default function CallDetailPage({ params }: CallDetailPageProps) {
  const [call, setCall] = useState<CallLogEntry | null>(null);
  const [search, setSearch] = useState('');
  const [noteText, setNoteText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  const filteredTranscript = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!call) {
      return [];
    }

    return query
      ? call.transcript.filter((entry) => entry.text.toLowerCase().includes(query) || entry.speaker.toLowerCase().includes(query))
      : call.transcript;
  }, [call, search]);

  useEffect(() => {
    const stored = getStoredCalls();
    const current = stored.find((entry) => entry.id === params.id) ?? null;
    setCall(current);
    setNoteText('');
  }, [params.id]);

  if (!call) {
    return (
      <div className="card">
        <p className="text-sm text-muted">Call not found.</p>
        <Link href="/calls" className="mt-4 inline-flex items-center gap-2 text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to call logs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Call details</p>
          <h1 className="text-3xl font-semibold text-white">{call.id}</h1>
        </div>
        <Link href="/calls" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-accent transition hover:border-accent/40">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-6">
            <div className="flex items-center gap-3">
              <PhoneCall className="h-6 w-6 text-accent" />
              <div>
                <p className="text-sm text-muted">Agent</p>
                <p className="mt-1 text-2xl font-semibold text-white">{call.agent}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <p className="text-sm text-muted">Outcome</p>
                <p className="mt-2 text-white">{call.outcome}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
                <p className="text-sm text-muted">Duration</p>
                <p className="mt-2 text-white">{call.duration}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-6">
            <div className="flex items-center gap-3">
              <Settings2 className="h-4 w-4 text-cyan" />
              <p className="text-sm text-muted">Call notes</p>
            </div>
            <textarea
              rows={4}
              value={noteText}
              onChange={(event) => setNoteText(event.target.value)}
              className="mt-3 w-full rounded-2xl border border-white/10 bg-[#050607] px-3 py-3 text-sm text-white outline-none"
              placeholder="Add your follow-up notes here..."
            />
            <button
              type="button"
              onClick={() => {
                if (!call || !noteText.trim()) return;
                const newNote = {
                  id: `note-${Date.now()}`,
                  text: noteText.trim(),
                  createdAt: new Date().toISOString(),
                };
                const nextCall = {
                  ...call,
                  noteHistory: [newNote, ...call.noteHistory],
                };
                saveCallLog(nextCall);
                setCall(nextCall);
                setNoteText('');
                toast.success('Call note saved');
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7B6CF0]"
            >
              <CheckCircle2 className="h-4 w-4" /> Save note
            </button>

            <div className="mt-6 space-y-3 rounded-2xl bg-[#050607] p-4">
              <p className="text-sm text-muted">Note history</p>
              {call.noteHistory.length > 0 ? (
                call.noteHistory.map((note) => (
                  <div key={note.id} className="rounded-2xl border border-white/10 bg-[#0B0C0E] p-4">
                    <div className="flex items-center justify-between gap-3 text-xs text-muted">
                      <span>{new Date(note.createdAt).toLocaleString()}</span>
                      <div className="flex items-center gap-2">
                        <span>{note.id.replace('note-', 'Entry ')}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(note.id);
                            setEditingText(note.text);
                          }}
                          className="text-xs text-cyan/80"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!call) return;
                            const nextHistory = call.noteHistory.filter((n) => n.id !== note.id);
                            const nextCall = { ...call, noteHistory: nextHistory };
                            saveCallLog(nextCall);
                            setCall(nextCall);
                            toast.success('Note deleted');
                          }}
                          className="text-xs text-amber-300"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    {editingId === note.id ? (
                      <div className="mt-2">
                        <textarea
                          rows={3}
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          className="w-full rounded-2xl border border-white/10 bg-[#050607] px-3 py-2 text-sm text-white outline-none"
                        />
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (!call || !editingId) return;
                              const nextHistory = call.noteHistory.map((n) => (n.id === editingId ? { ...n, text: editingText } : n));
                              const nextCall = { ...call, noteHistory: nextHistory };
                              saveCallLog(nextCall);
                              setCall(nextCall);
                              setEditingId(null);
                              setEditingText('');
                              toast.success('Note updated');
                            }}
                            className="rounded-full bg-accent px-3 py-1 text-xs text-white"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setEditingText('');
                            }}
                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-2 text-white">{note.text}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted">No notes yet. Add a follow-up note to keep track of the next step.</p>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-6">
            <p className="text-sm text-muted">Summary</p>
            <p className="mt-3 text-white">{call.summary}</p>
          </div>
        </div>

        <div className="card space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <div className="flex items-center gap-3">
              <Clock3 className="h-4 w-4 text-cyan" />
              <p className="text-sm text-muted">Logged</p>
            </div>
            <p className="mt-2 text-white">{new Date(call.createdAt).toLocaleString()}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <p className="text-sm text-muted">Transcript</p>
            <div className="mt-4 grid gap-3">
              <label className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search transcript"
                  className="w-full rounded-2xl border border-white/10 bg-[#050607] py-3 pl-10 pr-4 text-sm text-white outline-none"
                />
              </label>
              <div className="space-y-3 rounded-2xl bg-[#050607] p-4 text-sm text-white">
                {filteredTranscript.length > 0 ? (
                  filteredTranscript.map((entry, index) => (
                    <div key={`${entry.speaker}-${index}`} className={`space-y-1 rounded-2xl p-3 ${entry.speaker === 'Agent' ? 'bg-[#0B0C0E]' : 'bg-white/5'}`}>
                      <p className="text-xs uppercase tracking-[0.25em] text-muted">{entry.speaker}</p>
                      <p>{highlightText(entry.text, search)}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted">No transcript matches found.</p>
                )}
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-5">
            <p className="text-sm text-muted">Suggested next step</p>
            <p className="mt-2 text-white">Review transcript and update the agent’s greeting or fallback handling.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
