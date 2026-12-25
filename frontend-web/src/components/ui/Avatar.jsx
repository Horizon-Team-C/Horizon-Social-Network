// Initials on a soft colored tile. The color is picked from a stable seed.
const TONES = [
  'bg-[#EAF1FF] text-[#1D4ED8]',
  'bg-[#FFF6DA] text-[#7A5200]',
  'bg-[#FFEBD9] text-[#9A3412]',
  'bg-[#DBEAFE] text-[#1E3A8A]',
];

const SIZES = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-24 w-24 text-3xl',
};

function getInitials(name) {
  const parts = name.replace(/^(Dr|Prof)\.?\s+/i, '').trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase();
}

function hash(value) {
  let h = 0;
  for (const ch of String(value)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export default function Avatar({ name = '', seed, initials, size = 'md', square = false, tone, className = '' }) {
  const label = initials || getInitials(name);
  const toneClass = tone || TONES[hash(seed ?? name) % TONES.length];

  return (
    <span
      aria-hidden="true"
      style={{ fontFamily: 'var(--hz-font-display)' }}
      className={`inline-flex shrink-0 select-none items-center justify-center font-extrabold ${
        square ? 'rounded-2xl' : 'rounded-full'
      } ${SIZES[size]} ${toneClass} ${className}`}
    >
      {label}
    </span>
  );
}