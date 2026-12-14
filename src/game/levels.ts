import type { Difficulty, Scenario } from '../data/scenarios';

export const LEVELS: Difficulty[] = ['easy', 'medium', 'hard'];
export const PASS_RATE = 0.6;

export function scenariosForLevel(all: Scenario[], level: Difficulty): Scenario[] {
  return all.filter((s) => s.difficulty === level);
}

export function passedLevel(correct: number, total: number): boolean {
  if (total === 0) return false;
  return correct / total >= PASS_RATE;
}

export function nextLevel(level: Difficulty): Difficulty | null {
  const i = LEVELS.indexOf(level);
  return i < LEVELS.length - 1 ? LEVELS[i + 1] : null;
}