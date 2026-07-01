import { CreditCard, Sparkles } from 'lucide-react';

const plans = [
  { name: 'Starter', price: '$49', description: 'For early-stage teams' },
  { name: 'Growth', price: '$149', description: 'For high-volume conversations' },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Billing</p>
        <h1 className="text-3xl font-semibold text-white">Plan and usage</h1>
      </div>

      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Current plan</p>
            <h2 className="text-xl font-semibold text-white">Growth</h2>
          </div>
          <div className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-sm text-accent">Active</div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.name} className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-cyan" />
                <p className="font-medium text-white">{plan.name}</p>
              </div>
              <p className="mt-3 text-sm text-muted">{plan.description}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{plan.price}<span className="text-base text-muted">/mo</span></p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-muted">
          <Sparkles className="h-4 w-4 text-cyan" />
          <span className="text-sm">Usage summary</span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
            <p className="text-sm text-muted">Included minutes</p>
            <p className="mt-2 text-2xl font-semibold text-white">10,000</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
            <p className="text-sm text-muted">Used this month</p>
            <p className="mt-2 text-2xl font-semibold text-white">7,240</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090A] p-4">
            <p className="text-sm text-muted">Next invoice</p>
            <p className="mt-2 text-2xl font-semibold text-white">Aug 1</p>
          </div>
        </div>
      </div>
    </div>
  );
}
