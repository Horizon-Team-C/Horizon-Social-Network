import horizonLogo from '../../assets/horizon.png';
import Avatar from '../ui/Avatar';
import SideNav from './SideNav';
import BottomNav from './BottomNav';
import { Star } from '../auth/Doodles';
import './app-motion.css';

// Calm light-blue page with a warm yellow glow in the corner and a faint orange one below
const BACKDROP = {
  backgroundColor: '#F4F8FF',
  backgroundImage:
    'radial-gradient(520px 320px at 100% 0%, rgba(253,184,19,0.16), transparent 70%), radial-gradient(520px 360px at 0% 100%, rgba(249,115,22,0.08), transparent 70%), linear-gradient(180deg, #F7FAFF, #EAF1FF)',
  backgroundAttachment: 'fixed',
};

export default function AppShell({ user, page, param, counts, onLogout, aside, children }) {
  return (
    <div className="min-h-screen text-slate-800" style={BACKDROP}>
      {/* Phone top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#DBE5F7] bg-white/90 px-4 backdrop-blur lg:hidden">
        <a href="#/home" className="relative inline-flex items-center">
          <img src={horizonLogo} alt="Horizon University" className="h-8 w-auto object-contain" />
          <Star className="hz-doodle hz-twinkle -right-5 -top-1 w-4" />
        </a>
        <a href="#/profile" aria-label="Your profile">
          <Avatar name={user.fullName} seed={user.id} size="sm" />
        </a>
      </header>

      <div className="mx-auto flex w-full max-w-[1320px] gap-6 px-3 sm:px-5 lg:px-6">
        <div className="sticky top-0 hidden h-screen w-60 shrink-0 self-start lg:block">
          <SideNav user={user} page={page} param={param} counts={counts} onLogout={onLogout} />
        </div>

        <main className="min-w-0 flex-1 pb-24 pt-4 lg:pb-8 lg:pt-6">{children}</main>

        {aside && (
          <aside
            aria-label="Suggestions"
            data-lenis-prevent
            className="sticky top-6 hidden max-h-[calc(100vh-3rem)] w-[300px] shrink-0 space-y-4 self-start overflow-y-auto p-1 xl:block"
          >
            {aside}
          </aside>
        )}
      </div>

      <BottomNav user={user} page={page} param={param} counts={counts} />
    </div>
  );
}