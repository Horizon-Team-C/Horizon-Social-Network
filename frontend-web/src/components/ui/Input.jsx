import { useState } from 'react';
import './ui-motion.css';

export default function Input({
  id,
  label,
  type = 'text',
  error = '',
  invalid = false,
  helperText = '',
  className = '',
  icon = null, // optional leading icon (decorative)
  onVisibilityChange, // optional: lets the mascot peek when a password is revealed
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  const hasError = Boolean(error) || invalid;
  const messageId = id ? `${id}-message` : undefined;

  const toggle = () => {
    const next = !showPassword;
    setShowPassword(next);
    onVisibilityChange?.(next);
  };

  return (
    <div className="space-y-1.5" data-field={id}>
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-[#1E3A8A]">
          {label}
        </label>
      )}

      <div className="group relative">
        {icon && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 transition-colors duration-200 motion-reduce:transition-none ${
              hasError ? 'text-red-600' : 'text-slate-500 group-focus-within:text-[#1D4ED8]'
            }`}
          >
            {icon}
          </span>
        )}

        <input
          id={id}
          type={inputType}
          aria-invalid={hasError || undefined}
          aria-describedby={error || helperText ? messageId : undefined}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none focus:ring-4 motion-reduce:transition-none ${
            icon ? 'pl-10' : ''
          } ${isPassword ? 'pr-11' : ''} ${
            hasError
              ? 'border-red-600 bg-red-50/40 focus:border-red-600 focus:bg-white focus:ring-red-600/20 ui-shake'
              : 'border-slate-500 bg-[#F8FAFF] hover:border-[#1D4ED8] hover:bg-white focus:border-[#1D4ED8] focus:bg-white focus:ring-[#1D4ED8]/20'
          } ${className}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={toggle}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="ui-eye absolute inset-y-0 right-0 flex items-center rounded-r-xl px-3 text-slate-600 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] cursor-pointer"
          >
            {showPassword ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6A2 2 0 0013.4 13.4M9.9 4.2A9.9 9.9 0 0112 4c4.5 0 8.3 2.9 9.5 7-.4 1.3-1.1 2.5-2 3.5M6.3 6.3C4.5 7.5 3.1 9.1 2.5 11c1.2 4.1 5 7 9.5 7 1.3 0 2.5-.2 3.6-.7" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12c1.2-4.1 5-7 9.5-7s8.3 2.9 9.5 7c-1.2 4.1-5 7-9.5 7s-8.3-2.9-9.5-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="ui-error-in flex items-start gap-1.5 text-xs font-medium text-red-700"
        >
          <svg className="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 6a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-xs text-slate-600">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}