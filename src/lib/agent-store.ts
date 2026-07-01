export type AgentPersona = 'receptionist' | 'companion';
export type AgentDeployment = 'browser' | 'twilio';

export interface Agent {
  id: string;
  name: string;
  type: string;
  voice: string;
  status: 'Active' | 'Draft';
  persona: AgentPersona;
  deployment: AgentDeployment;
  intro: string;
  createdAt: string;
}

export interface CallTranscriptLine {
  speaker: 'Caller' | 'Agent';
  text: string;
}

export interface CallNoteEntry {
  id: string;
  text: string;
  createdAt: string;
}

export interface CallLogEntry {
  id: string;
  agent: string;
  outcome: string;
  duration: string;
  createdAt: string;
  summary: string;
  sentiment: 'Positive' | 'Neutral' | 'Needs follow-up';
  noteHistory: CallNoteEntry[];
  transcript: CallTranscriptLine[];
}

const AGENT_STORAGE_KEY = 'bytes-audio-agents';
const CALL_STORAGE_KEY = 'bytes-audio-calls';

type MemoryStore = Record<string, unknown>;
const memoryStore = (globalThis as typeof globalThis & { __bytesAudioStore?: MemoryStore }).__bytesAudioStore ??= {};

const sampleAgents: Agent[] = [
  {
    id: 'agent-sophia',
    name: 'Sophia',
    type: 'AI Receptionist',
    voice: 'Evelyn',
    status: 'Active',
    persona: 'receptionist',
    deployment: 'twilio',
    intro: 'How can I help you today?',
    createdAt: '2026-07-01T00:00:00.000Z',
  },
  {
    id: 'agent-mina',
    name: 'Mina',
    type: 'AI Companion',
    voice: 'Mina',
    status: 'Draft',
    persona: 'companion',
    deployment: 'browser',
    intro: 'I am here to keep you company and help you think through anything.',
    createdAt: '2026-07-01T00:05:00.000Z',
  },
];

const sampleCalls: CallLogEntry[] = [
  {
    id: 'CL-1042',
    agent: 'Sophia',
    outcome: 'Completed',
    duration: '4m 12s',
    createdAt: '2026-07-01T00:20:00.000Z',
    summary: 'Confirmed a Wednesday appointment at 10AM.',
    sentiment: 'Positive',
    noteHistory: [
      {
        id: 'note-1',
        text: 'Caller was happy with the appointment confirmation.',
        createdAt: '2026-07-01T00:21:00.000Z',
      },
    ],
    transcript: [
      { speaker: 'Caller', text: 'Hi, I’m calling about my appointment for next week.' },
      { speaker: 'Agent', text: 'Sure, I can help with that. Which day works best?' },
      { speaker: 'Caller', text: 'Wednesday morning would be ideal.' },
      { speaker: 'Agent', text: 'I’ll reserve a slot for 10AM and send a confirmation.' },
    ],
  },
  {
    id: 'CL-1041',
    agent: 'Mina',
    outcome: 'Queued',
    duration: '1m 08s',
    createdAt: '2026-07-01T00:15:00.000Z',
    summary: 'Opened a billing inquiry and queued for follow-up.',
    sentiment: 'Needs follow-up',
    noteHistory: [
      {
        id: 'note-2',
        text: 'Review billing details and confirm next steps with finance.',
        createdAt: '2026-07-01T00:16:00.000Z',
      },
    ],
    transcript: [
      { speaker: 'Caller', text: 'Hello, I have a quick question about my last bill.' },
      { speaker: 'Agent', text: 'I’m here to help. Can you tell me the bill amount?' },
      { speaker: 'Caller', text: 'It was for the consultation last Tuesday.' },
      { speaker: 'Agent', text: 'I’ll review that and get back to you shortly.' },
    ],
  },
];

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as T;
        memoryStore[key] = parsed;
        return parsed;
      }
    } catch {
      // fall back to memory store below
    }
  }

  const cachedValue = memoryStore[key];
  if (cachedValue !== undefined) {
    return cachedValue as T;
  }

  return fallback;
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // continue with memory fallback
    }
  }

  memoryStore[key] = value;
}

export function getStoredAgents(): Agent[] {
  const stored = readStorage<Agent[]>(AGENT_STORAGE_KEY, []);
  return stored.length > 0 ? stored : sampleAgents;
}

export function saveAgent(agent: Agent) {
  const nextAgents = [agent, ...getStoredAgents().filter((existing) => existing.id !== agent.id)];
  writeStorage(AGENT_STORAGE_KEY, nextAgents);
  return nextAgents;
}

export function getStoredCalls(): CallLogEntry[] {
  const stored = readStorage<(CallLogEntry & { notes?: string })[]>(CALL_STORAGE_KEY, []);
  const normalized = stored.map((call) => ({
    ...call,
    noteHistory:
      call.noteHistory ??
      (call.notes
        ? [{ id: `note-${Date.now()}`, text: call.notes, createdAt: new Date().toISOString() }]
        : []),
  }));
  return normalized.length > 0 ? normalized : sampleCalls;
}

export function saveCallLog(entry: CallLogEntry) {
  const nextCalls = [entry, ...getStoredCalls().filter((existing) => existing.id !== entry.id)];
  writeStorage(CALL_STORAGE_KEY, nextCalls);
  return nextCalls;
}

export function createAgentSeed(name: string, persona: AgentPersona, deployment: AgentDeployment, voice: string, intro: string): Agent {
  return {
    id: `agent-${Date.now()}`,
    name,
    type: persona === 'receptionist' ? 'AI Receptionist' : 'AI Companion',
    voice,
    status: 'Active',
    persona,
    deployment,
    intro,
    createdAt: new Date().toISOString(),
  };
}

export function createCallLog(agent: Agent): CallLogEntry {
  const transcript: CallTranscriptLine[] = agent.persona === 'receptionist'
    ? [
        { speaker: 'Caller', text: 'Hello, I need help booking an appointment.' },
        { speaker: 'Agent', text: 'Absolutely, I can take care of that. What day works for you?' },
        { speaker: 'Caller', text: 'Thursday afternoon is best.' },
        { speaker: 'Agent', text: 'Great. I’ll reserve a Thursday slot and confirm it now.' },
      ]
    : [
        { speaker: 'Caller', text: 'Hi, I’m feeling a bit overwhelmed today.' },
        { speaker: 'Agent', text: 'I’m here with you. What’s been on your mind lately?' },
        { speaker: 'Caller', text: 'I’ve had trouble sleeping and staying focused.' },
        { speaker: 'Agent', text: 'Let’s explore one small step you can take right now.' },
      ];

  return {
    id: `CL-${Math.floor(Date.now() / 1000)}`,
    agent: agent.name,
    outcome: agent.deployment === 'twilio' ? 'Completed' : 'Queued',
    duration: agent.persona === 'receptionist' ? '3m 41s' : '2m 09s',
    createdAt: new Date().toISOString(),
    summary: agent.persona === 'receptionist'
      ? 'Booked an appointment and confirmed details.'
      : 'Captured an emotional check-in for follow-up support.',
    sentiment: agent.persona === 'receptionist' ? 'Positive' : 'Neutral',
    noteHistory: [
      {
        id: `note-${Date.now()}`,
        text: agent.persona === 'receptionist'
          ? 'Appointment details were confirmed and no further action needed.'
          : 'Check in with caller after the initial support session.',
        createdAt: new Date().toISOString(),
      },
    ],
    transcript,
  };
}
