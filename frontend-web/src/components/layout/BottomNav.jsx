import { NAV_ITEMS, isNavActive } from './navItems';

// Phone tab bar (hidden on desktop)
export default function BottomNav({ user, page, param, counts }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DBE5F7] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item, page, param, user.id);
          const badge = counts[item.key] || 0;
          return (
            <li key={item.key}>
              <a
                href={`#/${item.key}`}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
                  active ? 'text-[#1D4ED8] shadow-[inset_0_3px_0_#FDB813]' : 'text-slate-600'
                }`}
              >
                <span className="relative">
                  <item.Icon />
                  {badge > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 rounded-full bg-[#FDB813] px-1.5 text-[10px] font-extrabold leading-4 text-[#0F1F5C]">
                      {badge}
                      <span className="sr-only"> new</span>
                    </span>
                  )}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}