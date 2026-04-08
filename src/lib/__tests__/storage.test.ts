import { describe, it, expect, beforeEach } from 'vitest';
import {
  getCollection,
  getById,
  createItem,
  updateItem,
  deleteItem,
  getPreferences,
  setPreferences,
  updatePreferences,
  isOnboarded,
  setOnboarded,
  clearAll,
  rituals,
} from '../storage';
import type { UserPreferences, Ritual } from '../types';
import { STORAGE_KEYS } from '../types';

beforeEach(() => {
  localStorage.clear();
});

describe('generic collection CRUD', () => {
  const KEY = 'test:items';

  it('returns empty array for nonexistent key', () => {
    expect(getCollection(KEY)).toEqual([]);
  });

  it('creates an item with generated id', () => {
    const item = createItem<{ id: string; name: string }>(KEY, { name: 'Alpha' });
    expect(item.id).toBeDefined();
    expect(item.name).toBe('Alpha');
    expect(getCollection(KEY)).toHaveLength(1);
  });

  it('gets an item by id', () => {
    const item = createItem<{ id: string; value: number }>(KEY, { value: 42 });
    const found = getById<{ id: string; value: number }>(KEY, item.id);
    expect(found).toEqual(item);
  });

  it('returns null for nonexistent id', () => {
    expect(getById(KEY, 'nope')).toBeNull();
  });

  it('updates an item', () => {
    const item = createItem<{ id: string; name: string }>(KEY, { name: 'Before' });
    const updated = updateItem<{ id: string; name: string }>(KEY, item.id, { name: 'After' });
    expect(updated?.name).toBe('After');
    expect(getById<{ id: string; name: string }>(KEY, item.id)?.name).toBe('After');
  });

  it('returns null when updating nonexistent item', () => {
    expect(updateItem<{ id: string; name: string }>(KEY, 'nope', { name: 'x' })).toBeNull();
  });

  it('deletes an item', () => {
    const item = createItem<{ id: string }>(KEY, {});
    expect(deleteItem(KEY, item.id)).toBe(true);
    expect(getCollection(KEY)).toHaveLength(0);
  });

  it('returns false when deleting nonexistent item', () => {
    expect(deleteItem(KEY, 'nope')).toBe(false);
  });
});

describe('UserPreferences singleton', () => {
  const prefs: UserPreferences = {
    id: 'pref-1',
    universeName: 'My Universe',
    selectedArchetype: 'stillness',
    selectedOrbit: 'focus',
    theme: 'stillness',
    motionIntensity: 70,
    particleDensity: 50,
    blurLevel: 30,
    contrastMode: 'default',
    typographyTone: 'elegant',
    reducedMotion: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };

  it('returns null when no preferences exist', () => {
    expect(getPreferences()).toBeNull();
  });

  it('sets and gets preferences', () => {
    setPreferences(prefs);
    expect(getPreferences()).toEqual(prefs);
  });

  it('updates preferences partially', () => {
    setPreferences(prefs);
    const updated = updatePreferences({ universeName: 'New Name' });
    expect(updated?.universeName).toBe('New Name');
    expect(updated?.selectedArchetype).toBe('stillness');
  });

  it('returns null when updating without existing preferences', () => {
    expect(updatePreferences({ universeName: 'x' })).toBeNull();
  });
});

describe('onboarding', () => {
  it('defaults to false', () => {
    expect(isOnboarded()).toBe(false);
  });

  it('sets onboarded state', () => {
    setOnboarded(true);
    expect(isOnboarded()).toBe(true);
  });
});

describe('typed collection shortcuts', () => {
  it('creates and retrieves a ritual', () => {
    const now = new Date().toISOString();
    const ritual = rituals.create({
      title: 'Morning Alignment',
      description: 'Start the day with intention',
      category: 'morning',
      timeOfDay: 'morning',
      energyType: 'medium',
      status: 'active',
      sortOrder: 0,
      archived: false,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    });
    expect(ritual.id).toBeDefined();
    expect(rituals.getAll()).toHaveLength(1);
    expect(rituals.getById(ritual.id)?.title).toBe('Morning Alignment');
  });
});

describe('clearAll', () => {
  it('removes all eclipse keys', () => {
    setOnboarded(true);
    setPreferences({
      id: '1',
      universeName: 'Test',
      selectedArchetype: 'fire',
      selectedOrbit: 'calm',
      theme: 'fire',
      motionIntensity: 50,
      particleDensity: 50,
      blurLevel: 50,
      contrastMode: 'default',
      typographyTone: 'sharp',
      reducedMotion: false,
      createdAt: '',
      updatedAt: '',
    });
    clearAll();
    expect(isOnboarded()).toBe(false);
    expect(getPreferences()).toBeNull();
  });
});
