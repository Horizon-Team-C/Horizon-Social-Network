import { useState } from 'react';
import Avatar from '../ui/Avatar';
import HootPeek from '../ui/HootPeek';
import MiniButton from '../ui/MiniButton';
import { Star } from '../auth/Doodles';

const MAX = 500;

// Plain-text post box. Hoot peeks over the top edge.
// `clubs`: lets the author choose where to post. `lockedClubId`: posts always go to that club.
export default function Composer({
  user,
  clubs = [],
  lockedClubId = null,
  placeholder = "What's happening on campus?",
  onPost,
  className = '',
}) {
  const [text, setText] = useState('');
  const [clubId, setClubId] = useState('');
  const canPost = text.trim().length > 0;

  const submit = (e) => {
    e.preventDefault();
    if (!canPost) return;
    onPost(text, lockedClubId ?? (clubId || null));
    setText('');
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') submit(e);
  };

  return (
    <section className={`relative ${className}`}>
      <HootPeek className="absolute bottom-full right-8 sm:right-12" />
      <Star className="hz-doodle hz-twinkle -left-2 -top-2 z-10 w-6" />

      <form
        onSubmit={submit}
        className="rounded-2xl bg-white p-3.5 shadow-[0_10px_30px_-18px_rgba(30,64,175,0.35)] ring-1 ring-[#DBE5F7]"
      >
        <div className="flex gap-3">
          <Avatar name={user.fullName} seed={user.id} />
          <div className="min-w-0 flex-1">
            <label htmlFor="composer-text" className="sr-only">
              Write a post
            </label>
            <textarea
              id="composer-text"
              rows={2}
              maxLength={MAX}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="w-full resize-none rounded-xl border border-transparent bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-600 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/20"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              {clubs.length > 0 && !lockedClubId ? (
                <div>
                  <label htmlFor="composer-club" className="sr-only">
                    Post to
                  </label>
                  <select
                    id="composer-club"
                    value={clubId}
                    onChange={(e) => setClubId(e.target.value)}
                    className="cursor-pointer rounded-full bg-[#FFF6DA] px-3 py-1.5 text-xs font-bold text-[#7A5200] ring-1 ring-[#FDB813]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <option value="">Post to everyone</option>
                    {clubs.map((club) => (
                      <option key={club.id} value={club.id}>
                        Post to {club.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600" aria-live="polite">
                  {text.length}/{MAX}
                </span>
                <MiniButton type="submit" size="md" disabled={!canPost}>
                  Post
                </MiniButton>
              </div>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}