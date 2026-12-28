import { describe, expect, it } from 'vitest';
import { activeStreak, createInitialState, recordReview, updateStreak } from './progress';
import { diffDays, shiftDay } from './date';

describe('série de jours (streak)', () => {
  it('démarre à 1 au premier jour d’activité', () => {
    const streak = updateStreak({ current: 0, longest: 0, lastActiveDay: null }, '2026-12-28');
    expect(streak).toEqual({ current: 1, longest: 1, lastActiveDay: '2026-12-28' });
  });

  it('ne change pas si l’activité a lieu le même jour', () => {
    const before = { current: 3, longest: 5, lastActiveDay: '2026-12-28' };
    const after = updateStreak(before, '2026-12-28');
    expect(after).toBe(before);
  });

  it('augmente de 1 le jour suivant', () => {
    const streak = updateStreak(
      { current: 3, longest: 3, lastActiveDay: '2026-12-28' },
      '2026-12-29',
    );
    expect(streak.current).toBe(4);
    expect(streak.longest).toBe(4);
  });

  it('repart à 1 après un jour manqué', () => {
    const streak = updateStreak(
      { current: 7, longest: 10, lastActiveDay: '2026-12-28' },
      '2026-12-30',
    );
    expect(streak.current).toBe(1);
    expect(streak.longest).toBe(10);
  });

  it('fonctionne au passage d’un mois et d’une année', () => {
    const streak = updateStreak(
      { current: 2, longest: 2, lastActiveDay: '2026-12-31' },
      '2027-01-01',
    );
    expect(streak.current).toBe(3);
  });

  it('calcule la série active selon la date du jour', () => {
    const streak = { current: 4, longest: 4, lastActiveDay: '2026-12-28' };
    expect(activeStreak(streak, '2026-12-28')).toBe(4);
    // Hier : la série tient encore
    expect(activeStreak(streak, '2026-12-29')).toBe(4);
    // Deux jours plus tard : la série est perdue
    expect(activeStreak(streak, '2026-12-30')).toBe(0);
    expect(activeStreak({ current: 0, longest: 0, lastActiveDay: null }, '2026-12-30')).toBe(0);
  });

  it('progresse à travers plusieurs jours avec recordReview', () => {
    let state = createInitialState();
    for (const day of ['2026-12-26', '2026-12-27', '2026-12-28']) {
      state = recordReview(state, day, 1);
    }
    expect(state.streak.current).toBe(3);
    expect(state.streak.longest).toBe(3);
    expect(state.activity.map((day) => day.date)).toEqual([
      '2026-12-26',
      '2026-12-27',
      '2026-12-28',
    ]);
  });
});

describe('utilitaires de date', () => {
  it('calcule la différence en jours', () => {
    expect(diffDays('2026-12-28', '2026-12-29')).toBe(1);
    expect(diffDays('2026-12-28', '2027-01-01')).toBe(4);
    expect(diffDays('2026-12-28', '2026-12-28')).toBe(0);
  });

  it('décale une date', () => {
    expect(shiftDay(new Date(2026, 11, 31), 1)).toBe('2027-01-01');
    expect(shiftDay(new Date(2026, 0, 1), -1)).toBe('2025-12-31');
  });
});
