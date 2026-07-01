import { EventEmitter } from 'events';

export type Intent = 'transfer' | 'book_appointment' | 'faq' | 'greeting' | 'unknown';

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Agent {
  id: string;
  name: string;
  type: 'RECEPTIONIST' | 'COMPANION';
  systemPrompt: string;
  config: Record<string, unknown>;
}

export class CallOrchestrator {
  private sessionId: string;
  private agentConfig: Agent;
  private conversationHistory: Message[];
  private deepgramSocket: unknown;
  private elevenLabsSocket: unknown;
  private twilioStream: EventEmitter;

  constructor(agentConfig: Agent) {
    this.sessionId = crypto.randomUUID();
    this.agentConfig = agentConfig;
    this.conversationHistory = [];
    this.twilioStream = new EventEmitter();
  }

  async initialize(callSid: string, agentId: string): Promise<void> {
    this.conversationHistory.push({
      role: 'system',
      content: this.buildSystemPrompt(),
      timestamp: new Date().toISOString(),
    });
    this.twilioStream.emit('initialized', { callSid, agentId });
  }

  async handleAudioChunk(chunk: Buffer): Promise<void> {
    this.twilioStream.emit('audio', chunk);
  }

  async onTranscriptReceived(transcript: string): Promise<void> {
    const trimmed = transcript.trim();
    if (!trimmed) return;
    this.conversationHistory.push({ role: 'user', content: trimmed, timestamp: new Date().toISOString() });
    const intent = this.detectIntent(trimmed);
    if (this.agentConfig.type === 'RECEPTIONIST' && this.shouldTransfer(intent)) {
      await this.streamTTS('I can help connect you to a team member right away.');
      return;
    }
    await this.generateAgentResponse(trimmed);
  }

  async generateAgentResponse(userMessage: string): Promise<void> {
    const response = this.agentConfig.type === 'RECEPTIONIST'
      ? `Thanks for reaching out. I can help with that. ${userMessage}`
      : `I’m here with you and I’m listening. ${userMessage}`;
    this.conversationHistory.push({ role: 'assistant', content: response, timestamp: new Date().toISOString() });
    await this.streamTTS(response);
  }

  async streamTTS(text: string): Promise<void> {
    this.twilioStream.emit('tts', text);
  }

  async endCall(): Promise<void> {
    this.twilioStream.emit('ended', { sessionId: this.sessionId, transcript: this.conversationHistory });
  }

  private buildSystemPrompt(): string {
    const now = new Date();
    return [
      this.agentConfig.systemPrompt,
      `Current date: ${now.toISOString()}`,
      'Keep responses concise, natural, and suitable for voice calls.',
      this.agentConfig.type === 'COMPANION'
        ? 'You are a warm, safe, emotionally supportive companion and should not be sexual or romantic.'
        : 'You are a professional receptionist and should be efficient, accurate, and helpful.',
    ].join('\n');
  }

  private detectIntent(transcript: string): Intent {
    const text = transcript.toLowerCase();
    if (text.includes('transfer') || text.includes('speak to someone') || text.includes('agent')) return 'transfer';
    if (text.includes('book') || text.includes('appointment')) return 'book_appointment';
    if (text.includes('hours') || text.includes('price') || text.includes('location')) return 'faq';
    if (text.includes('hello') || text.includes('hi')) return 'greeting';
    return 'unknown';
  }

  private shouldTransfer(intent: Intent): boolean {
    return intent === 'transfer';
  }
}
