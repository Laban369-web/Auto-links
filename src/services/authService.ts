import { UserProfile } from '../types/links';
import { isFirebaseConfigured } from './firebase';
import { SAMPLE_USER_ID } from '../data/sampleData';

const SESSION_KEY = 'treas_auth_session_v1';
const USERS_DB_KEY = 'treas_registered_users_v1';

interface StoredUserRecord {
  uid: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

function simpleEncode(value: string): string {
  return btoa(unescape(encodeURIComponent(value)));
}

function readUsers(): StoredUserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_DB_KEY);
    return raw ? (JSON.parse(raw) as StoredUserRecord[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUserRecord[]): void {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

export function getStoredSession(): UserProfile | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function saveSession(user: UserProfile): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Registers a free user account.
 * Structured to swap directly into Firebase `createUserWithEmailAndPassword` + `updateProfile`.
 */
export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<UserProfile> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name.trim();

  if (!cleanName || cleanName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters long.');
  }

  // Simulated async network latency matching Firebase Auth UX
  await new Promise((resolve) => setTimeout(resolve, 300));

  const users = readUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Please log in instead.');
  }

  const newRecord: StoredUserRecord = {
    uid: `usr_${Date.now().toString(36)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: simpleEncode(password),
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, newRecord]);

  const profile: UserProfile = {
    uid: newRecord.uid,
    name: newRecord.name,
    email: newRecord.email,
    createdAt: newRecord.createdAt,
    authProvider: isFirebaseConfigured() ? 'firebase' : 'local',
  };

  saveSession(profile);
  return profile;
}

/**
 * Signs in an existing user with email and password.
 * Structured to swap directly into Firebase `signInWithEmailAndPassword`.
 */
export async function loginUser(email: string, password: string): Promise<UserProfile> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!password) {
    throw new Error('Please enter your password.');
  }

  await new Promise((resolve) => setTimeout(resolve, 260));

  const users = readUsers();
  const matched = users.find((u) => u.email === cleanEmail);

  if (!matched) {
    throw new Error('No account found for this email. Register free or use the sample workspace.');
  }
  if (matched.passwordHash !== simpleEncode(password)) {
    throw new Error('Incorrect password. Please try again.');
  }

  const profile: UserProfile = {
    uid: matched.uid,
    name: matched.name,
    email: matched.email,
    createdAt: matched.createdAt,
    authProvider: isFirebaseConfigured() ? 'firebase' : 'local',
  };

  saveSession(profile);
  return profile;
}

export function loginDemoWorkspace(): UserProfile {
  const demoUser: UserProfile = {
    uid: SAMPLE_USER_ID,
    name: 'Alex Rivera',
    email: 'alex@treasautolinks.app',
    createdAt: '2026-11-15T10:00:00.000Z',
    authProvider: 'local',
  };
  saveSession(demoUser);
  return demoUser;
}
