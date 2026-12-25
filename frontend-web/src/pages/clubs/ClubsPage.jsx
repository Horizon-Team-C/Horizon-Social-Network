import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { TONE_CLASSES, getClub } from '../../data/clubs';
import PageHeader from '../../components/layout/PageHeader';
import Tabs from '../../components/ui/Tabs';
import Avatar from '../../components/ui/Avatar';
import RoleBadge from '../../components/ui/RoleBadge';
import EmptyState from '../../components/ui/EmptyState';
import MiniButton from '../../components/ui/MiniButton';
import HootPeek from '../../components/ui/HootPeek';
import ClubCard from '../../components/clubs/ClubCard';
import Composer from '../../components/feed/Composer';
import PostCard from '../../components/feed/PostCard';
import { Sparkle, Star } from '../../components/auth/Doodles';
import { CheckIcon } from '../../components/ui/icons';
import { ArrowLeftIcon, CalendarIcon } from '../../components/ui/appIcons';

function ClubList() {
  const { clubs, myClubs } = useAppData();
  const [tab, setTab] = useState('all');

  const tabs = [
    { key: 'all', label: 'All clubs', count: clubs.length },
    { key: 'mine', label: 'My clubs', count: myClubs.length },
  ];
  const shown = tab === 'mine' ? myClubs : clubs;

  return (
    <div>
      <PageHeader title="Clubs" subtitle="Join the clubs that match your interests and follow their news." />
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Club filter" className="mb-4" />

      {shown.length === 0 ? (
        <EmptyState title="No clubs yet" text="Join a club to see it here.">
          <MiniButton variant="warm" onClick={() => setTab('all')}>
            Browse all clubs
          </MiniButton>
        </EmptyState>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((club, i) => (
            <div key={club.id} className="app-rise" style={{ '--app-delay': `${i * 50}ms` }}>
              <ClubCard club={club} />
            </div>
          ))}

          {tab === 'all' && (
            <div className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F97316]/60 bg-[#FFF7ED] p-5 text-center">
              <Sparkle className="hz-doodle hz-twinkle -right-2 -top-3 w-7" />
              <p className="hz-heading text-base text-[#9A3412]">Have an idea for a new club?</p>
              <p className="mt-1 text-xs text-slate-700">Talk to Student Affairs. They will help you get it started.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ClubDetail({ clubId }) {
  const { me, posts, userOf, membersOf, isMember, toggleClub, addPost } = useAppData();
  const club = getClub(clubId);

  if (!club) {
    return (
      <EmptyState title="Club not found" text="This club does not exist.">
        <MiniButton href="#/clubs">Back to clubs</MiniButton>
      </EmptyState>
    );
  }

  const joined = isMember(club.id);
  const lead = userOf(club.leadId);
  const members = membersOf(club.id).map(userOf).filter(Boolean);
  const feed = posts.filter((p) => p.clubId === club.id).sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div>
      <a
        href="#/clubs"
        className="mb-3 inline-flex items-center gap-1.5 rounded-full text-sm font-bold text-[#1E3A8A] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        All clubs
      </a>

      {/* Header card */}
      <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#DBE5F7]">
        <div className="relative h-24 overflow-hidden bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]">
          <span aria-hidden="true" className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-[#FDB813]" />
          <span aria-hidden="true" className="absolute right-24 top-10 h-8 w-8 rounded-full bg-[#F97316]" />
          <Star className="hz-doodle hz-twinkle left-6 top-5 w-6" />
          <HootPeek className="absolute bottom-0 right-8" />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3 p-4 pt-0">
          <div className="flex items-end gap-3">
            <Avatar
              square
              size="xl"
              initials={club.short}
              seed={club.id}
              tone={TONE_CLASSES[club.tone]}
              className="-mt-10 ring-4 ring-white"
            />
            <div className="pb-1">
              <h1 className="hz-heading text-xl text-[#0F1F5C] sm:text-2xl">{club.name}</h1>
              <span className="inline-block rounded-full bg-[#FFF6DA] px-2 py-0.5 text-[11px] font-bold text-[#7A5200] ring-1 ring-[#FDB813]/50">
                {club.category}
              </span>
            </div>
          </div>
          {joined ? (
            <MiniButton variant="soft" size="md" aria-pressed="true" onClick={() => toggleClub(club.id)}>
              <CheckIcon className="h-4 w-4" />
              Joined
            </MiniButton>
          ) : (
            <MiniButton variant="warm" size="md" aria-pressed="false" onClick={() => toggleClub(club.id)}>
              Join club
            </MiniButton>
          )}
        </div>
        <p className="px-4 pb-4 text-sm leading-relaxed text-slate-700">{club.description}</p>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Announcements */}
        <div className="min-w-0">
          <h2 className="hz-heading mb-3 text-lg text-[#0F1F5C]"># announcements</h2>

          {joined ? (
            <Composer
              user={me}
              lockedClubId={club.id}
              placeholder={`Share an update with ${club.name}`}
              onPost={addPost}
              className="mb-5 mt-12"
            />
          ) : (
            <p className="mb-4 rounded-2xl bg-[#FFF6DA] px-4 py-3 text-sm font-semibold text-[#7A5200] ring-1 ring-[#FDB813]/60">
              Join this club to post updates.
            </p>
          )}

          <div className="space-y-4">
            {feed.length === 0 ? (
              <EmptyState title="No announcements yet" text="Be the first to share news with this club." />
            ) : (
              feed.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </div>
        </div>

        {/* Side column */}
        <div className="space-y-4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
            <h2 className="hz-heading mb-3 text-base text-[#0F1F5C]">About</h2>
            <p className="flex items-start gap-2 text-sm text-slate-700">
              <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
              <span>
                <strong className="block text-[#0F1F5C]">Next event</strong>
                {club.nextEvent}
              </span>
            </p>
            {lead && (
              <p className="mt-3 text-sm text-slate-700">
                <strong className="block text-[#0F1F5C]">Club lead</strong>
                <a href={`#/profile/${lead.id}`} className="font-semibold text-[#1D4ED8] hover:underline">
                  {lead.fullName}
                </a>
              </p>
            )}
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
            <h2 className="hz-heading mb-3 text-base text-[#0F1F5C]">Members ({members.length})</h2>
            <ul className="space-y-2.5">
              {members.map((member) => (
                <li key={member.id} className="flex items-center gap-2.5">
                  <Avatar name={member.fullName} seed={member.id} size="sm" />
                  <div className="min-w-0 flex-1">
                    <a
                      href={`#/profile/${member.id}`}
                      className="block truncate text-sm font-bold text-[#0F1F5C] hover:text-[#1D4ED8]"
                    >
                      {member.fullName}
                    </a>
                  </div>
                  <RoleBadge role={member.role} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ClubsPage({ param }) {
  return param ? <ClubDetail clubId={param} /> : <ClubList />;
}