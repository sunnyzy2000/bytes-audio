import test from 'node:test';
import assert from 'node:assert/strict';
import { createAgentSeed, createCallLog, saveAgent, saveCallLog, getStoredAgents, getStoredCalls } from '../src/lib/agent-store';

test('agent and call persistence round-trip through storage', () => {
  const agent = createAgentSeed('Nova', 'receptionist', 'browser', 'Evelyn', 'How can I help?');
  saveAgent(agent);
  saveCallLog(createCallLog(agent));

  const agents = getStoredAgents();
  const calls = getStoredCalls();

  assert.ok(agents.some((entry) => entry.id === agent.id));
  assert.ok(calls.some((entry) => entry.agent === agent.name));
});
