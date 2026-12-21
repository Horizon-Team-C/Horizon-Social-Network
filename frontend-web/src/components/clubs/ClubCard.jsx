import { useAppData } from '../../context/AppDataContext';
import { TONE_CLASSES } from '../../data/clubs';
import Avatar from '../ui/Avatar';
import MiniButton from '../ui/MiniButton';
import { CheckIcon } from '../ui/icons';
import { CalendarIcon } from '../ui/appIcons';

export default function ClubCard({ club }) {
  const { isMember, membersOf, toggleClub, userOf } = useAppData();
  const joined = isMember(club.id);
  const lead = userOf(club.leadId);

  return (
    <article className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
      <div className="flex items-start gap-3">
        <Avatar square size="lg" initials={club.short} seed={club.id} tone={TONE_CLASSES[club.tone]} />
        <div className="min-w-0">
          <a
            href={`#/clubs/${club.id}`}
            className="block truncate font-bold text-[#0F1F5C] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {club.name}
          </a>
          <span className="mt-1 inline-block rounded-full bg-[#FFF6DA] px-2 py-0.5 text-[11px] font-bold text-[#7A5200] ring-1 ring-[#FDB813]/50">
            {club.category}
          </span>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-700">{club.description}</p>

      <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-700">
        <CalendarIcon className="mt-px h-4 w-4 shrink-0 text-[#C2410C]" />
        <span>{club.nextEvent}</span>
      </p>

      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="min-w-0 text-xs text-slate-600">
          <strong className="text-[#0F1F5C]">{membersOf(club.id).length}</strong> members
          {lead && <span className="block truncate">Lead: {lead.fullName}</span>}
        </p>
        {joined ? (
          <MiniButton variant="soft" aria-pressed="true" onClick={() => toggleClub(club.id)}>
            <CheckIcon className="h-3.5 w-3.5" />
            Joined
          </MiniButton>
        ) : (
          <MiniButton variant="warm" aria-pressed="false" onClick={() => toggleClub(club.id)}>
            Join
          </MiniButton>
        )}
      </div>
    </article>
  );
}