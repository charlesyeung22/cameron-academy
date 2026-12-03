import type { Profile, SavedData, Settings } from '../types';
import { emptyStats } from './progress';

export const STORAGE_KEY = 'cameronAcademy_v3';
const LEGACY_PROFILES_KEY = 'cameronAcademy_v2';
const LEGACY_AUDIO_KEY = 'cameronAcademy_audio';

export const defaultSettings: Settings = { music: true, sfx: true, motion: 'system', textSize: 'normal' };

type Store = Pick<Storage, 'getItem' | 'setItem'>;

function safeParse(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

interface LegacyModule {
  status?: string;
  stars?: number;
  correct?: number;
  total?: number;
}
interface LegacyProfile {
  id?: number | string;
  name?: string;
  avatar?: string;
  totalStars?: number;
  totalXP?: number;
  currentStreak?: number;
  achievements?: string[];
  subjects?: Record<string, { modules?: Record<string, LegacyModule> }>;
}

/** Converts a profile saved by the original single-file app (v2). */
export function migrateLegacyProfile(lp: LegacyProfile, now = new Date()): Profile {
  const iso = now.toISOString();
  const modules: Profile['modules'] = {};
  for (const subject of Object.values(lp.subjects ?? {})) {
    for (const [id, m] of Object.entries(subject.modules ?? {})) {
      if (m.status === 'completed' || (m.stars ?? 0) > 0) {
        modules[id] = {
          stars: Math.max(1, Math.min(3, m.stars ?? 1)),
          bestCorrect: m.correct ?? 0,
          total: m.total ?? 10,
          attempts: 1,
          completedAt: iso,
        };
      }
    }
  }
  const stars = Object.values(modules).reduce((s, m) => s + m.stars, 0);
  return {
    id: String(lp.id ?? `p-${now.getTime()}`),
    name: lp.name?.trim() || 'Learner',
    avatar: lp.avatar || '🐉',
    createdAt: iso,
    lastActive: iso,
    totalStars: Math.max(lp.totalStars ?? 0, stars),
    totalXP: lp.totalXP ?? 0,
    streak: { count: 0, lastDate: null },
    bestRun: 0,
    achievements: Array.isArray(lp.achievements) ? lp.achievements : [],
    modules,
    stats: emptyStats(),
    rapidBest: 0,
    lastModule: null,
  };
}

export function load(store: Store = localStorage): SavedData {
  const current = safeParse(store.getItem(STORAGE_KEY)) as Partial<SavedData> | null;
  if (current && current.version === 3 && Array.isArray(current.profiles)) {
    return {
      version: 3,
      profiles: current.profiles.map((p) => ({ ...p, stats: { ...emptyStats(), ...p.stats } })),
      settings: { ...defaultSettings, ...current.settings },
    };
  }
  const legacy = safeParse(store.getItem(LEGACY_PROFILES_KEY));
  const audio = safeParse(store.getItem(LEGACY_AUDIO_KEY)) as { musicOn?: boolean; sfxOn?: boolean } | null;
  return {
    version: 3,
    profiles: Array.isArray(legacy) ? (legacy as LegacyProfile[]).map((p) => migrateLegacyProfile(p)) : [],
    settings: {
      ...defaultSettings,
      ...(typeof audio?.musicOn === 'boolean' ? { music: audio.musicOn } : {}),
      ...(typeof audio?.sfxOn === 'boolean' ? { sfx: audio.sfxOn } : {}),
    },
  };
}

export function save(data: SavedData, store: Store = localStorage): void {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Private mode or full storage: keep working in memory.
  }
}
