export interface LocalUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  user?: LocalUser;
  error?: string;
}

const STORAGE_KEY = 'bytes-audio-users';
const SESSION_KEY = 'bytes-audio-session';

function readUsers(storage: Storage): LocalUser[] {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as LocalUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(storage: Storage, users: LocalUser[]) {
  storage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function signUpUser(payload: SignUpPayload, storage: Storage = window.localStorage): AuthResult {
  const users = readUsers(storage);
  const exists = users.some((user) => user.email.toLowerCase() === payload.email.toLowerCase());

  if (exists) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const user: LocalUser = {
    id: crypto.randomUUID(),
    name: payload.name,
    email: payload.email,
    password: payload.password,
  };

  writeUsers(storage, [...users, user]);
  storage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));

  return { ok: true, user };
}

export function signInUser(payload: SignInPayload, storage: Storage = window.localStorage): AuthResult {
  const users = readUsers(storage);
  const user = users.find((entry) => entry.email.toLowerCase() === payload.email.toLowerCase());

  if (!user || user.password !== payload.password) {
    return { ok: false, error: 'Invalid email or password.' };
  }

  storage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  return { ok: true, user };
}

export function signOutUser(storage: Storage = window.localStorage) {
  storage.removeItem(SESSION_KEY);
}

export function getCurrentUser(storage: Storage = window.localStorage): LocalUser | undefined {
  const raw = storage.getItem(SESSION_KEY);
  if (!raw) return undefined;

  try {
    const parsed = JSON.parse(raw) as { userId?: string };
    if (!parsed.userId) return undefined;

    const users = readUsers(storage);
    return users.find((user) => user.id === parsed.userId);
  } catch {
    return undefined;
  }
}
