import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    success: true,
    status: body?.status ?? 'queued',
    message: body?.message ?? 'Call status updated.',
  });
}
