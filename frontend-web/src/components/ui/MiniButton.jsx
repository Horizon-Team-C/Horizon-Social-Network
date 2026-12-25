import '../layout/app-motion.css';
const VARIANTS = {
  primary: 'bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]',
  soft: 'bg-[#EAF1FF] text-[#1D4ED8] hover:bg-[#DBE7FF]',
  outline: 'bg-white text-[#1E3A8A] ring-1 ring-[#BFD3FA] hover:ring-[#1D4ED8]',
  warm: 'bg-[#FDB813] text-[#0F1F5C] hover:bg-[#F5AA00]',
};

const SIZES = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2 text-sm',
};

// Small pill button. Pass `href` to render a link that looks the same.
export default function MiniButton({ variant = 'primary', size = 'sm', href, className = '', children, ...props }) {
  const cls = `app-press inline-flex items-center justify-center gap-1.5 rounded-full font-bold cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}