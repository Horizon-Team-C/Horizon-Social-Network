import { useState } from 'react';
import SignupPage from './pages/auth/SignupPage';
import PendingPage from './pages/auth/PendingPage';
import LoginPage from './pages/auth/LoginPage';
import AppRoutes from './pages/auth/AppRoutes';
import { AppDataProvider } from './context/AppDataContext';
import useSmoothScroll from './hooks/useSmoothScroll';
import { withViewTransition } from './lib/viewTransition';
import { authenticate, clearSession, getSessionUser, saveSession } from './lib/auth';

export default function App() {
  useSmoothScroll();

  const [view, setView] = useState('login');
  const [pendingUser, setPendingUser] = useState(null);
  // The session survives a refresh (stored in localStorage by lib/auth.js)
  const [sessionUser, setSessionUser] = useState(() => getSessionUser());

  const go = (next, direction = 'forward') =>
    withViewTransition(() => setView(next), direction);

  const handleLoginSuccess = ({ user }) =>
    withViewTransition(() => {
      saveSession(user);
      window.location.hash = '/home';
      setSessionUser(user);
    }, 'forward');

  const handleLogout = () =>
    withViewTransition(() => {
      clearSession();
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      setView('login');
      setSessionUser(null);
    }, 'back');

  // Logged in: the campus app
  if (sessionUser) {
    return (
      <AppDataProvider currentUser={sessionUser}>
        <AppRoutes onLogout={handleLogout} />
      </AppDataProvider>
    );
  }

  if (view === 'signup') {
    return (
      <SignupPage
        onSwitchToLogin={() => go('login', 'back')}
        onSignupSuccess={(userData) =>
          withViewTransition(() => {
            setPendingUser(userData);
            setView('pending');
          }, 'forward')
        }
      />
    );
  }

  if (view === 'pending') {
    return (
      <PendingPage
        user={pendingUser}
        onBackToLogin={() => go('login', 'back')}
      />
    );
  }

  return (
    <LoginPage
      authenticate={authenticate}
      onLoginSuccess={handleLoginSuccess}
      onSwitchToSignup={() => go('signup', 'forward')}
    />
  );
}