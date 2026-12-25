import { useAppData } from '../../context/AppDataContext';
import Avatar from '../ui/Avatar';
import MiniButton from '../ui/MiniButton';
import Mascot from '../auth/Mascot';
import { Sparkle } from '../auth/Doodles';
import { CheckIcon } from '../ui/icons';
import { XIcon } from '../ui/appIcons';
import { TONE_CLASSES } from '../../data/clubs';
import Card from './RailCard';

export default function RightRail() {
  const { me, people, incomingRequests, statusWith, userOf, acceptRequest, declineRequest, sendRequest, myClubs, membersOf } =
    useAppData();

  const suggestions = people.filter((p) => p.id !== me.id && statusWith(p.id) === 'none').slice(0, 3);

  return (
    <>
      <Card title="Connection requests" href="#/connections" linkLabel="See all">
        {incomingRequests.length === 0 ? (
          <p className="text-sm text-slate-600">No pending requests right now.</p>
        ) : (
          <ul className="space-y-3">
            {incomingRequests.slice(0, 3).map((id) => {
              const person = userOf(id);
              if (!person) return null;
              return (
                <li key={id} className="flex items-center gap-2.5">
                  <Avatar name={person.fullName} seed={person.id} size="sm" />
                  <div className="min-w-0 flex-1">
                    <a href={`#/profile/${person.id}`} className="block truncate text-sm font-bold text-[#0F1F5C] hover:text-[#1D4ED8]">
                      {person.fullName}
                    </a>
                    <p className="truncate text-xs text-slate-600">{person.roleDetail}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Accept ${person.fullName}`}
                    onClick={() => acceptRequest(person.id)}
                    className="app-press grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <CheckIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Decline ${person.fullName}`}
                    onClick={() => declineRequest(person.id)}
                    className="app-press grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white text-[#1E3A8A] ring-1 ring-[#BFD3FA] hover:ring-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Card title="People you may know">
        {suggestions.length === 0 ? (
          <p className="text-sm text-slate-600">You are connected with everyone. Nice!</p>
        ) : (
          <ul className="space-y-3">
            {suggestions.map((person) => (
              <li key={person.id} className="flex items-center gap-2.5">
                <Avatar name={person.fullName} seed={person.id} size="sm" />
                <div className="min-w-0 flex-1">
                  <a href={`#/profile/${person.id}`} className="block truncate text-sm font-bold text-[#0F1F5C] hover:text-[#1D4ED8]">
                    {person.fullName}
                  </a>
                  <p className="truncate text-xs text-slate-600">{person.roleDetail}</p>
                </div>
                <MiniButton variant="soft" onClick={() => sendRequest(person.id)}>
                  Connect
                </MiniButton>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="My clubs" href="#/clubs" linkLabel="Browse">
        {myClubs.length === 0 ? (
          <p className="text-sm text-slate-600">You have not joined a club yet.</p>
        ) : (
          <ul className="space-y-2">
            {myClubs.map((club) => (
              <li key={club.id}>
                <a
                  href={`#/clubs/${club.id}`}
                  className="flex items-center gap-2.5 rounded-xl p-1 hover:bg-[#F4F8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span
                    aria-hidden="true"
                    style={{ fontFamily: 'var(--hz-font-display)' }}
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[11px] font-extrabold ${TONE_CLASSES[club.tone]}`}
                  >
                    {club.short}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#0F1F5C]">{club.name}</span>
                  <span className="text-xs text-slate-600">{membersOf(club.id).length} members</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Hoot's tip: yellow sticky note */}
      <section className="relative rounded-2xl bg-[#FFF6DA] p-4 ring-1 ring-[#FDB813]">
        <Sparkle className="hz-doodle hz-twinkle -right-2 -top-3 w-7" />
        <div className="flex items-center gap-3">
          <Mascot mood="idle" className="w-14" />
          <div>
            <p className="text-sm font-extrabold text-[#7A5200]">Hoot&apos;s tip</p>
            <p className="text-xs leading-relaxed text-[#5C3D00]">
              Hi {me.fullName.replace(/^(Dr|Prof)\.?\s+/i, '').split(' ')[0]}! Say hello to someone new today. One tap sends a connection request.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}