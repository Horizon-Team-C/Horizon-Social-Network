import { USERS, getUserById } from '../data/users';

const SESSION_KEY = 'horizon.session';

export function toPublicUser(user) {
  const copy = { ...user };
  delete copy.password;
  return copy;
}

// Mock login. Replace the body with a fetch() to your API later; keep the return shape.
export function authenticate(email, password) {
  const normalized = String(email).trim().toLowerCase();
  const user = USERS.find((u) => u.email === normalized);

  if (!user || user.password !== password) {
    return { ok: false, message: 'Incorrect email or password.' };
  }
  if (user.status === 'pending') {
    return { ok: false, message: 'Your account is still waiting for admin verification.' };
  }
  return { ok: true, user: toPublicUser(user) };
}

export function saveSession(user) {
  try {
    localStorage.setItem(SESSION_KEY, user.id);
  } catch {
    /* storage unavailable: the session just won't survive a refresh */
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

export function getSessionUser() {
  try {
    const id = localStorage.getItem(SESSION_KEY);
    const user = id ? getUserById(id) : null;
    return user && user.status !== 'pending' ? toPublicUser(user) : null;
  } catch {
    return null;
  }
}