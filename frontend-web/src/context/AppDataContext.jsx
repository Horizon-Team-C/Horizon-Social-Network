import { createContext, useContext, useEffect, useState } from 'react';
import { ACTIVE_USER_IDS, getUserById } from '../data/users';
import { CLUBS } from '../data/clubs';
import { SEED_POSTS } from '../data/posts';
import { SEED_EDGES } from '../data/connections';
import { AUTO_REPLIES, INCOMING_DEMO, SEED_THREADS, threadKey } from '../data/messages';
import { toPublicUser } from '../lib/auth';

const STORAGE_KEY = 'horizon.data.v1';
const AppDataContext = createContext(null);

const makeSeed = () => ({
  posts: SEED_POSTS,
  edges: SEED_EDGES,
  threads: SEED_THREADS,
  clubMembers: Object.fromEntries(CLUBS.map((c) => [c.id, c.memberIds])),
  profiles: {},
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...makeSeed(), ...JSON.parse(raw) };
  } catch {
    /* fall through to the seed */
  }
  return makeSeed();
}

const sameEdge = (e, a, b) => (e.a === a && e.b === b) || (e.a === b && e.b === a);
const uid = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function AppDataProvider({ currentUser, children }) {
  const [data, setData] = useState(load);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const meId = currentUser.id;

  // ---- People ----
  const userOf = (id) => {
    const base = getUserById(id);
    return base ? { ...toPublicUser(base), ...(data.profiles[id] || {}) } : null;
  };
  const me = userOf(meId) || currentUser;
  const people = ACTIVE_USER_IDS.map(userOf);

  const updateProfile = (patch) =>
    setData((d) => ({ ...d, profiles: { ...d.profiles, [meId]: { ...(d.profiles[meId] || {}), ...patch } } }));

  // ---- Posts ----
  const addPost = (text, clubId = null) => {
    const clean = text.trim();
    if (!clean) return;
    setData((d) => ({
      ...d,
      posts: [{ id: uid('p'), authorId: meId, text: clean, createdAt: Date.now(), clubId, likedBy: [], comments: [] }, ...d.posts],
    }));
  };

  const toggleLike = (postId) =>
    setData((d) => ({
      ...d,
      posts: d.posts.map((p) =>
        p.id !== postId
          ? p
          : { ...p, likedBy: p.likedBy.includes(meId) ? p.likedBy.filter((i) => i !== meId) : [...p.likedBy, meId] },
      ),
    }));

  const addComment = (postId, text) => {
    const clean = text.trim();
    if (!clean) return;
    setData((d) => ({
      ...d,
      posts: d.posts.map((p) =>
        p.id !== postId
          ? p
          : { ...p, comments: [...p.comments, { id: uid('c'), authorId: meId, text: clean, createdAt: Date.now() }] },
      ),
    }));
  };

  // ---- Connections ----
  const statusWith = (otherId) => {
    if (otherId === meId) return 'self';
    const edge = data.edges.find((e) => sameEdge(e, meId, otherId));
    if (!edge) return 'none';
    if (edge.status === 'connected') return 'connected';
    return edge.a === meId ? 'sent' : 'incoming';
  };

  const connectionsOf = (userId) =>
    data.edges
      .filter((e) => e.status === 'connected' && (e.a === userId || e.b === userId))
      .map((e) => (e.a === userId ? e.b : e.a));

  const incomingRequests = data.edges.filter((e) => e.status === 'pending' && e.b === meId).map((e) => e.a);
  const sentRequests = data.edges.filter((e) => e.status === 'pending' && e.a === meId).map((e) => e.b);

  const sendRequest = (otherId) =>
    setData((d) =>
      d.edges.some((e) => sameEdge(e, meId, otherId))
        ? d
        : { ...d, edges: [...d.edges, { a: meId, b: otherId, status: 'pending' }] },
    );
  const dropEdge = (otherId) =>
    setData((d) => ({ ...d, edges: d.edges.filter((e) => !sameEdge(e, meId, otherId)) }));
  const acceptRequest = (otherId) =>
    setData((d) => ({
      ...d,
      edges: d.edges.map((e) => (sameEdge(e, meId, otherId) ? { ...e, status: 'connected' } : e)),
    }));

  // ---- Messages ----
  const threadWith = (otherId) => data.threads[threadKey(meId, otherId)] || { messages: [], unread: {} };

  const totalUnread = Object.entries(data.threads).reduce(
    (sum, [key, t]) => (key.split('_').includes(meId) ? sum + (t.unread?.[meId] || 0) : sum),
    0,
  );

  const pushMessage = (from, to, body) => {
    const key = threadKey(from, to);
    setData((d) => {
      const t = d.threads[key] || { messages: [], unread: {} };
      return {
        ...d,
        threads: {
          ...d.threads,
          [key]: {
            messages: [...t.messages, { id: uid('m'), from, text: body, at: Date.now() }],
            unread: { ...t.unread, [to]: (t.unread?.[to] || 0) + 1 },
          },
        },
      };
    });

    // Toast when the message is for me and that chat is not already on screen
    if (to === meId) {
      const viewing =
        document.visibilityState === 'visible' && window.location.hash.startsWith(`#/messages/${from}`);
      if (!viewing) {
        setNotices((list) => [...list.slice(-2), { id: uid('n'), fromId: from, text: body }]);
      }
    }
  };

  const dismissNotice = (id) => setNotices((list) => list.filter((n) => n.id !== id));

  const sendMessage = (toId, text) => {
    const clean = text.trim();
    if (!clean) return;
    pushMessage(meId, toId, clean);
    // Demo only: the other person answers after a moment
    const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
    window.setTimeout(() => pushMessage(toId, meId, reply), 1400);
  };

  // Demo only: a connection writes to you ~10s after login so you can see the notification
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const friend = connectionsOf(meId)[0];
      if (!friend) return;
      pushMessage(friend, meId, INCOMING_DEMO[Math.floor(Math.random() * INCOMING_DEMO.length)]);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const markRead = (otherId) =>
    setData((d) => {
      const key = threadKey(meId, otherId);
      const t = d.threads[key];
      if (!t || !t.unread?.[meId]) return d;
      return { ...d, threads: { ...d.threads, [key]: { ...t, unread: { ...t.unread, [meId]: 0 } } } };
    });

  // ---- Clubs ----
  const membersOf = (clubId) => data.clubMembers[clubId] || [];
  const isMember = (clubId) => membersOf(clubId).includes(meId);
  const myClubs = CLUBS.filter((c) => isMember(c.id));
  const toggleClub = (clubId) =>
    setData((d) => {
      const list = d.clubMembers[clubId] || [];
      return {
        ...d,
        clubMembers: {
          ...d.clubMembers,
          [clubId]: list.includes(meId) ? list.filter((i) => i !== meId) : [...list, meId],
        },
      };
    });

  const resetDemoData = () => setData(makeSeed());

  const value = {
    me, people, userOf, updateProfile,
    posts: data.posts, addPost, toggleLike, addComment,
    statusWith, connectionsOf, incomingRequests, sentRequests,
    sendRequest, cancelRequest: dropEdge, declineRequest: dropEdge, removeConnection: dropEdge, acceptRequest,
    threadWith, totalUnread, sendMessage, markRead,
    notices, dismissNotice,
    clubs: CLUBS, membersOf, isMember, myClubs, toggleClub,
    resetDemoData,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside <AppDataProvider>');
  return ctx;
}