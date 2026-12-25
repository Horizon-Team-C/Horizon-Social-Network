import { ChatIcon, ClubsIcon, HomeIcon, ProfileIcon, UsersIcon } from '../ui/appIcons';

export const NAV_ITEMS = [
  { key: 'home', label: 'Home', Icon: HomeIcon },
  { key: 'connections', label: 'Connections', Icon: UsersIcon },
  { key: 'messages', label: 'Messages', Icon: ChatIcon },
  { key: 'clubs', label: 'Clubs', Icon: ClubsIcon },
  { key: 'profile', label: 'Profile', Icon: ProfileIcon },
];

export const isNavActive = (item, page, param, userId) =>
  item.key === page && (item.key !== 'profile' || !param || param === userId);