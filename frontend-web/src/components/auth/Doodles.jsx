import '../../theme/theme.css';

// Small hand-drawn accents. Purely decorative (aria-hidden), thin outlines to stay professional.

export function Star({ className = '', style }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M24 4 L29.3 17.7 L44 18.4 L32.6 27.7 L36.4 42 L24 34 L11.6 42 L15.4 27.7 L4 18.4 L18.7 17.7 Z"
        className="hz-doodle-line hz-f-yellow"
      />
    </svg>
  );
}

export function Sparkle({ className = '', style }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M24 3 C26 16 32 22 45 24 C32 26 26 32 24 45 C22 32 16 26 3 24 C16 22 22 16 24 3 Z" className="hz-doodle-line hz-f-white" />
    </svg>
  );
}

export function Squiggle({ className = '', style }) {
  return (
    <svg viewBox="0 0 80 28" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M4 14 Q14 0 24 14 T44 14 T64 14 T76 14"
        fill="none"
        stroke="var(--hz-orange)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Soft blue ring (the page background is light, so a white ring would vanish)
export function Ring({ className = '', style }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="14" fill="none" stroke="var(--hz-blue-400)" strokeWidth="5" opacity="0.8" />
    </svg>
  );
}

// Open book: yellow + white pages
export function Book({ className = '', style }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M24 12 C18 8 10 8 5 10 V37 C10 35 18 35 24 39 Z" className="hz-doodle-line hz-f-white" />
      <path d="M24 12 C30 8 38 8 43 10 V37 C38 35 30 35 24 39 Z" className="hz-doodle-line hz-f-yellow" />
      <path d="M10 17 C14 16 18 17 20 18.5 M10 23 C14 22 18 23 20 24.5" className="hz-doodle-line" />
    </svg>
  );
}

// Graduation cap
export function Cap({ className = '', style }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M12 22 V32 Q24 40 36 32 V22" className="hz-doodle-line hz-f-blue" />
      <path d="M3 17 L24 8 L45 17 L24 26 Z" className="hz-doodle-line hz-f-blue" />
      <path d="M24 17 L41 20 V32" className="hz-doodle-line" />
      <circle cx="41" cy="35" r="3" className="hz-doodle-line hz-f-orange" />
    </svg>
  );
}

// Pencil, tilted
export function Pencil({ className = '', style }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" focusable="false">
      <g transform="rotate(35 24 24)">
        <rect x="19" y="3" width="10" height="9" rx="2" className="hz-doodle-line hz-f-orange" />
        <rect x="19" y="12" width="10" height="22" className="hz-doodle-line hz-f-yellow" />
        <path d="M19 34 L24 45 L29 34 Z" className="hz-doodle-line hz-f-white" />
      </g>
    </svg>
  );
}

// Soft campus skyline for the bottom of the page: hall, clock tower, library dome, trees.
// Flat pastel blues so it never competes with the form.
export function Skyline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Back row */}
      <g fill="#E3ECFC">
        <rect x="20" y="96" width="110" height="64" />
        <rect x="140" y="78" width="80" height="82" />
        <rect x="760" y="92" width="120" height="68" />
        <rect x="900" y="70" width="90" height="90" />
        <rect x="1010" y="100" width="150" height="60" />
      </g>

      {/* Main hall with pediment + columns */}
      <g fill="#D3E1FA">
        <path d="M250 160 V86 L330 48 L410 86 V160 Z" />
        <rect x="236" y="84" width="188" height="10" rx="2" />
      </g>
      <g fill="#fff" opacity="0.9">
        <rect x="266" y="104" width="12" height="56" rx="2" />
        <rect x="294" y="104" width="12" height="56" rx="2" />
        <rect x="322" y="104" width="12" height="56" rx="2" />
        <rect x="350" y="104" width="12" height="56" rx="2" />
        <rect x="378" y="104" width="12" height="56" rx="2" />
      </g>

      {/* Clock tower */}
      <g fill="#C7D9F7">
        <rect x="470" y="40" width="64" height="120" />
        <path d="M462 40 L502 6 L542 40 Z" />
      </g>
      <circle cx="502" cy="66" r="14" fill="#fff" />
      <path d="M502 57 V66 L509 70" fill="none" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="502" cy="6" r="4" fill="#FDB813" />

      {/* Library dome */}
      <g fill="#D3E1FA">
        <rect x="590" y="90" width="170" height="70" />
        <path d="M610 90 a65 62 0 0 1 130 0 Z" />
      </g>
      <g fill="#fff" opacity="0.9">
        <rect x="610" y="112" width="14" height="22" rx="7" />
        <rect x="640" y="112" width="14" height="22" rx="7" />
        <rect x="670" y="112" width="14" height="22" rx="7" />
        <rect x="700" y="112" width="14" height="22" rx="7" />
        <rect x="728" y="112" width="14" height="22" rx="7" />
      </g>
      <circle cx="675" cy="26" r="4" fill="#F97316" />
      <path d="M675 30 V42" stroke="#C7D9F7" strokeWidth="3" />

      {/* Trees + a couple of warm accents */}
      <g>
        <circle cx="190" cy="140" r="24" fill="#C7D9F7" />
        <circle cx="448" cy="144" r="20" fill="#C7D9F7" />
        <circle cx="568" cy="146" r="18" fill="#D3E1FA" />
        <circle cx="880" cy="140" r="26" fill="#C7D9F7" />
        <circle cx="1000" cy="146" r="20" fill="#D3E1FA" />
        <circle cx="1120" cy="138" r="24" fill="#C7D9F7" />
        <circle cx="70" cy="146" r="20" fill="#D3E1FA" />
        <circle cx="1075" cy="128" r="5" fill="#FDB813" opacity="0.8" />
        <circle cx="206" cy="128" r="4" fill="#F97316" opacity="0.7" />
      </g>

      {/* Ground */}
      <rect x="0" y="152" width="1200" height="8" fill="#BFD3FA" />
    </svg>
  );
}