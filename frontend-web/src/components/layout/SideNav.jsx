import horizonLogo from '../../assets/horizon.png';
import Avatar from '../ui/Avatar';
import RoleBadge from '../ui/RoleBadge';
import { LogoutIcon } from '../ui/appIcons';
import { Star } from '../auth/Doodles';
import { NAV_ITEMS, isNavActive } from './navItems';

export default function SideNav({ user, page, param, counts, onLogout }) {
  return (
    <nav aria-label="Main" className="flex h-full flex-col py-5">
      <a href="#/home" className="relative mb-6 inline-flex w-fit items-center px-2">
        <img src={horizonLogo} alt="Horizon University" className="h-9 w-auto object-contain" />
        <Star className="hz-doodle hz-twinkle -right-3 -top-1 w-4" />
      </a>

      <ul className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item, page, param, user.id);
          const badge = counts[item.key] || 0;
          return (
            <li key={item.key}>
              <a
                href={`#/${item.key}`}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  active ? 'bg-[#EAF1FF] text-[#1D4ED8]' : 'text-slate-700 hover:bg-white hover:text-[#1D4ED8]'
                }`}
              >
                <item.Icon />
                {item.label}
                {badge > 0 ? (
                  <span className="ml-auto rounded-full bg-[#FDB813] px-2 py-0.5 text-[11px] font-extrabold text-[#0F1F5C]">
                    {badge}
                    <span className="sr-only"> new</span>
                  </span>
                ) : (
                  active && <Star className="ml-auto h-4 w-4" />
                )}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto space-y-2">
        <a
          href="#/profile"
          className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#DBE5F7] transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <Avatar name={user.fullName} seed={user.id} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-[#0F1F5C]">{user.fullName}</span>
            <RoleBadge role={user.role} />
          </span>
        </a>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-white hover:text-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <LogoutIcon />
          Log out
        </button>
      </div>
    </nav>
  );
}