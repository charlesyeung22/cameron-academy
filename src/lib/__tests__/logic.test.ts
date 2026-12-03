import { describe, expect, it } from 'vitest';
import { questionBank } from '../../data/questions';
import { allModuleIds, modules, moduleInfo } from '../../data/curriculum';
import { advance, answer, createSession, currentItem, isFinished, RETRY_GAP, starsFor } from '../session';
import { generateRapidMath } from '../rapidMath';
import { applyResult, newProfile, suggestedModule, liveStreak, type SessionResult } from '../progress';
import { load, migrateLegacyProfile, STORAGE_KEY } from '../storage';
import type { Question } from '../../types';

const qs = (n: number): Question[] =>
  Array.from({ length: n }, (_, i) => ({ id: i, q: `Q${i}`, opts: ['a', 'b', 'c', 'd'], ans: 'a', exp: '' }));

describe('question bank', () => {
  it('has content and metadata for every module', () => {
    for (const [subject, ids] of Object.entries(modules)) {
      for (const id of ids) {
        const list = questionBank[subject as keyof typeof questionBank][id];
        expect(list?.length, id).toBeGreaterThanOrEqual(10);
        expect(moduleInfo[id], id).toBeDefined();
      }
    }
  });
  it('every answer is one of its options and options are unique', () => {
    for (const subject of Object.values(questionBank))
      for (const list of Object.values(subject))
        for (const q of list) {
          expect(q.opts).toContain(q.ans);
          expect(new Set(q.opts).size).toBe(q.opts.length);
        }
  });
});

describe('session', () => {
  it('re-queues a missed question a few questions later, once', () => {
    let s = createSession(qs(6));
    s = answer(s, 'b');
    expect(s.items).toHaveLength(7);
    expect(s.items[1 + RETRY_GAP]?.retry).toBe(true);
    s = advance(s);
    expect(currentItem(s)?.question.id).toBe(1);
  });

  it('does not re-queue a missed retry again and finishes', () => {
    let s = createSession(qs(1));
    s = advance(answer(s, 'b'));
    expect(currentItem(s)?.retry).toBe(true);
    s = advance(answer(s, 'b'));
    expect(isFinished(s)).toBe(true);
    expect(s.firstTryCorrect).toBe(0);
  });

  it('scores first-try accuracy, XP and best run', () => {
    let s = createSession(qs(3));
    s = advance(answer(s, 'a'));
    s = advance(answer(s, 'a'));
    s = advance(answer(s, 'c'));
    s = advance(answer(s, 'a')); // retry
    expect(isFinished(s)).toBe(true);
    expect(s.firstTryCorrect).toBe(2);
    expect(s.retryCorrect).toBe(1);
    expect(s.xp).toBe(25);
    expect(s.bestRun).toBe(2);
  });

  it('maps accuracy to stars', () => {
    expect(starsFor(10, 10)).toBe(3);
    expect(starsFor(8, 10)).toBe(3);
    expect(starsFor(6, 10)).toBe(2);
    expect(starsFor(2, 10)).toBe(1);
  });
});

describe('rapid math', () => {
  it('builds valid questions with 4 distinct non-negative options', () => {
    for (const q of generateRapidMath(300)) {
      expect(q.opts).toHaveLength(4);
      expect(new Set(q.opts).size).toBe(4);
      expect(q.opts).toContain(q.ans);
      expect(q.opts.every((o) => Number(o) >= 0)).toBe(true);
    }
  });
});

describe('progress', () => {
  const result = (over: Partial<SessionResult> = {}): SessionResult => ({
    kind: 'module', subject: 'math', moduleId: 'counting-1000', firstTryCorrect: 9, total: 10,
    answered: 11, correctAnswers: 10, bestRun: 6, xp: 95, stars: 3, ...over,
  });

  it('awards stars once and only the improvement on replay', () => {
    const p0 = newProfile('Cameron', '🐉');
    const a = applyResult(p0, result({ stars: 2 }), new Date('2026-12-01T10:00:00'));
    expect(a.profile.totalStars).toBe(2);
    expect(a.newAchievements).toContain('first-star');
    const b = applyResult(a.profile, result({ stars: 3 }), new Date('2026-12-01T11:00:00'));
    expect(b.starsGained).toBe(1);
    expect(b.profile.totalStars).toBe(3);
    const c = applyResult(b.profile, result({ stars: 1 }), new Date('2026-12-01T12:00:00'));
    expect(c.profile.totalStars).toBe(3);
    expect(c.profile.modules['counting-1000']?.attempts).toBe(3);
  });

  it('tracks daily streaks and the On Fire badge', () => {
    let p = newProfile('Cameron', '🐉');
    for (const day of ['2026-12-01', '2026-12-02', '2026-12-03']) {
      const o = applyResult(p, result(), new Date(`${day}T09:00:00`));
      p = o.profile;
    }
    expect(p.streak.count).toBe(3);
    expect(p.achievements).toContain('on-fire');
    expect(liveStreak(p, '2026-12-04')).toBe(3);
    expect(liveStreak(p, '2026-12-06')).toBe(0);
    p = applyResult(p, result(), new Date('2026-12-06T09:00:00')).profile;
    expect(p.streak.count).toBe(1);
  });

  it('suggests the next unfinished lesson in the last subject', () => {
    const p = applyResult(newProfile('C', '🐉'), result(), new Date()).profile;
    expect(suggestedModule(p)).toEqual({ subject: 'math', moduleId: 'skip-counting' });
  });

  it('awards Academy Master when every module is done', () => {
    let p = newProfile('C', '🐉');
    for (const [subject, ids] of Object.entries(modules))
      for (const moduleId of ids) p = applyResult(p, result({ subject: subject as never, moduleId }), new Date()).profile;
    expect(p.achievements).toEqual(expect.arrayContaining(['math-monster', 'bookworm', 'lab-monster', 'dragon-scholar', 'monster-master']));
    expect(p.totalStars).toBe(allModuleIds.length * 3);
  });
});

describe('storage', () => {
  const memory = (init: Record<string, string>) => {
    const m = new Map(Object.entries(init));
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  };

  it('migrates profiles and audio prefs from the original app', () => {
    const legacy = [{
      id: 1700000000000, name: 'Cameron', avatar: '🐲', totalStars: 5, totalXP: 120, achievements: ['first-star'],
      subjects: { math: { modules: { 'counting-1000': { status: 'completed', stars: 3, correct: 9, total: 10 }, 'skip-counting': { status: 'available', stars: 0 } } } },
    }];
    const data = load(memory({ cameronAcademy_v2: JSON.stringify(legacy), cameronAcademy_audio: JSON.stringify({ musicOn: false, sfxOn: true }) }));
    expect(data.profiles).toHaveLength(1);
    const p = data.profiles[0]!;
    expect(p.name).toBe('Cameron');
    expect(p.modules['counting-1000']?.stars).toBe(3);
    expect(p.modules['skip-counting']).toBeUndefined();
    expect(p.totalXP).toBe(120);
    expect(data.settings.music).toBe(false);
  });

  it('survives corrupt storage', () => {
    const data = load(memory({ [STORAGE_KEY]: '{not json', cameronAcademy_v2: 'nope' }));
    expect(data.profiles).toEqual([]);
  });

  it('migrateLegacyProfile tolerates missing fields', () => {
    expect(migrateLegacyProfile({}).name).toBe('Learner');
  });
});
