import { useEffect, useRef, useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { clockTime } from '../../lib/format';
import Avatar from '../ui/Avatar';
import Mascot from '../auth/Mascot';
import { ArrowLeftIcon, SendIcon } from '../ui/appIcons';

export default function ChatWindow({ otherId }) {
  const { me, userOf, threadWith, sendMessage, markRead } = useAppData();
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);

  const other = userOf(otherId);
  const thread = threadWith(otherId);
  const unread = thread.unread?.[me.id] || 0;
  const count = thread.messages.length;

  // Opening (or receiving into) a chat marks it as read
  useEffect(() => {
    if (unread > 0) markRead(otherId);
  }, [unread, otherId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the newest message in view (scroll the panel, never the page)
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [count, otherId]);

  if (!other) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(otherId, draft);
    setDraft('');
  };

  return (
    <>
      <header className="flex items-center gap-3 border-b border-[#EAF1FF] p-3">
        <a
          href="#/messages"
          aria-label="Back to conversations"
          className="grid h-9 w-9 place-items-center rounded-full text-[#1E3A8A] hover:bg-[#EAF1FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] lg:hidden"
        >
          <ArrowLeftIcon />
        </a>
        <a href={`#/profile/${other.id}`} className="flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]">
          <Avatar name={other.fullName} seed={other.id} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-[#0F1F5C]">{other.fullName}</span>
            <span className="block truncate text-xs text-slate-600">{other.roleDetail}</span>
          </span>
        </a>
      </header>

      <div ref={listRef} data-lenis-prevent className="min-h-0 flex-1 space-y-2 overflow-y-auto bg-[#F8FAFF] p-4">
        {count === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Mascot mood="cheer" className="w-20" />
            <p className="mt-2 text-sm font-bold text-[#0F1F5C]">Say hello to {other.fullName.split(' ')[0]}</p>
            <p className="text-xs text-slate-600">Your first message starts the conversation.</p>
          </div>
        ) : (
          thread.messages.map((message) => {
            const mine = message.from === me.id;
            return (
              <div key={message.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                <p
                  className={`max-w-[80%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2 text-sm ${
                    mine
                      ? 'rounded-br-md bg-[#1D4ED8] text-white'
                      : 'rounded-bl-md bg-white text-slate-800 ring-1 ring-[#DBE5F7]'
                  }`}
                >
                  {message.text}
                </p>
                <span className="mt-0.5 px-1 text-[11px] text-slate-600">{clockTime(message.at)}</span>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 border-t border-[#EAF1FF] bg-white p-3">
        <label htmlFor="chat-input" className="sr-only">
          Message {other.fullName}
        </label>
        <input
          id="chat-input"
          maxLength={500}
          autoComplete="off"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a message"
          className="min-w-0 flex-1 rounded-full border border-transparent bg-[#F8FAFF] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/20"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send message"
          className="app-press grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendIcon className="h-[18px] w-[18px]" />
        </button>
      </form>
    </>
  );
}