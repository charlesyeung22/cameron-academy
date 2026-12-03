/** Fisher-Yates shuffle that returns a new array. `rand` is injectable for tests. */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export const randInt = (min: number, max: number, rand: () => number = Math.random) =>
  Math.floor(rand() * (max - min + 1)) + min;

export const pick = <T>(items: readonly T[], rand: () => number = Math.random): T =>
  items[Math.floor(rand() * items.length)] as T;
