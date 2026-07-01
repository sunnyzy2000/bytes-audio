import { Radio, PhoneCall } from 'lucide-react';

const numbers = [
  { label: '+1 (415) 555-0199', region: 'US', status: 'Live' },
  { label: '+44 20 7946 0958', region: 'UK', status: 'Provisioning' },
];

export default function NumbersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Phone numbers</p>
        <h1 className="text-3xl font-semibold text-white">Deploy and manage lines</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {numbers.map((number) => (
          <div key={number.label} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-cyan/10 p-2 text-cyan"><Radio className="h-4 w-4" /></div>
                <div>
                  <p className="font-medium text-white">{number.label}</p>
                  <p className="text-sm text-muted">{number.region}</p>
                </div>
              </div>
              <div className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-sm text-accent">{number.status}</div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#08090A] p-4 text-sm text-muted">
              <PhoneCall className="h-4 w-4 text-cyan" />
              Routed to Sophia receptionist
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
