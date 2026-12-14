import { describe, it, expect } from 'vitest';
import { applyAnswer, initialState } from './scoring';

describe('applyAnswer', () => {
  it('adds points for a correct easy answer', () => {
    const result = applyAnswer(initialState, 'easy', true);
    expect(result.score).toBe(100);
    expect(result.streak).toBe(1);
  });

  it('resets the streak on a wrong answer without changing the score', () => {
    const state = { ...initialState, score: 300, streak: 2 };
    const result = applyAnswer(state, 'medium', false);
    expect(result.score).toBe(300);
    expect(result.streak).toBe(0);
  });

  it('gives 1.5x points on the third correct answer in a row', () => {
    const state = { ...initialState, streak: 2 };
    const result = applyAnswer(state, 'medium', true);
    expect(result.score).toBe(300); // 200 * 1.5
  });

  it('correctly maintains the best streak after an incorrect answer', () => {
    const state = { ...initialState, streak: 2, bestStreak: 5 };
    const result = applyAnswer(state, 'medium', false);
    expect(result.bestStreak).toBe(5);
    expect(result.streak).toBe(0);
  });

  it('gives 2x points on the fifth correct answer in a row', () => {
    const state = { ...initialState, streak: 4 };
    const result = applyAnswer(state, 'hard', true);
    expect(result.score).toBe(600);
  });
});