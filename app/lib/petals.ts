/** The flower drawing behind Her Bloom's cycle, progress and score. Pure, so it is easy to test. */

/** One petal pointing up from the centre, from `inner` to `outer`, narrow at the base and round at the tip. */
export function petalPath(inner: number, outer: number, width: number): string {
  const half = width / 2;
  const at = (part: number) => -(inner + (outer - inner) * part);
  return [
    `M0,${at(0)}`,
    `C${-half * 0.8},${at(0.13)} ${-half * 1.25},${at(0.58)} ${-half * 0.8},${at(0.84)}`,
    `C${-half * 0.48},${at(1.05)} ${half * 0.48},${at(1.05)} ${half * 0.8},${at(0.84)}`,
    `C${half * 1.25},${at(0.58)} ${half * 0.8},${at(0.13)} 0,${at(0)}Z`,
  ].join(' ');
}

/** The widest a petal can be at its shoulder without covering its neighbours. */
export const petalWidth = (count: number, inner: number, outer: number) =>
  (2 * Math.PI * (inner + (outer - inner) * 0.7)) / count;

export type CycleDay = 'period' | 'guess' | 'plain';

/** What each day of the cycle is, from its first day to the end of the guess (or today, if later). */
export function cycleDays(todayIndex: number, periodLength: number, guessFrom: number, guessTo: number, max = 60): CycleDay[] {
  const total = Math.min(max, Math.max(guessTo + 1, todayIndex + 1));
  return Array.from({ length: total }, (_, i) =>
    i < periodLength ? 'period' : i >= guessFrom && i <= guessTo ? 'guess' : 'plain'
  );
}

