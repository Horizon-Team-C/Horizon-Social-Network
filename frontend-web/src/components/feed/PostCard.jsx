import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { getClub } from '../../data/clubs';
import { timeAgo } from '../../lib/format';
import Avatar from '../ui/Avatar';
import RoleBadge from '../ui/RoleBadge';
import MiniButton from '../ui/MiniButton';
import { CommentIcon, HeartIcon } from '../ui/appIcons';

export default function PostCard({ post }) {
  const { me, userOf, toggleLike, addComment } = useAppData();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const author = userOf(post.authorId);
  if (!author) return null;

  const club = post.clubId ? getClub(post.clubId) : null;
  const liked = post.likedBy.includes(me.id);

  const submitComment = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addComment(post.id, draft);
    setDraft('');
  };

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
      <header className="flex items-start gap-3">
        <a href={`#/profile/${author.id}`} aria-label={`${author.fullName}'s profile`}>
          <Avatar name={author.fullName} seed={author.id} />
        </a>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <a
              href={`#/profile/${author.id}`}
              className="font-bold text-[#0F1F5C] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              {author.fullName}
            </a>
            <RoleBadge role={author.role} />
            {club && (
              <a
                href={`#/clubs/${club.id}`}
                className="rounded-full bg-[#FFF6DA] px-2 py-0.5 text-[11px] font-bold text-[#7A5200] ring-1 ring-[#FDB813]/50 hover:ring-[#FDB813]"
              >
                {club.name}
              </a>
            )}
          </div>
          <p className="text-xs text-slate-600">
            {author.roleDetail} · {timeAgo(post.createdAt)}
          </p>
        </div>
      </header>

      <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-slate-800">{post.text}</p>

      <footer className="mt-3 flex items-center gap-2 border-t border-[#EAF1FF] pt-3">
        <button
          type="button"
          onClick={() => toggleLike(post.id)}
          aria-pressed={liked}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
            liked ? 'bg-[#FFF1E6] text-[#C2410C]' : 'text-slate-700 hover:bg-[#F4F8FF]'
          }`}
        >
          <span key={liked ? 'on' : 'off'} className={`inline-flex ${liked ? 'app-heart-pop text-[#F97316]' : ''}`}>
            <HeartIcon className="h-[18px] w-[18px]" filled={liked} />
          </span>
          {post.likedBy.length}
          <span className="sr-only">{liked ? ' likes, you liked this' : ' likes'}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-[#F4F8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <CommentIcon className="h-[18px] w-[18px]" />
          {post.comments.length}
          <span className="sr-only"> comments</span>
        </button>
      </footer>

      {open && (
        <div className="mt-3 space-y-3">
          {post.comments.length > 0 && (
            <ul className="space-y-2.5">
              {post.comments.map((comment) => {
                const commenter = userOf(comment.authorId);
                if (!commenter) return null;
                return (
                  <li key={comment.id} className="flex gap-2.5">
                    <Avatar name={commenter.fullName} seed={commenter.id} size="sm" />
                    <div className="min-w-0 rounded-2xl bg-[#F4F8FF] px-3 py-2 text-sm">
                      <a
                        href={`#/profile/${commenter.id}`}
                        className="font-bold text-[#0F1F5C] hover:text-[#1D4ED8]"
                      >
                        {commenter.fullName}
                      </a>
                      <p className="text-slate-800">{comment.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <form onSubmit={submitComment} className="flex gap-2">
            <label htmlFor={`comment-${post.id}`} className="sr-only">
              Write a comment
            </label>
            <input
              id={`comment-${post.id}`}
              maxLength={240}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a comment"
              className="min-w-0 flex-1 rounded-full border border-transparent bg-[#F8FAFF] px-4 py-2 text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/20"
            />
            <MiniButton type="submit" disabled={!draft.trim()}>
              Send
            </MiniButton>
          </form>
        </div>
      )}
    </article>
  );
}