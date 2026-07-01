import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const message = typeof body?.message === 'string' && body.message.trim() ? body.message.trim() : 'Thanks for calling Bytes Audio.';

  return new NextResponse(`<Response><Say>${message}</Say></Response>`, {
    headers: { 'Content-Type': 'text/xml' },
  });
}
