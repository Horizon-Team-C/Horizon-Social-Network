// Line icons for the app screens (decorative; labels carry the meaning).
const base = {
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

const make = (children) =>
  function Icon({ className = 'h-5 w-5', filled = false }) {
    return (
      <svg {...base} className={className} fill={filled ? 'currentColor' : 'none'}>
        {children}
      </svg>
    );
  };

export const HomeIcon = make(
  <>
    <path d="M3.5 11.2L12 4l8.5 7.2" />
    <path d="M5.5 10v9.5h13V10" />
    <path d="M10 19.5v-5h4v5" />
  </>,
);

export const UsersIcon = make(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.7-3.4 3.2-5.2 6.5-5.2s5.8 1.8 6.5 5.2" />
    <path d="M16 4.8a3.4 3.4 0 010 6.4M18 14.9c1.8.7 3.1 2.3 3.5 5.1" />
  </>,
);

export const ChatIcon = make(<path d="M4 5.5h16a1 1 0 011 1V16a1 1 0 01-1 1H10l-4.5 3.5V17H4a1 1 0 01-1-1V6.5a1 1 0 011-1z" />);

export const ClubsIcon = make(
  <>
    <path d="M6 21V4" />
    <path d="M6 5h11l-2.5 3.5L17 12H6" />
  </>,
);

export const ProfileIcon = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20c.9-3.8 3.8-6 7.5-6s6.6 2.2 7.5 6" />
  </>,
);

export const HeartIcon = make(
  <path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0112 7.6a4.3 4.3 0 017.5 2.9c0 5.6-7.5 10-7.5 10z" />,
);

export const CommentIcon = make(<path d="M4 5.5h16v11H9.5L5 20v-3.5H4z" />);

export const SendIcon = make(
  <>
    <path d="M21 3L10 14" />
    <path d="M21 3l-7 18-4-7-7-4z" />
  </>,
);

export const SearchIcon = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </>,
);

export const LogoutIcon = make(
  <>
    <path d="M9 4.5H5.5a1 1 0 00-1 1v13a1 1 0 001 1H9" />
    <path d="M15 8l4 4-4 4M19 12H9" />
  </>,
);

export const PlusIcon = make(<path d="M12 5v14M5 12h14" />);
export const XIcon = make(<path d="M6 6l12 12M18 6L6 18" />);
export const ArrowLeftIcon = make(<path d="M15 5l-7 7 7 7" />);
export const PencilIcon = make(<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z" />);

export const CalendarIcon = make(
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
);