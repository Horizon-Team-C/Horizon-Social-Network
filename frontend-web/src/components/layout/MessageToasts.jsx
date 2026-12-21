import { useEffect } from 'react';
import { useAppData } from '../../context/AppDataContext';
import Avatar from '../ui/Avatar';
import { XIcon } from '../ui/appIcons';

function Toast({ notice }) {
  const { userOf, dismissNotice } = useAppData();
  const sender = userOf(notice.fromId);

  useEffect(() => {
    const timer = window.setTimeout(() => dismissNotice(notice.id), 6000);
    return () => window.clearTimeout(timer);
  }, [notice.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!sender) return null;

  return (
    <li className="app-toast pointer-events-auto flex items-start gap-2 rounded-2xl border-l-4 border-[#FDB813] bg-white p-3 shadow-[0_18px_40px_-16px_rgba(30,64,175,0.45)] ring-1 ring-[#DBE5F7]">
      <a
        href={`#/messages/${sender.id}`}
        onClick={() => dismissNotice(notice.id)}
        className="flex min-w-0 flex-1 items-start gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
      >
        <Avatar name={sender.fullName} seed={sender.id} />
        <span className="min-w-0">
          <span className="block text-xs font-bold text-[#C2410C]">New message</span>
          <span className="block truncate text-sm font-bold text-[#0F1F5C]">{sender.fullName}</span>
          <span className="block truncate text-sm text-slate-700">{notice.text}</span>
        </span>
      </a>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => dismissNotice(notice.id)}
        className="app-press grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full text-slate-600 hover:bg-[#EAF1FF] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
      >
        <XIcon className="h-4 w-4" />
      </button>
    </li>
  );
}

export default function MessageToasts() {
  const { notices } = useAppData();

  return (
    <ol
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-16 z-50 space-y-2 sm:inset-x-auto sm:right-5 sm:top-5 sm:w-80"
    >
      {notices.map((notice) => (
        <Toast key={notice.id} notice={notice} />
      ))}
    </ol>
  );
}