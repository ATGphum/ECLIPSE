import { v4 as uuid } from 'uuid';
import type {
  UserPreferences,
  Ritual,
  FocusSession,
  DreamEntry,
  MoodEntry,
} from './types';
import { STORAGE_KEYS } from './types';
import { isOnboarded, setOnboarded } from './storage';

function defaultPreferences(): UserPreferences {
  const now = new Date().toISOString();
  return {
    id: uuid(),
    universeName: '',
    selectedArchetype: 'stillness',
    selectedOrbit: 'focus',
    theme: 'stillness',
    motionIntensity: 70,
    particleDensity: 50,
    blurLevel: 30,
    contrastMode: 'default',
    typographyTone: 'elegant',
    reducedMotion: false,
    createdAt: now,
    updatedAt: now,
  };
}

function seedRituals(): Ritual[] {
  const now = new Date().toISOString();
  const base = {
    status: 'active' as const,
    archived: false,
    createdAt: now,
    updatedAt: now,
    completedAt: null,
  };
  return [
    { id: uuid(), title: 'Morning Alignment', description: 'Set the tone before the world arrives', category: 'mindfulness', timeOfDay: 'morning', energyType: 'medium', sortOrder: 0, ...base },
    { id: uuid(), title: 'Deep Work Descent', description: 'Sink below the surface noise', category: 'focus', timeOfDay: 'day', energyType: 'high', sortOrder: 1, ...base },
    { id: uuid(), title: 'Reset the Air', description: 'Clear residual weight between tasks', category: 'recovery', timeOfDay: 'day', energyType: 'low', sortOrder: 2, ...base },
    { id: uuid(), title: 'Sunset Review', description: 'Observe what moved and what stayed still', category: 'reflection', timeOfDay: 'evening', energyType: 'restorative', sortOrder: 3, ...base },
    { id: uuid(), title: 'Night Drift', description: 'Let the mind wander into quiet orbit', category: 'creative', timeOfDay: 'evening', energyType: 'low', sortOrder: 4, ...base },
  ];
}

function seedDreams(): DreamEntry[] {
  const now = new Date().toISOString();
  const base = { archived: false, createdAt: now, updatedAt: now };
  return [
    { id: uuid(), title: 'A room made of reflected rain', body: 'Every surface returning light back to itself, infinitely patient.', colorTag: '#7DD3C0', xPosition: 120, yPosition: 80, zIndex: 1, ...base },
    { id: uuid(), title: 'Interface as weather', body: 'What if software changed like seasons — slowly, inevitably, beautifully.', colorTag: '#8B5CF6', xPosition: 340, yPosition: 200, zIndex: 2, ...base },
    { id: uuid(), title: 'Blue fire, but calm', body: 'Intensity without violence. Heat without destruction. Focus without force.', colorTag: '#4A90D9', xPosition: 520, yPosition: 120, zIndex: 3, ...base },
    { id: uuid(), title: 'A timeline that feels sacred', body: 'Not a line at all — a spiral, each loop slightly higher than the last.', colorTag: '#C9B99A', xPosition: 200, yPosition: 340, zIndex: 4, ...base },
  ];
}

function seedSessions(): FocusSession[] {
  const now = new Date();
  return [
    {
      id: uuid(),
      intention: 'Find the shape of the problem',
      durationMinutes: 25,
      actualDurationSeconds: 1500,
      status: 'completed',
      startedAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
      endedAt: new Date(now.getTime() - 86400000 * 2 + 1500000).toISOString(),
      notes: 'Clarity arrived in the last five minutes.',
      createdAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
    },
    {
      id: uuid(),
      intention: 'Write without editing',
      durationMinutes: 15,
      actualDurationSeconds: 900,
      status: 'completed',
      startedAt: new Date(now.getTime() - 86400000).toISOString(),
      endedAt: new Date(now.getTime() - 86400000 + 900000).toISOString(),
      notes: '',
      createdAt: new Date(now.getTime() - 86400000).toISOString(),
    },
    {
      id: uuid(),
      intention: 'Sit with the discomfort',
      durationMinutes: 10,
      actualDurationSeconds: 600,
      status: 'completed',
      startedAt: new Date(now.getTime() - 3600000 * 4).toISOString(),
      endedAt: new Date(now.getTime() - 3600000 * 4 + 600000).toISOString(),
      notes: 'Harder than expected. Worth it.',
      createdAt: new Date(now.getTime() - 3600000 * 4).toISOString(),
    },
  ];
}

function seedMoods(): MoodEntry[] {
  const now = new Date();
  return [
    { id: uuid(), label: 'serene', intensity: 4, reflection: 'The morning light was enough.', createdAt: new Date(now.getTime() - 86400000 * 3).toISOString() },
    { id: uuid(), label: 'focused', intensity: 5, reflection: '', createdAt: new Date(now.getTime() - 86400000 * 2).toISOString() },
    { id: uuid(), label: 'drifting', intensity: 3, reflection: 'Between thoughts, a kind of weightlessness.', createdAt: new Date(now.getTime() - 86400000).toISOString() },
    { id: uuid(), label: 'luminous', intensity: 4, reflection: 'Something clicked into place.', createdAt: new Date(now.getTime() - 3600000 * 6).toISOString() },
  ];
}

export function loadSeedData(): void {
  if (typeof window === 'undefined') return;
  if (isOnboarded()) return;

  const prefs = defaultPreferences();
  localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(prefs));
  localStorage.setItem(STORAGE_KEYS.rituals, JSON.stringify(seedRituals()));
  localStorage.setItem(STORAGE_KEYS.dreams, JSON.stringify(seedDreams()));
  localStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(seedSessions()));
  localStorage.setItem(STORAGE_KEYS.moods, JSON.stringify(seedMoods()));
  localStorage.setItem(STORAGE_KEYS.archive, JSON.stringify([]));
}
