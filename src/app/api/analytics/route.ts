import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ calls: 184, avgDuration: '4m 20s', successRate: '97.4%' });
}
