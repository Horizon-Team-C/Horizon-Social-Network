import { useAppData } from '../../context/AppDataContext';
import Avatar from '../ui/Avatar';
import RoleBadge from '../ui/RoleBadge';
import ConnectionButton from './ConnectionButton';

export default function PersonCard({ userId, allowRemove = false }) {
  const { me, userOf, connectionsOf } = useAppData();
  const user = userOf(userId);
  if (!user) return null;

  const mine = connectionsOf(me.id);
  const mutual = connectionsOf(userId).filter((id) => mine.includes(id)).length;

  return (
    <article className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
      <div className="flex items-start gap-3">
        <a href={`#/profile/${user.id}`} aria-label={`${user.fullName}'s profile`}>
          <Avatar name={user.fullName} seed={user.id} size="lg" />
        </a>
        <div className="min-w-0">
          <a
            href={`#/profile/${user.id}`}
            className="block truncate font-bold text-[#0F1F5C] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {user.fullName}
          </a>
          <div className="mt-1">
            <RoleBadge role={user.role} />
          </div>
          <p className="mt-1 truncate text-xs text-slate-600">{user.roleDetail}</p>
          {user.id !== me.id && (
            <p className="text-xs text-slate-600">{mutual > 0 ? `${mutual} mutual` : 'No mutual connections yet'}</p>
          )}
        </div>
      </div>
      <ConnectionButton userId={user.id} allowRemove={allowRemove} />
    </article>
  );
}