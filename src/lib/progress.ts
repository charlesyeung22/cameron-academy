import { modules, allModuleIds } from '../data/curriculum';
import type { Profile, SubjectId } from '../types';
import { daysBetween, localDay } from './date';

export function newProfile(name: string, avatar: string, now = new Date()): Profile {
  const iso = now.toISOString();
  return {
    id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `p-${now.getTime()}`,
    name: name.trim(),
    avatar,
    createdAt: iso,
    lastActive: iso,
    totalStars: 0,
    totalXP: 0,
    streak: { count: 0, lastDate: null },
    bestRun: 0,
    achievements: [],
    modules: {},
    stats: emptyStats(),
    rapidBest: 0,
    lastModule: null,
  };
}

export function emptyStats(): Profile['stats'] {
  const z = () => ({ answered: 0, correct: 0 });
  return { math: z(), reading: z(), science: z(), animals: z(), rapid: z() };
}

/** Streak shown to the child: drops to 0 if they missed a whole day. */
export function liveStreak(p: Profile, today = localDay()): number {
  if (!p.streak.lastDate) return 0;
  return daysBetween(p.streak.lastDate, today) <= 1 ? p.streak.count : 0;
}

export function completedCount(p: Profile, subject: SubjectId): number {
  return modules[subject].filter((m) => (p.modules[m]?.stars ?? 0) > 0).length;
}

/** The next unfinished module in the subject the child last worked on. */
export function suggestedModule(p: Profile): { subject: SubjectId; moduleId: string } | null {
  if (!p.lastModule) return null;
  const { subject, moduleId } = p.lastModule;
  const list = modules[subject];
  const start = Math.max(0, list.indexOf(moduleId));
  const ordered = [...list.slice(start), ...list.slice(0, start)];
  const next = ordered.find((m) => !(p.modules[m]?.stars ?? 0));
  return next ? { subject, moduleId: next } : null;
}

export interface SessionResult {
  kind: 'module' | 'rapid';
  subject?: SubjectId;
  moduleId?: string;
  firstTryCorrect: number;
  total: number;
  answered: number;
  correctAnswers: number;
  bestRun: number;
  xp: number;
  stars: number;
}

export interface Outcome {
  profile: Profile;
  starsGained: number;
  newAchievements: string[];
  improved: boolean;
}

function updateStreak(p: Profile, today: string): Profile['streak'] {
  const last = p.streak.lastDate;
  if (last === today) return p.streak;
  if (last && daysBetween(last, today) === 1) return { count: p.streak.count + 1, lastDate: today };
  return { count: 1, lastDate: today };
}

export function earnedAchievements(p: Profile): string[] {
  const done = (ids: string[]) => ids.every((m) => (p.modules[m]?.stars ?? 0) > 0);
  const earned: string[] = [];
  if (Object.values(p.modules).some((m) => m.stars > 0) || p.stats.rapid.answered > 0) earned.push('first-star');
  if (p.streak.count >= 3) earned.push('on-fire');
  if (p.bestRun >= 10) earned.push('speed-learner');
  if (done(modules.math)) earned.push('math-monster');
  if (done(modules.reading)) earned.push('bookworm');
  if (done(modules.science)) earned.push('lab-monster');
  if (done(modules.animals)) earned.push('dragon-scholar');
  if (done(allModuleIds)) earned.push('monster-master');
  return earned;
}

export function applyResult(p: Profile, r: SessionResult, now = new Date()): Outcome {
  const today = localDay(now);
  const statsKey = r.kind === 'rapid' ? 'rapid' : r.subject!;
  const prevStats = p.stats[statsKey];
  let next: Profile = {
    ...p,
    lastActive: now.toISOString(),
    totalXP: p.totalXP + r.xp,
    streak: updateStreak(p, today),
    bestRun: Math.max(p.bestRun, r.bestRun),
    stats: {
      ...p.stats,
      [statsKey]: { answered: prevStats.answered + r.answered, correct: prevStats.correct + r.correctAnswers },
    },
  };

  let starsGained = 0;
  let improved = false;
  if (r.kind === 'module' && r.moduleId && r.subject) {
    const prev = p.modules[r.moduleId];
    const prevStars = prev?.stars ?? 0;
    starsGained = Math.max(0, r.stars - prevStars);
    improved = r.stars > prevStars;
    next = {
      ...next,
      totalStars: p.totalStars + starsGained,
      lastModule: { subject: r.subject, moduleId: r.moduleId },
      modules: {
        ...p.modules,
        [r.moduleId]: {
          stars: Math.max(prevStars, r.stars),
          bestCorrect: Math.max(prev?.bestCorrect ?? 0, r.firstTryCorrect),
          total: r.total,
          attempts: (prev?.attempts ?? 0) + 1,
          completedAt: prev?.completedAt ?? now.toISOString(),
        },
      },
    };
  } else if (r.kind === 'rapid') {
    improved = r.firstTryCorrect > p.rapidBest;
    next = { ...next, rapidBest: Math.max(p.rapidBest, r.firstTryCorrect) };
  }

  const earned = earnedAchievements(next);
  const newAchievements = earned.filter((a) => !p.achievements.includes(a));
  next = { ...next, achievements: [...p.achievements, ...newAchievements] };
  return { profile: next, starsGained, newAchievements, improved };
}
