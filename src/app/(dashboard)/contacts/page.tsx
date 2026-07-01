import { Users } from 'lucide-react';

const contacts = [
  { name: 'Lena Ortiz', role: 'Operations Lead', status: 'Synced' },
  { name: 'Marcus Hill', role: 'Customer Success', status: 'Needs review' },
];

export default function ContactsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan">Contacts</p>
        <h1 className="text-3xl font-semibold text-white">People and accounts</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {contacts.map((contact) => (
          <div key={contact.name} className="card">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-accent/10 p-2 text-accent"><Users className="h-4 w-4" /></div>
              <div>
                <p className="font-medium text-white">{contact.name}</p>
                <p className="text-sm text-muted">{contact.role}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#08090A] p-4 text-sm text-muted">
              Sync status: <span className="text-white">{contact.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
