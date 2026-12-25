import '../layout/app-motion.css';
export default function Tabs({ tabs, value, onChange, size = 'md', label = 'Sections', className = '' }) {
  return (
    <div role="tablist" aria-label={label} className={`-mx-1 flex gap-2 overflow-x-auto px-1 py-1 ${className}`}>
      {tabs.map((tab) => {
        const active = tab.key === value;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={`app-press inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
              size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm'
            } ${
              active
                ? 'bg-[#1D4ED8] text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-[#DBE5F7] hover:ring-[#1D4ED8]'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span
                className={`rounded-full px-1.5 text-[11px] font-extrabold ${
                  tab.highlight
                    ? 'bg-[#FDB813] text-[#0F1F5C]'
                    : active
                      ? 'bg-white/25 text-white'
                      : 'bg-[#EAF1FF] text-[#1D4ED8]'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}