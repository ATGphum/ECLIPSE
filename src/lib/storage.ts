import { v4 as uuid } from 'uuid';
import {
  type UserPreferences,
  type Ritual,
  type FocusSession,
  type DreamEntry,
  type MoodEntry,
  type ArchiveItem,
  STORAGE_KEYS,
} from './types';

// ── Generic Helpers ────────────────────────────────

function getItem<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ── Collection CRUD ────────────────────────────────

export function getCollection<T extends { id: string }>(key: string): T[] {
  return getItem<T[]>(key) ?? [];
}

export function getById<T extends { id: string }>(key: string, id: string): T | null {
  const items = getCollection<T>(key);
  return items.find((item) => item.id === id) ?? null;
}

export function createItem<T extends { id: string }>(key: string, item: Omit<T, 'id'>): T {
  const newItem = { ...item, id: uuid() } as T;
  const items = getCollection<T>(key);
  items.push(newItem);
  setItem(key, items);
  return newItem;
}

export function updateItem<T extends { id: string }>(
  key: string,
  id: string,
  updates: Partial<T>,
): T | null {
  const items = getCollection<T>(key);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...updates };
  setItem(key, items);
  return items[index];
}

export function deleteItem<T extends { id: string }>(key: string, id: string): boolean {
  const items = getCollection<T>(key);
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  setItem(key, filtered);
  return true;
}

// ── UserPreferences (singleton) ────────────────────

export function getPreferences(): UserPreferences | null {
  return getItem<UserPreferences>(STORAGE_KEYS.preferences);
}

export function setPreferences(prefs: UserPreferences): void {
  setItem(STORAGE_KEYS.preferences, prefs);
}

export function updatePreferences(updates: Partial<UserPreferences>): UserPreferences | null {
  const current = getPreferences();
  if (!current) return null;
  const updated = { ...current, ...updates, updatedAt: new Date().toISOString() };
  setPreferences(updated);
  return updated;
}

// ── Onboarding ─────────────────────────────────────

export function isOnboarded(): boolean {
  return getItem<boolean>(STORAGE_KEYS.onboarded) ?? false;
}

export function setOnboarded(value: boolean): void {
  setItem(STORAGE_KEYS.onboarded, value);
}

// ── Typed Collection Shortcuts ─────────────────────

export const rituals = {
  getAll: () => getCollection<Ritual>(STORAGE_KEYS.rituals),
  getById: (id: string) => getById<Ritual>(STORAGE_KEYS.rituals, id),
  create: (item: Omit<Ritual, 'id'>) => createItem<Ritual>(STORAGE_KEYS.rituals, item),
  update: (id: string, updates: Partial<Ritual>) =>
    updateItem<Ritual>(STORAGE_KEYS.rituals, id, updates),
  delete: (id: string) => deleteItem<Ritual>(STORAGE_KEYS.rituals, id),
};

export const sessions = {
  getAll: () => getCollection<FocusSession>(STORAGE_KEYS.sessions),
  getById: (id: string) => getById<FocusSession>(STORAGE_KEYS.sessions, id),
  create: (item: Omit<FocusSession, 'id'>) =>
    createItem<FocusSession>(STORAGE_KEYS.sessions, item),
  update: (id: string, updates: Partial<FocusSession>) =>
    updateItem<FocusSession>(STORAGE_KEYS.sessions, id, updates),
  delete: (id: string) => deleteItem<FocusSession>(STORAGE_KEYS.sessions, id),
};

export const dreams = {
  getAll: () => getCollection<DreamEntry>(STORAGE_KEYS.dreams),
  getById: (id: string) => getById<DreamEntry>(STORAGE_KEYS.dreams, id),
  create: (item: Omit<DreamEntry, 'id'>) => createItem<DreamEntry>(STORAGE_KEYS.dreams, item),
  update: (id: string, updates: Partial<DreamEntry>) =>
    updateItem<DreamEntry>(STORAGE_KEYS.dreams, id, updates),
  delete: (id: string) => deleteItem<DreamEntry>(STORAGE_KEYS.dreams, id),
};

export const moods = {
  getAll: () => getCollection<MoodEntry>(STORAGE_KEYS.moods),
  getById: (id: string) => getById<MoodEntry>(STORAGE_KEYS.moods, id),
  create: (item: Omit<MoodEntry, 'id'>) => createItem<MoodEntry>(STORAGE_KEYS.moods, item),
  update: (id: string, updates: Partial<MoodEntry>) =>
    updateItem<MoodEntry>(STORAGE_KEYS.moods, id, updates),
  delete: (id: string) => deleteItem<MoodEntry>(STORAGE_KEYS.moods, id),
};

export const archive = {
  getAll: () => getCollection<ArchiveItem>(STORAGE_KEYS.archive),
  getById: (id: string) => getById<ArchiveItem>(STORAGE_KEYS.archive, id),
  create: (item: Omit<ArchiveItem, 'id'>) =>
    createItem<ArchiveItem>(STORAGE_KEYS.archive, item),
  update: (id: string, updates: Partial<ArchiveItem>) =>
    updateItem<ArchiveItem>(STORAGE_KEYS.archive, id, updates),
  delete: (id: string) => deleteItem<ArchiveItem>(STORAGE_KEYS.archive, id),
};

// ── Reset ──────────────────────────────────────────

export function clearAll(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
