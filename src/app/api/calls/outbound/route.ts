import { NextResponse } from 'next/server';
import { createCallLog, getStoredAgents, saveCallLog } from '@/lib/agent-store';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const agentName = typeof body?.agentName === 'string' && body.agentName.trim() ? body.agentName.trim() : 'Nova';
  const agent = getStoredAgents().find((entry) => entry.name === agentName) ?? getStoredAgents()[0] ?? null;

  if (!agent) {
    return NextResponse.json({ success: false, message: 'No agent available for outbound call.' }, { status: 404 });
  }

  const call = createCallLog(agent);
  saveCallLog(call);

  return NextResponse.json({ success: true, message: 'Outbound call request accepted.', call });
}
