export default function PageHeader({ title, subtitle, action, className = 'mb-5' }) {
  return (
    <div className={`flex items-end justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h1 className="hz-heading text-2xl tracking-tight text-[#0F1F5C] sm:text-[1.75rem]">{title}</h1>
        {/* Hand-drawn yellow squiggle */}
        <svg
          className="mt-1 h-2.5 w-14 text-[#FDB813]"
          viewBox="0 0 56 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 5 Q10 -1 17 5 T31 5 T45 5 T53 5" />
        </svg>
        {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}