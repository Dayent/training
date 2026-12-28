import { describe, expect, it } from 'vitest';
import { emptyAnswers, gradeQuiz, PASS_SCORE, setAnswer, seededShuffle } from './quiz';
import type { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  { prompt: 'Q1', options: ['a', 'b', 'c'], answer: 1, explanation: 'e1' },
  { prompt: 'Q2', options: ['a', 'b', 'c'], answer: 2, explanation: 'e2' },
  { prompt: 'Q3', options: ['a', 'b', 'c'], answer: 0, explanation: 'e3' },
  { prompt: 'Q4', options: ['a', 'b', 'c'], answer: 1, explanation: 'e4' },
];

describe('gradeQuiz', () => {
  it('donne 100 % quand toutes les réponses sont justes', () => {
    const result = gradeQuiz(questions, [1, 2, 0, 1]);
    expect(result.correct).toBe(4);
    expect(result.percent).toBe(100);
    expect(result.passed).toBe(true);
    expect(result.wrongQuestions).toEqual([]);
  });

  it('compte les bonnes réponses et liste les questions ratées', () => {
    const result = gradeQuiz(questions, [1, 0, null, 1]);
    expect(result.correct).toBe(2);
    expect(result.total).toBe(4);
    expect(result.percent).toBe(50);
    expect(result.passed).toBe(false);
    expect(result.wrongQuestions).toEqual([1, 2]);
    expect(result.correctByQuestion).toEqual([true, false, false, true]);
  });

  it('applique le seuil de réussite', () => {
    // 3 bonnes réponses sur 4 = 75 % >= 70 %
    expect(gradeQuiz(questions, [1, 2, 0, 0]).passed).toBe(true);
    expect(PASS_SCORE).toBe(70);
    // 2 bonnes réponses sur 4 = 50 %
    expect(gradeQuiz(questions, [1, 2, 1, 0]).passed).toBe(false);
  });

  it('gère un quiz vide sans planter', () => {
    const result = gradeQuiz([], []);
    expect(result.total).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.passed).toBe(false);
  });

  it('arrondit le pourcentage', () => {
    const result = gradeQuiz(questions.slice(0, 3), [1, 2, 1]);
    expect(result.percent).toBe(67);
  });
});

describe('helpers de quiz', () => {
  it('initialise et met à jour les réponses sans muter la liste', () => {
    const answers = emptyAnswers(questions);
    expect(answers).toEqual([null, null, null, null]);
    const updated = setAnswer(answers, 2, 0);
    expect(updated[2]).toBe(0);
    expect(answers[2]).toBeNull();
  });

  it('mélange de façon déterministe et conserve tous les éléments', () => {
    const input = [1, 2, 3, 4, 5, 6];
    const a = seededShuffle(input, 42);
    const b = seededShuffle(input, 42);
    expect(a).toEqual(b);
    expect(a.slice().sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
