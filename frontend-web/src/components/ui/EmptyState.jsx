import Mascot from '../auth/Mascot';

export default function EmptyState({ title, text, children, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center rounded-2xl bg-white px-6 py-10 text-center ring-1 ring-[#DBE5F7] ${className}`}
    >
      <Mascot mood="idle" className="w-20" />
      <h2 className="hz-heading mt-3 text-lg text-[#0F1F5C]">{title}</h2>
      {text && <p className="mt-1 max-w-sm text-sm text-slate-600">{text}</p>}
      {children && <div className="mt-4 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}