import horizonLogo from '../../assets/horizon.png';
import Mascot from './Mascot';
import { Book, Cap, Pencil, Ring, Sparkle, Star } from './Doodles';
import Reveal from '../ui/Reveal';
import BlurText from '../ui/BlurText';
import '../../theme/theme.css';
import './auth-motion.css';

const ENTER_CLASSES = {
  right: 'auth-enter-right',
  left: 'auth-enter-left',
  up: 'auth-enter-up',
};

// When View Transitions are available, they handle the page change,
// so the old slide-in class is only used as a fallback.
const SUPPORTS_VT = typeof document !== 'undefined' && 'startViewTransition' in document;

/**
 * Shared layout for the auth screens: one centered white card on a calm,
 * light-blue stage, with a soft campus skyline and a few cartoon touches
 * (Hoot the owl + small doodles).
 * `enter`   = fallback slide-in for browsers without View Transitions
 * `compact` = tighter spacing; on desktop the page is locked to the screen
 *             height so the form fits without scrolling (used by Sign up).
 * `mood`    = Hoot's mood: idle | watch | hide | peek | oops | cheer
 * `eyebrow` = small chip above the title (hidden in compact mode)
 */
export default function AuthSplitLayout({
  title,
  subtitle,
  eyebrow = 'Horizon Student Life',
  isExiting = false,
  enter = 'up',
  compact = false,
  mood = 'idle',
  children,
}) {
  const fallbackEnter = SUPPORTS_VT ? '' : ENTER_CLASSES[enter] || ENTER_CLASSES.up;
  const shownMood = isExiting ? 'cheer' : mood;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-[#F7FAFF] to-[#E8F0FE] ${
        compact ? 'min-h-screen lg:h-screen' : 'min-h-screen'
      }`}
    >
      {/* Backdrop: two soft blue glows, the campus skyline and a few doodles */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="auth-float absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#BFDBFE]/60 blur-3xl" />
        <div
          className="auth-float absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#DBEAFE]/80 blur-3xl"
          style={{ animationDelay: '-5s' }}
        />


        <Star className="hz-doodle hz-twinkle hidden w-8 sm:block" style={{ left: '12%', top: '14%' }} />
        <Ring className="hz-doodle hz-drift hidden w-8 lg:block" style={{ right: '14%', top: '12%', '--delay': '-3s' }} />
        <Book className="hz-doodle hz-drift hidden w-12 xl:block" style={{ left: '9%', top: '58%', '--delay': '-1.5s' }} />
        <Cap className="hz-doodle hz-drift hidden w-14 xl:block" style={{ right: '9%', top: '52%', '--delay': '-2.4s' }} />
        <Pencil className="hz-doodle hz-twinkle hidden w-9 lg:block" style={{ right: '22%', bottom: '24%', '--delay': '-4s' }} />
      </div>

      <main
        className={`relative z-10 flex min-h-screen items-center justify-center p-4 sm:p-6 ${
          compact ? 'lg:h-screen lg:min-h-0' : ''
        } ${fallbackEnter}`}
      >
        <div
          className={`relative w-full max-w-[460px] transition-[transform,opacity] duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
            isExiting ? 'scale-[0.985] opacity-75' : 'scale-100 opacity-100'
          }`}
        >
          {/* A couple of doodles peeking out around the card */}
          <Sparkle className="hz-doodle hz-twinkle -right-4 -top-4 hidden w-8 sm:block" style={{ '--delay': '-0.8s' }} />
          <Star className="hz-doodle hz-twinkle -left-6 top-28 hidden w-7 sm:block" style={{ '--delay': '-1.6s' }} />

          <div className="relative">
            {/* Soft shadow lives on a plate behind the card: the card itself is a
                view-transition group, which clips outer shadows. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl bg-white shadow-[0_30px_70px_-30px_rgba(30,64,175,0.35)]"
            />

            <div
              style={{ viewTransitionName: 'auth-card' }}
              data-lenis-prevent
              className={`relative rounded-3xl bg-white ring-1 ring-[#DBE5F7] ${
                compact
                  ? 'p-5 sm:p-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto'
                  : 'p-6 sm:p-8'
              }`}
            >
              {/* Logo */}
              <Reveal className={`flex justify-center ${compact ? 'mb-3' : 'mb-5'}`}>
                <img
                  src={horizonLogo}
                  alt="Horizon University"
                  className={`w-auto object-contain ${compact ? 'h-8' : 'h-10'}`}
                />
              </Reveal>

              {/* Title row: heading on the left, Hoot in a soft badge on the right */}
              <div className={`flex items-start justify-between gap-3 ${compact ? 'mb-3' : 'mb-6'}`}>
                <div className="min-w-0">
                  {!compact && eyebrow && (
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-2.5 py-1 text-[11px] font-bold text-[#1E3A8A] ring-1 ring-[#BFD3FA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                      {eyebrow}
                    </span>
                  )}
                  <h1
                    className={`hz-heading tracking-tight text-[#1D4ED8] ${
                      compact ? 'text-xl' : 'text-2xl sm:text-[1.75rem]'
                    }`}
                  >
                    <BlurText text={title} />
                  </h1>
                  {/* Hand-drawn underline (the one warm accent) */}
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
                  {subtitle && (
                    <Reveal
                      as="p"
                      delay={250}
                      className={`mt-1.5 text-sm leading-relaxed text-slate-700 ${
                        compact ? '[@media(max-height:720px)]:hidden' : ''
                      }`}
                    >
                      {subtitle}
                    </Reveal>
                  )}
                </div>

                <div className="shrink-0 rounded-2xl bg-[#EAF1FF] p-1.5 ring-1 ring-[#DBE5F7]">
                  <Mascot mood={shownMood} className={compact ? 'w-12' : 'w-16 sm:w-[4.5rem]'} />
                </div>
              </div>

              {children}
            </div>
          </div>

          {!compact && (
            <Reveal delay={200}>
              <p className="mx-auto mt-4 w-fit rounded-full bg-white/80 px-3.5 py-1 text-center text-xs font-medium text-slate-600 ring-1 ring-[#DBE5F7]">
                &copy; {new Date().getFullYear()} Horizon University
              </p>
            </Reveal>
          )}
        </div>
      </main>
    </div>
  );
}