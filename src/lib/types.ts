// ═══════════════════════════════════════════════════
// ECLIPSE — Core Type Definitions
// ═══════════════════════════════════════════════════

// ── Enums ──────────────────────────────────────────

export type Archetype = 'stillness' | 'fire' | 'drift' | 'clarity' | 'velvet-night';

export type Orbit = 'focus' | 'reflection' | 'creation' | 'calm' | 'momentum';

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'anytime';

export type EnergyType = 'high' | 'medium' | 'low' | 'restorative';

export type RitualStatus = 'active' | 'completed' | 'archived';

export type SessionStatus = 'pending' | 'active' | 'paused' | 'completed' | 'abandoned';

export type MoodLabel =
  | 'serene'
  | 'focused'
  | 'energized'
  | 'reflective'
  | 'restless'
  | 'heavy'
  | 'luminous'
  | 'drifting';

export type ArchiveItemType = 'ritual' | 'session' | 'dream' | 'mood';

export type TypographyTone = 'sharp' | 'elegant' | 'minimal';

export type ContrastMode = 'default' | 'high';

// ── Entities ───────────────────────────────────────

export interface UserPreferences {
  id: string;
  universeName: string;
  selectedArchetype: Archetype;
  selectedOrbit: Orbit;
  theme: Archetype; // palette is archetype-driven
  motionIntensity: number; // 0–100
  particleDensity: number; // 0–100
  blurLevel: number; // 0–100
  contrastMode: ContrastMode;
  typographyTone: TypographyTone;
  reducedMotion: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string;
}

export interface Ritual {
  id: string;
  title: string;
  description: string;
  category: string;
  timeOfDay: TimeOfDay;
  energyType: EnergyType;
  status: RitualStatus;
  sortOrder: number;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface FocusSession {
  id: string;
  intention: string;
  durationMinutes: number;
  actualDurationSeconds: number;
  status: SessionStatus;
  startedAt: string | null;
  endedAt: string | null;
  notes: string;
  createdAt: string;
}

export interface DreamEntry {
  id: string;
  title: string;
  body: string;
  colorTag: string; // hex color
  xPosition: number;
  yPosition: number;
  zIndex: number;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MoodEntry {
  id: string;
  label: MoodLabel;
  intensity: number; // 1–5
  reflection: string;
  createdAt: string;
}

export interface ArchiveItem {
  id: string;
  type: ArchiveItemType;
  sourceId: string;
  title: string;
  preview: string;
  createdAt: string;
}

// ── Storage Keys ───────────────────────────────────

export const STORAGE_KEYS = {
  preferences: 'eclipse:preferences',
  rituals: 'eclipse:rituals',
  sessions: 'eclipse:sessions',
  dreams: 'eclipse:dreams',
  moods: 'eclipse:moods',
  archive: 'eclipse:archive',
  onboarded: 'eclipse:onboarded',
} as const;
