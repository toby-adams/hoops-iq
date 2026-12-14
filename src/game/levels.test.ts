import { describe, it, expect } from 'vitest';
import { scenariosForLevel, passedLevel, nextLevel } from './levels';
import { scenarios } from '../data/scenarios';

describe('scenariosForLevel', () => {
  it('only returns scenarios for the specified level', () => {
    const hard = scenariosForLevel(scenarios, 'hard');
    expect(hard).toHaveLength(2);
    expect(hard.every((s) => s.difficulty === 'hard')).toBe(true);
  });
});

describe('passedLevel', () => {
  it('passes at 75% and fails at 25%', () => {
    expect(passedLevel(3, 4)).toBe(true);
    expect(passedLevel(1, 4)).toBe(false);
  });
  it('passes at 60% and fails at 40%', () => {
    expect(passedLevel(3, 5)).toBe(true);
    expect(passedLevel(2, 5)).toBe(false);
  });
  it('fails at an empty level', () => {
    expect(passedLevel(0, 0)).toBe(false);
  });
});

describe('nextLevel', () => {
  it('returns the next level in the sequence', () => {
    expect(nextLevel('easy')).toBe('medium');
    expect(nextLevel('medium')).toBe('hard');
    expect(nextLevel('hard')).toBeNull();
  });
});