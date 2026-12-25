import { useState } from 'react';
import AuthSplitLayout from '../../components/auth/AuthSplitLayout';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Reveal from '../../components/ui/Reveal';
import { LockIcon, MailIcon } from '../../components/ui/icons';
import { DEMO_ACCOUNTS, ROLE_LABELS } from '../../data/users';

const ALLOWED_DOMAIN = '@horizon-university.tn';

export default function LoginPage({ onSwitchToSignup, onLoginSuccess, authenticate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isExiting, setIsExiting] = useState(false);
  const [oauthNotice, setOauthNotice] = useState(false);
  const [focusField, setFocusField] = useState('');
  const [peeking, setPeeking] = useState(false);

  // Hoot reacts to what the person is doing (decorative; never blocks input)
  const mood =
    focusField === 'login-password' ? (peeking ? 'peek' : 'hide')
    : error ? 'oops'
    : focusField ? 'watch'
    : 'idle';

  const fillDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError('Please enter your official school email and password.');
      return;
    }

    if (
      !normalizedEmail.endsWith(ALLOWED_DOMAIN) ||
      normalizedEmail.length <= ALLOWED_DOMAIN.length
    ) {
      setError(`Only official ${ALLOWED_DOMAIN} email addresses are allowed.`);
      return;
    }

    // Credentials check (mock for now: swap lib/auth.js for a real API call later)
    const result = authenticate ? authenticate(normalizedEmail, password) : { ok: true };
    if (!result.ok) {
      setError(result.message);
      return;
    }

    // Trigger smooth 380ms exit transition (Hoot cheers)
    setIsExiting(true);
    setTimeout(() => {
      onLoginSuccess?.({ email: normalizedEmail, user: result.user });
    }, 380);
  };

  const handleGoogleSignIn = () => {
    setError('');

    // Read OAuth credentials from Vite environment variables
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const redirectUri = window.location.origin + '/auth/google/callback';

    if (!clientId) {
      setOauthNotice(true);
      return;
    }

    setIsExiting(true);
    setTimeout(() => {
      // Standard Google OAuth 2.0 Authorization Flow
      const oauthUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      oauthUrl.searchParams.append('client_id', clientId);
      oauthUrl.searchParams.append('redirect_uri', redirectUri);
      oauthUrl.searchParams.append('response_type', 'code');
      oauthUrl.searchParams.append('scope', 'openid email profile');
      oauthUrl.searchParams.append('hd', 'horizon-university.tn'); // Enforce school domain
      oauthUrl.searchParams.append('prompt', 'select_account');
      window.location.href = oauthUrl.toString();
    }, 380);
  };

  return (
    <AuthSplitLayout
      title="Welcome back to campus"
      subtitle="Sign in with your official Horizon email to reach your clubs, events and classmates."
      isExiting={isExiting}
      enter="left"
      mood={mood}
    >
      <form
        onSubmit={handleSignIn}
        onFocus={(e) => setFocusField(e.target.closest?.('[data-field]')?.dataset.field ?? '')}
        onBlur={() => setFocusField('')}
        className="space-y-4"
        noValidate
      >
        <Reveal delay={60}>
          <Input
            id="login-email"
            label="Official School Email"
            type="email"
            placeholder={`you${ALLOWED_DOMAIN}`}
            autoComplete="email"
            icon={<MailIcon />}
            invalid={Boolean(error)}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
          />
        </Reveal>

        <Reveal delay={120}>
          <Input
            id="login-password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            icon={<LockIcon />}
            invalid={Boolean(error)}
            onVisibilityChange={setPeeking}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
          />
        </Reveal>

        {error && (
          <div
            role="alert"
            className="ui-error-in flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            <svg className="mt-px h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 6a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {oauthNotice && (
          <div className="ui-error-in rounded-xl border border-[#BFD3FA] bg-[#EAF1FF] p-3 text-xs leading-relaxed text-[#1E3A8A]">
            <p className="mb-1 font-bold text-[#0F1F5C]">Google OAuth Setup Required</p>
            Add <code className="rounded bg-white px-1 font-semibold text-[#0F1F5C]">VITE_GOOGLE_CLIENT_ID=your_id_here</code> to your <code className="rounded bg-white px-1 font-semibold text-[#0F1F5C]">.env</code>. Make sure <code className="rounded bg-white px-1 font-semibold text-[#0F1F5C]">{window.location.origin}/auth/google/callback</code> is authorized in your Google Cloud Console.
          </div>
        )}

        <Reveal delay={180}>
          <Button type="submit" className="mt-2" loading={isExiting}>
            {isExiting ? 'Signing in…' : 'Sign In'}
          </Button>
        </Reveal>

        <Reveal delay={220}>
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-[#DBE5F7]" />
            <span className="mx-3 flex-shrink text-xs font-semibold text-slate-600">or</span>
            <div className="flex-grow border-t border-[#DBE5F7]" />
          </div>
        </Reveal>

        <Reveal delay={260}>
          <Button
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={isExiting}
            className="gap-3"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>Sign in with Google</span>
          </Button>
        </Reveal>

        {/* Demo accounts: remove this block once a real backend exists */}
        <Reveal delay={290}>
          <details className="group rounded-2xl bg-[#FFF6DA]/70 ring-1 ring-[#FDB813]/60 open:bg-[#FFF6DA]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[#7A5200] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] [&::-webkit-details-marker]:hidden">
              <span>Demo accounts (no backend yet)</span>
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
            </summary>
            <ul className="max-h-44 space-y-1 overflow-y-auto px-2 pb-2">
              {DEMO_ACCOUNTS.map((account) => (
                <li key={account.id}>
                  <button
                    type="button"
                    onClick={() => fillDemo(account)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-bold text-[#0F1F5C]">
                        {account.fullName} · {ROLE_LABELS[account.role]}
                      </span>
                      <span className="block truncate text-slate-700">{account.email}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-white px-2 py-0.5 font-semibold text-[#1E3A8A] ring-1 ring-[#DBE5F7]">
                      {account.password}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </details>
        </Reveal>

        <Reveal delay={320}>
          <p className="pt-2 text-center text-sm text-slate-700">
            New to Horizon?{' '}
            <button
              type="button"
              onClick={onSwitchToSignup}
              className="rounded font-bold text-[#1D4ED8] underline-offset-4 transition-colors hover:text-[#1E3A8A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 cursor-pointer"
            >
              Create an account
            </button>
          </p>
        </Reveal>
      </form>
    </AuthSplitLayout>
  );
}