import { NextResponse } from 'next/server';

export async function POST() {
  return new NextResponse('<Response><Say>Thanks for calling Bytes Audio.</Say></Response>', {
    headers: { 'Content-Type': 'text/xml' },
  });
}
