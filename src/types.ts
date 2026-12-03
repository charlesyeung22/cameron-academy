export type SubjectId = 'math' | 'reading' | 'science' | 'animals';

export interface Question {
  id: number;
  /** Emoji, image URL, or `inat:<scientific name>` for an iNaturalist photo. */
  pic?: string;
  /** Short teaching tip shown before the question ("teach before test"). */
  ctx?: string;
  q: string;
  opts: string[];
  ans: string;
  exp: string;
}

export type QuestionBank = Record<SubjectId, Record<string, Question[]>>;

export interface ModuleProgress {
  stars: number; // best star rating, 0-3
  bestCorrect: number;
  total: number;
  attempts: number;
  completedAt?: string;
}

export interface SubjectStats {
  answered: number;
  correct: number;
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  createdAt: string;
  lastActive: string;
  totalStars: number;
  totalXP: number;
  streak: { count: number; lastDate: string | null };
  bestRun: number;
  achievements: string[];
  modules: Record<string, ModuleProgress>;
  stats: Record<SubjectId | 'rapid', SubjectStats>;
  rapidBest: number;
  lastModule: { subject: SubjectId; moduleId: string } | null;
}

export interface Settings {
  music: boolean;
  sfx: boolean;
  motion: 'system' | 'reduced';
  textSize: 'normal' | 'large';
}

export interface SavedData {
  version: 3;
  profiles: Profile[];
  settings: Settings;
}
