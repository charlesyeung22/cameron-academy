import type { Question } from '../types';
import { pick, randInt, shuffle } from './random';

type Op = 'add' | 'sub' | 'mul';

/** Wrong answers a child is likely to give: off by one, off by ten, a neighbouring fact. */
function distractors(ans: number, op: Op, a: number, b: number, rand: () => number): number[] {
  const candidates = new Set<number>([ans + 1, ans - 1, ans + 10, ans - 10]);
  if (op === 'mul') {
    candidates.add(a * (b + 1));
    candidates.add(a * (b - 1));
    candidates.add(a + b);
  } else {
    candidates.add(ans + 2);
    candidates.add(ans - 2);
  }
  const pool = shuffle(
    [...candidates].filter((n) => n >= 0 && n !== ans),
    rand,
  );
  while (pool.length < 3) {
    const n = ans + randInt(-9, 9, rand);
    if (n >= 0 && n !== ans && !pool.includes(n)) pool.push(n);
  }
  return pool.slice(0, 3);
}

export function generateRapidMath(count = 15, rand: () => number = Math.random): Question[] {
  return Array.from({ length: count }, (_, i) => {
    const op = pick<Op>(['add', 'sub', 'mul'], rand);
    let a: number, b: number, ans: number, symbol: string, ctx: string;
    if (op === 'add') {
      a = randInt(10, 89, rand);
      b = randInt(10, 89, rand);
      ans = a + b;
      symbol = '+';
      ctx = 'Add the tens, then the ones, then put them together.';
    } else if (op === 'sub') {
      a = randInt(20, 99, rand);
      b = randInt(2, a - 5, rand);
      ans = a - b;
      symbol = '−';
      ctx = 'Count back, or ask: what do I add to the small number to reach the big one?';
    } else {
      a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10], rand);
      b = randInt(2, 10, rand);
      ans = a * b;
      symbol = '×';
      ctx = `${a} × ${b} means ${a} groups of ${b}. Skip count by ${b}, ${a} times.`;
    }
    const expr = `${a} ${symbol} ${b}`;
    return {
      id: 9000 + i,
      ctx,
      q: `${expr} = ?`,
      opts: [ans, ...distractors(ans, op, a, b, rand)].map(String),
      ans: String(ans),
      exp: `${expr} = ${ans}`,
    };
  });
}
