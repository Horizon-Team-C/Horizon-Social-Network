// Tiny inline icons for form fields and tiles. Decorative (aria-hidden); labels carry the meaning.
const base = {
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

const make = (children, strokeWidth) =>
  function Icon({ className = 'h-4 w-4' }) {
    return (
      <svg {...base} strokeWidth={strokeWidth ?? base.strokeWidth} className={className}>
        {children}
      </svg>
    );
  };

export const MailIcon = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7.5l8.5 6 8.5-6" />
  </>,
);

export const LockIcon = make(
  <>
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </>,
);

export const UserIcon = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20c.9-3.8 3.8-6 7.5-6s6.6 2.2 7.5 6" />
  </>,
);

export const BookIcon = make(
  <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5m0-13C14 5 17 4.5 20 5v13c-3-.5-6 0-8 1.5m0-13v13" />,
);

export const CapIcon = make(
  <>
    <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
    <path d="M6.5 11.8V16c1.4 1.4 3.2 2 5.5 2s4.1-.6 5.5-2v-4.2" />
    <path d="M21.5 9.5V14" />
  </>,
);

export const BriefcaseIcon = make(
  <>
    <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
    <path d="M9 7.5V6a2 2 0 012-2h2a2 2 0 012 2v1.5M3 13h18" />
  </>,
);

export const CheckIcon = make(<path d="M5 13l4 4L19 7" />, 3);