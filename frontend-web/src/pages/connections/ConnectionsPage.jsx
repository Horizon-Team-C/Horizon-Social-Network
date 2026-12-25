import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { ROLE_LABELS } from '../../data/users';
import PageHeader from '../../components/layout/PageHeader';
import Tabs from '../../components/ui/Tabs';
import Input from '../../components/ui/Input';
import EmptyState from '../../components/ui/EmptyState';
import { SearchIcon } from '../../components/ui/appIcons';
import PersonCard from '../../components/connections/PersonCard';

const ROLE_TABS = [
  { key: 'all', label: 'Everyone' },
  { key: 'student', label: 'Students' },
  { key: 'teacher', label: 'Teachers' },
  { key: 'staff', label: 'Admin staff' },
];

const GRID = 'grid gap-3 md:grid-cols-2 2xl:grid-cols-3';

export default function ConnectionsPage() {
  const { me, people, incomingRequests, sentRequests, connectionsOf } = useAppData();
  const [tab, setTab] = useState(incomingRequests.length > 0 ? 'requests' : 'discover');
  const [role, setRole] = useState('all');
  const [query, setQuery] = useState('');

  const connected = connectionsOf(me.id);

  const q = query.trim().toLowerCase();
  const results = people
    .filter((p) => p.id !== me.id)
    .filter((p) => role === 'all' || p.role === role)
    .filter((p) => [p.fullName, p.roleDetail, ROLE_LABELS[p.role]].join(' ').toLowerCase().includes(q));

  const tabs = [
    { key: 'discover', label: 'Discover' },
    { key: 'requests', label: 'Requests', count: incomingRequests.length, highlight: true },
    { key: 'mine', label: 'My connections', count: connected.length },
  ];

  return (
    <div>
      <PageHeader title="Connections" subtitle="Find classmates, teachers and staff, and keep your campus circle close." />
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Connections sections" className="mb-4" />

      {tab === 'discover' && (
        <div className="space-y-4">
          <Input
            id="member-search"
            icon={<SearchIcon className="h-4 w-4" />}
            placeholder="Search by name, major or role"
            aria-label="Search members"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Tabs tabs={ROLE_TABS} value={role} onChange={setRole} size="sm" label="Filter by role" />

          {results.length === 0 ? (
            <EmptyState title="No one found" text="Try another name, major or role." />
          ) : (
            <div className={GRID}>
              {results.map((person) => (
                <PersonCard key={person.id} userId={person.id} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'requests' && (
        <div className="space-y-6">
          <section aria-labelledby="received-title">
            <h2 id="received-title" className="hz-heading mb-3 text-lg text-[#0F1F5C]">
              Received
            </h2>
            {incomingRequests.length === 0 ? (
              <EmptyState title="No requests right now" text="When someone wants to connect, you will see it here." />
            ) : (
              <div className={GRID}>
                {incomingRequests.map((id) => (
                  <PersonCard key={id} userId={id} />
                ))}
              </div>
            )}
          </section>

          {sentRequests.length > 0 && (
            <section aria-labelledby="sent-title">
              <h2 id="sent-title" className="hz-heading mb-3 text-lg text-[#0F1F5C]">
                Sent
              </h2>
              <div className={GRID}>
                {sentRequests.map((id) => (
                  <PersonCard key={id} userId={id} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {tab === 'mine' &&
        (connected.length === 0 ? (
          <EmptyState title="No connections yet" text="Head to Discover and say hi to someone.">
            <button
              type="button"
              onClick={() => setTab('discover')}
              className="cursor-pointer rounded-full bg-[#1D4ED8] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              Discover people
            </button>
          </EmptyState>
        ) : (
          <div className={GRID}>
            {connected.map((id) => (
              <PersonCard key={id} userId={id} allowRemove />
            ))}
          </div>
        ))}
    </div>
  );
}