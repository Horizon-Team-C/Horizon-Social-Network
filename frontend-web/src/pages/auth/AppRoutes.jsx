import { useEffect } from 'react';
import useHashRoute from '../../hooks/useHashRoute';
import { useAppData } from '../../context/AppDataContext';
import AppShell from '../../components/layout/AppShell';
import RightRail from '../../components/home/RightRail';
import HomePage from '../../pages/home/HomePage';
import ConnectionsPage from '../connections/ConnectionsPage';
import MessagesPage from '../messages/MessagesPage';
import ClubsPage from '../../pages/clubs/ClubsPage';
import ProfilePage from '../../pages/profile/ProfilePage';

const PAGES = {
  home: HomePage,
  connections: ConnectionsPage,
  messages: MessagesPage,
  clubs: ClubsPage,
  profile: ProfilePage,
};

export default function AppRoutes({ onLogout }) {
  const { page, param } = useHashRoute();
  const { me, incomingRequests, totalUnread } = useAppData();

  const current = PAGES[page] ? page : 'home';
  const Page = PAGES[current];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [current, param]);

  return (
    <AppShell
      user={me}
      page={current}
      param={param}
      counts={{ messages: totalUnread, connections: incomingRequests.length }}
      onLogout={onLogout}
      aside={current === 'home' ? <RightRail /> : null}
    >
      <div key={`${current}/${param ?? ''}`} className="app-rise">
        <Page param={param} />
      </div>
    </AppShell>
  );
}