export default function RailCard({ title, href, linkLabel, children }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#DBE5F7]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="hz-heading text-base text-[#0F1F5C]">{title}</h2>
        {href && (
          <a href={href} className="text-xs font-bold text-[#1D4ED8] hover:underline">
            {linkLabel}
          </a>
        )}
      </div>
      {children}
    </section>
  );
}