import './ui-motion.css';

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin motion-reduce:animate-pulse"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  fullWidth = true,
  loading = false,
  className = '',
  disabled = false,
  ...props
}) {
  // primary: solid brand blue with white text (AA contrast)
  // outline: white with a soft blue border that deepens on hover
  const variants = {
    primary:
      'ui-shine bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-md shadow-blue-900/20 hover:shadow-lg hover:shadow-blue-900/30',
    outline:
      'bg-white text-[#1E3A8A] border-2 border-[#BFD3FA] hover:border-[#1D4ED8] hover:bg-[#F4F8FF]',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`ui-press inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${
        fullWidth ? 'w-full' : ''
      } ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}