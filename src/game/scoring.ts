import type { Difficulty } from '../data/scenarios';

export interface GameState {
  score: number;
  streak: number;
  bestStreak: number;
  answered: number;
  correct: number;
}

export const initialState: GameState = {
  score: 0,
  streak: 0,
  bestStreak: 0,
  answered: 0,
  correct: 0,
};

export const POINTS: Record<Difficulty, number> = {
  easy: 100,
  medium: 200,
  hard: 300,
};

export function streakMultiplier(streak: number): number {
  if (streak >= 5) return 2;
  if (streak >= 3) return 1.5;
  return 1;
}

export function applyAnswer(
  state: GameState,
  difficulty: Difficulty,
  isCorrect: boolean
): GameState {
  if (!isCorrect) {
    return { ...state, streak: 0, answered: state.answered + 1 };
  }

  const newStreak = state.streak + 1;
  const points = Math.round(POINTS[difficulty] * streakMultiplier(newStreak));

  return {
    score: state.score + points,
    streak: newStreak,
    bestStreak: Math.max(state.bestStreak, newStreak),
    answered: state.answered + 1,
    correct: state.correct + 1,
  };
}