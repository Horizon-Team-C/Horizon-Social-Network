import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { CLUBS, TONE_CLASSES } from '../../data/clubs';
import PageHeader from '../../components/layout/PageHeader';
import Avatar from '../../components/ui/Avatar';
import RoleBadge from '../../components/ui/RoleBadge';
import Tabs from '../../components/ui/Tabs';
import Input from '../../components/ui/Input';
import MiniButton from '../../components/ui/MiniButton';
import EmptyState from '../../components/ui/EmptyState';
import HootPeek from '../../components/ui/HootPeek';
import PostCard from '../../components/feed/PostCard';
import ConnectionButton from '../../components/connections/ConnectionButton';
import { Sparkle, Star } from '../../components/auth/Doodles';
import { PencilIcon } from '../../components/ui/appIcons';

const BIO_MAX = 240;

export default function ProfilePage({ param }) {
  const { me, userOf, posts, connectionsOf, membersOf, updateProfile, resetDemoData } = useAppData();
  const [tab, setTab] = useState('posts');
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState('');
  const [detail, setDetail] = useState('');

  const id = param || me.id;
  const user = userOf(id);
  const isMe = id === me.id;

  if (!user) {
    return (
      <EmptyState title="Profile not found" text="This member does not exist.">
        <MiniButton href="#/home">Back to home</MiniButton>
      </EmptyState>
    );
  }

  const friends = connectionsOf(id);
  const clubs = CLUBS.filter((c) => membersOf(c.id).includes(id));
  const userPosts = posts.filter((p) => p.authorId === id).sort((a, b) => b.createdAt - a.createdAt);

  const startEdit = () => {
    setBio(user.bio || '');
    setDetail(user.roleDetail || '');
    setEditing(true);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    updateProfile({ bio: bio.trim(), roleDetail: detail.trim() || user.roleDetail });
    setEditing(false);
  };

  const tabs = [
    { key: 'posts', label: 'Posts', count: userPosts.length },
    { key: 'about', label: 'About' },
  ];

  const stats = [
    ['Connections', friends.length],
    ['Clubs', clubs.length],
    ['Posts', userPosts.length],
  ];

  return (
    <div>
      {isMe && <PageHeader title="My profile" subtitle="This is how other members see you." />}

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#DBE5F7]">
        {/* Cover */}
        <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]">
          <span aria-hidden="true" className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#FDB813]" />
          <span aria-hidden="true" className="absolute right-28 top-14 h-8 w-8 rounded-full bg-[#F97316]" />
          <Star className="hz-doodle hz-twinkle left-6 top-6 w-6" />
          <Sparkle className="hz-doodle hz-twinkle left-1/3 top-12 w-5" style={{ '--delay': '-1s' }} />
          <HootPeek className="absolute bottom-0 right-10" />
        </div>

        <div className="p-4 pt-0 sm:p-5 sm:pt-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <Avatar name={user.fullName} seed={user.id} size="xl" className="-mt-12 ring-4 ring-white" />
            <div className="pb-1">
              {isMe ? (
                !editing && (
                  <MiniButton variant="soft" size="md" onClick={startEdit}>
                    <PencilIcon className="h-4 w-4" />
                    Edit profile
                  </MiniButton>
                )
              ) : (
                <ConnectionButton userId={user.id} />
              )}
            </div>
          </div>

          {editing ? (
            <form onSubmit={saveEdit} className="mt-4 space-y-3">
              <Input
                id="profile-detail"
                label={user.role === 'student' ? 'Academic major' : user.role === 'teacher' ? 'Teaching specialty' : 'Administrative role'}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                maxLength={60}
              />
              <div className="space-y-1.5">
                <label htmlFor="profile-bio" className="block text-sm font-semibold text-[#1E3A8A]">
                  Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  maxLength={BIO_MAX}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full resize-none rounded-xl border border-slate-500 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-slate-900 transition hover:border-[#1D4ED8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/20"
                />
                <p className="text-xs text-slate-600">
                  {bio.length}/{BIO_MAX} · Your name and email are verified by the admin and cannot be changed here.
                </p>
              </div>
              <div className="flex gap-2">
                <MiniButton type="submit" size="md">
                  Save changes
                </MiniButton>
                <MiniButton variant="outline" size="md" onClick={() => setEditing(false)}>
                  Cancel
                </MiniButton>
              </div>
            </form>
          ) : (
            <div className="mt-3">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="hz-heading text-2xl text-[#0F1F5C]">{user.fullName}</h1>
                <RoleBadge role={user.role} />
              </div>
              <p className="text-sm font-semibold text-slate-700">{user.roleDetail}</p>
              {user.bio && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">{user.bio}</p>}
            </div>
          )}

          <dl className="mt-4 grid max-w-md grid-cols-3 gap-2">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#F4F8FF] px-3 py-2 text-center ring-1 ring-[#DBE5F7]">
                <dd className="hz-heading text-xl text-[#1D4ED8]">{value}</dd>
                <dt className="text-xs font-semibold text-slate-700">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Profile sections" className="my-4" />

      {tab === 'posts' &&
        (userPosts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            text={isMe ? 'Share your first update from the Home page.' : `${user.fullName} has not posted yet.`}
          >
            {isMe && <MiniButton href="#/home">Go to Home</MiniButton>}
          </EmptyState>
        ) : (
          <div className="space-y-4">
            {userPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ))}

      {tab === 'about' && (
        <div className="space-y-4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
            <h2 className="hz-heading mb-3 text-base text-[#0F1F5C]">Details</h2>
            <dl className="space-y-2.5 text-sm">
              {[
                ['Email', user.email],
                ['Role', user.roleDetail],
                ['Member since', user.joined],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4">
                  <dt className="text-slate-700">{term}</dt>
                  <dd className="min-w-0 truncate text-right font-semibold text-[#0F1F5C]">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
            <h2 className="hz-heading mb-3 text-base text-[#0F1F5C]">Clubs</h2>
            {clubs.length === 0 ? (
              <p className="text-sm text-slate-600">Not part of any club yet.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {clubs.map((club) => (
                  <li key={club.id}>
                    <a
                      href={`#/clubs/${club.id}`}
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${TONE_CLASSES[club.tone]}`}
                    >
                      {club.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
            <h2 className="hz-heading mb-3 text-base text-[#0F1F5C]">Connections</h2>
            {friends.length === 0 ? (
              <p className="text-sm text-slate-600">No connections yet.</p>
            ) : (
              <ul className="flex flex-wrap gap-3">
                {friends.slice(0, 8).map((friendId) => {
                  const friend = userOf(friendId);
                  if (!friend) return null;
                  return (
                    <li key={friendId}>
                      <a
                        href={`#/profile/${friend.id}`}
                        className="flex w-20 flex-col items-center gap-1 rounded-xl p-1 text-center hover:bg-[#F4F8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        <Avatar name={friend.fullName} seed={friend.id} />
                        <span className="w-full truncate text-xs font-bold text-[#0F1F5C]">
                          {friend.fullName.replace(/^(Dr|Prof)\.?\s+/i, '').split(' ')[0]}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {isMe && (
            <section className="rounded-2xl bg-[#FFF7ED] p-4 ring-1 ring-[#F97316]/40">
              <h2 className="hz-heading text-base text-[#9A3412]">Demo data</h2>
              <p className="mb-3 mt-1 text-xs text-slate-700">
                Posts, chats and connections live in this browser only. Reset them to start fresh.
              </p>
              <MiniButton variant="outline" onClick={resetDemoData}>
                Reset demo data
              </MiniButton>
            </section>
          )}
        </div>
      )}
    </div>
  );
}