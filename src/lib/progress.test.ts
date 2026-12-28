import { describe, expect, it } from 'vitest';
import {
  accuracy,
  computeLessonProgress,
  computeOverallProgress,
  countCompleted,
  createInitialState,
  dailyPercent,
  listMistakes,
  mistakeId,
  recordPractice,
  recordQuiz,
  recordReview,
  type ProgressState,
} from './progress';
import type { Lesson } from '../types';

const lesson: Pick<Lesson, 'id' | 'quiz'> = {
  id: 'salutations',
  quiz: [
    { prompt: 'Q1', options: ['a', 'b'], answer: 0, explanation: '' },
    { prompt: 'Q2', options: ['a', 'b'], answer: 1, explanation: '' },
    { prompt: 'Q3', options: ['a', 'b'], answer: 0, explanation: '' },
    { prompt: 'Q4', options: ['a', 'b'], answer: 1, explanation: '' },
  ],
};

const otherLesson: Pick<Lesson, 'id'> = { id: 'marche' };
const today = '2026-12-28';

describe('progression des leçons', () => {
  it('vaut 0 pour une leçon jamais commencée', () => {
    expect(computeLessonProgress('salutations', createInitialState())).toBe(0);
  });

  it('progresse partiellement puis atteint 100 % à la validation', () => {
    const failed = recordQuiz(createInitialState(), lesson, [0, 1, 0, 0], today).state;
    // 75 % : validé
    expect(failed.lessons['salutations']?.completed).toBe(true);
    expect(computeLessonProgress('salutations', failed)).toBe(1);

    const low = recordQuiz(createInitialState(), lesson, [0, 0, 1, 0], today).state;
    // 25 % : non validé, progression partielle
    expect(low.lessons['salutations']?.completed).toBe(false);
    const partial = computeLessonProgress('salutations', low);
    expect(partial).toBeGreaterThan(0);
    expect(partial).toBeLessThan(1);
  });

  it('conserve le meilleur score et ne dévalide pas une leçon', () => {
    const first = recordQuiz(createInitialState(), lesson, [0, 1, 0, 1], today).state;
    const second = recordQuiz(first, lesson, [1, 0, 1, 0], today).state;
    expect(second.lessons['salutations']?.quizBest).toBe(100);
    expect(second.lessons['salutations']?.attempts).toBe(2);
    expect(second.lessons['salutations']?.completed).toBe(true);
  });

  it('calcule la progression globale et le nombre de leçons terminées', () => {
    const state = recordQuiz(createInitialState(), lesson, [0, 1, 0, 1], today).state;
    const lessons = [lesson, otherLesson];
    expect(computeOverallProgress(lessons, state)).toBe(0.5);
    expect(countCompleted(lessons, state)).toBe(1);
    expect(computeOverallProgress(lessons, createInitialState())).toBe(0);
  });
});

describe('statistiques et erreurs', () => {
  it('enregistre les statistiques globales', () => {
    const state = recordQuiz(createInitialState(), lesson, [0, 0, 0, 1], today).state;
    expect(state.totals.quizzes).toBe(1);
    expect(state.totals.answered).toBe(4);
    expect(state.totals.correct).toBe(3);
    expect(accuracy(state)).toBe(75);
  });

  it('mémorise les erreurs puis les retire quand la réponse est corrigée', () => {
    let state: ProgressState = recordQuiz(createInitialState(), lesson, [1, 0, 0, 1], today).state;
    expect(listMistakes(state)).toHaveLength(2);
    expect(state.mistakes[mistakeId('salutations', 0)]?.count).toBe(1);

    state = recordQuiz(state, lesson, [1, 0, 0, 1], today).state;
    expect(state.mistakes[mistakeId('salutations', 0)]?.count).toBe(2);

    state = recordQuiz(state, lesson, [0, 1, 0, 1], today).state;
    expect(listMistakes(state)).toEqual([]);
  });

  it('réviser une erreur la retire si la réponse est juste', () => {
    let state = recordQuiz(createInitialState(), lesson, [1, 1, 0, 1], today).state;
    expect(listMistakes(state)).toHaveLength(1);

    const wrong = recordPractice(state, today, [
      { lessonId: 'salutations', questionIndex: 0, correct: false },
    ]);
    expect(wrong.mistakes[mistakeId('salutations', 0)]?.count).toBe(2);
    expect(wrong.totals.answered).toBe(5);

    state = recordPractice(wrong, today, [
      { lessonId: 'salutations', questionIndex: 0, correct: true },
    ]);
    expect(listMistakes(state)).toHaveLength(0);
    expect(state.totals.correct).toBe(4);
  });
});

describe('objectif quotidien', () => {
  it('suit les révisions du jour et se remet à zéro le lendemain', () => {
    let state = recordReview(createInitialState(10), today, 4);
    expect(state.daily.reviewed).toBe(4);
    expect(dailyPercent(state.daily, today)).toBe(40);

    state = recordReview(state, '2026-12-29', 2);
    expect(state.daily.date).toBe('2026-12-29');
    expect(state.daily.reviewed).toBe(2);
    expect(dailyPercent(state.daily, '2026-12-29')).toBe(20);
    expect(dailyPercent(state.daily, today)).toBe(0);
  });

  it('plafonne le pourcentage à 100', () => {
    const state = recordReview(createInitialState(5), today, 12);
    expect(dailyPercent(state.daily, today)).toBe(100);
  });
});
