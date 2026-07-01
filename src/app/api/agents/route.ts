import { NextResponse } from 'next/server';
import { createAgentSeed, getStoredAgents, saveAgent } from '@/lib/agent-store';

export async function GET() {
  return NextResponse.json({ agents: getStoredAgents() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const name = typeof body?.name === 'string' && body.name.trim() ? body.name.trim() : 'Nova';
  const persona = body?.persona === 'companion' ? 'companion' : 'receptionist';
  const deployment = body?.deployment === 'twilio' ? 'twilio' : 'browser';
  const voice = typeof body?.voice === 'string' && body.voice.trim() ? body.voice.trim() : 'Evelyn';
  const intro = typeof body?.intro === 'string' && body.intro.trim() ? body.intro.trim() : 'How can I help you today?';

  const agent = createAgentSeed(name, persona, deployment, voice, intro);
  saveAgent(agent);

  return NextResponse.json({ success: true, agent });
}
