import type { Question } from '../types';
import { shuffle } from './random';

/**
 * A lesson session.
 *
 * Research notes applied here:
 * - Micro-learning: one module is about 10 questions.
 * - Spaced repetition within the session: a missed question comes back a few
 *   questions later (or at the end), so the child retrieves it again after
 *   seeing the explanation.
 * - Options are shuffled each time so position cannot be memorised.
 */
export interface SessionItem {
  question: Question;
  options: string[];
  retry: boolean;
}

export interface Session {
  items: SessionItem[];
  index: number;
  selected: string | null;
  uniqueCount: number;
  firstTryCorrect: number;
  retryCorrect: number;
  answered: number;
  run: number;
  bestRun: number;
  xp: number;
}

export const XP_FIRST_TRY = 10;
export const XP_RETRY = 5;
/** How many questions later a missed question reappears. */
export const RETRY_GAP = 3;

export function createSession(questions: Question[], rand: () => number = Math.random): Session {
  return {
    items: questions.map((question) => ({ question, options: shuffle(question.opts, rand), retry: false })),
    index: 0,
    selected: null,
    uniqueCount: questions.length,
    firstTryCorrect: 0,
    retryCorrect: 0,
    answered: 0,
    run: 0,
    bestRun: 0,
    xp: 0,
  };
}

export const currentItem = (s: Session): SessionItem | undefined => s.items[s.index];
export const isAnswered = (s: Session) => s.selected !== null;
export const isCorrectSelection = (s: Session) => {
  const item = currentItem(s);
  return !!item && s.selected === item.question.ans;
};
export const isFinished = (s: Session) => s.index >= s.items.length;

export function answer(s: Session, option: string, rand: () => number = Math.random): Session {
  const item = currentItem(s);
  if (!item || s.selected !== null) return s;
  const correct = option === item.question.ans;
  const run = correct ? s.run + 1 : 0;
  const next: Session = {
    ...s,
    selected: option,
    answered: s.answered + 1,
    run,
    bestRun: Math.max(s.bestRun, run),
  };
  if (correct) {
    if (item.retry) {
      next.retryCorrect += 1;
      next.xp += XP_RETRY;
    } else {
      next.firstTryCorrect += 1;
      next.xp += XP_FIRST_TRY;
    }
  } else if (!item.retry) {
    const retryItem: SessionItem = { question: item.question, options: shuffle(item.question.opts, rand), retry: true };
    const at = Math.min(s.index + 1 + RETRY_GAP, s.items.length);
    next.items = [...s.items.slice(0, at), retryItem, ...s.items.slice(at)];
  }
  return next;
}

export function advance(s: Session): Session {
  if (s.selected === null) return s;
  return { ...s, index: s.index + 1, selected: null };
}

/** Stars come from first-try accuracy so they reflect real understanding. */
export function starsFor(firstTryCorrect: number, total: number): number {
  if (total === 0) return 0;
  const acc = firstTryCorrect / total;
  return acc >= 0.8 ? 3 : acc >= 0.6 ? 2 : 1;
}
