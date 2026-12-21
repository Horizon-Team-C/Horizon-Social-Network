import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { timeAgo } from '../../lib/format';
import Avatar from '../ui/Avatar';
import Input from '../ui/Input';
import { SearchIcon } from '../ui/appIcons';

export default function ConversationList({ activeId }) {
  const { me, connectionsOf, userOf, threadWith } = useAppData();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const rows = connectionsOf(me.id)
    .map((id) => {
      const thread = threadWith(id);
      return {
        user: userOf(id),
        last: thread.messages[thread.messages.length - 1],
        unread: thread.unread?.[me.id] || 0,
      };
    })
    .filter((row) => row.user && row.user.fullName.toLowerCase().includes(q))
    .sort((a, b) => (b.last?.at || 0) - (a.last?.at || 0) || a.user.fullName.localeCompare(b.user.fullName));

  return (
    <>
      <div className="border-b border-[#EAF1FF] p-4">
        <h1 className="hz-heading mb-3 text-xl text-[#0F1F5C]">Messages</h1>
        <Input
          id="chat-search"
          icon={<SearchIcon className="h-4 w-4" />}
          placeholder="Search your connections"
          aria-label="Search your connections"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <ul data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto p-2">
        {rows.length === 0 && (
          <li className="p-4 text-center text-sm text-slate-600">
            {q ? 'Nobody matches your search.' : 'Connect with people to start chatting.'}{' '}
            {!q && (
              <a href="#/connections" className="font-bold text-[#1D4ED8] hover:underline">
                Find people
              </a>
            )}
          </li>
        )}
        {rows.map(({ user, last, unread }) => {
          const active = user.id === activeId;
          return (
            <li key={user.id}>
              <a
                href={`#/messages/${user.id}`}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  active ? 'bg-[#EAF1FF]' : 'hover:bg-[#F4F8FF]'
                }`}
              >
                <Avatar name={user.fullName} seed={user.id} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-[#0F1F5C]">{user.fullName}</span>
                    {last && <span className="shrink-0 text-[11px] text-slate-600">{timeAgo(last.at)}</span>}
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className={`truncate text-xs ${unread ? 'font-bold text-slate-800' : 'text-slate-600'}`}>
                      {last ? `${last.from === me.id ? 'You: ' : ''}${last.text}` : 'Say hello'}
                    </span>
                    {unread > 0 && (
                      <span className="shrink-0 rounded-full bg-[#FDB813] px-1.5 text-[11px] font-extrabold leading-4 text-[#0F1F5C]">
                        {unread}
                        <span className="sr-only"> unread</span>
                      </span>
                    )}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}