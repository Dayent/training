import { describe, expect, it } from 'vitest';
import { LESSONS } from './lessons';
import { EXPRESSIONS, buildExpressions } from './expressions';
import { THEMES } from './themes';
import { getDailyExpression, dailyExpressionIndex } from '../lib/daily';
import { LEVELS } from '../types';

describe('contenu pédagogique', () => {
  it('contient au moins 12 leçons complètes', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(12);
  });

  it('contient au moins 120 expressions', () => {
    expect(EXPRESSIONS.length).toBeGreaterThanOrEqual(120);
  });

  it('a des identifiants uniques et numérotés dans l’ordre', () => {
    const ids = LESSONS.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(LESSONS.map((lesson) => lesson.number)).toEqual(LESSONS.map((_, index) => index + 1));
  });

  it('couvre tous les thèmes et les trois niveaux', () => {
    for (const theme of THEMES) {
      expect(LESSONS.some((lesson) => lesson.theme === theme.id)).toBe(true);
    }
    for (const level of Object.keys(LEVELS)) {
      expect(LESSONS.some((lesson) => lesson.level === level)).toBe(true);
    }
  });

  it('chaque leçon est complète', () => {
    for (const lesson of LESSONS) {
      expect(lesson.title.length, lesson.id).toBeGreaterThan(3);
      expect(lesson.subtitleEn.length, lesson.id).toBeGreaterThan(3);
      expect(lesson.objectives.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.vocab.length, lesson.id).toBeGreaterThanOrEqual(8);
      expect(lesson.phrases.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.dialogue.lines.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.pronunciation.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.quiz.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.minutes, lesson.id).toBeGreaterThan(0);

      for (const item of lesson.vocab) {
        expect(item.en && item.fr && item.aid, lesson.id).toBeTruthy();
      }
      for (const line of lesson.dialogue.lines) {
        expect(line.speaker && line.en && line.fr, lesson.id).toBeTruthy();
      }
      for (const question of lesson.quiz) {
        expect(question.options.length, lesson.id).toBeGreaterThanOrEqual(2);
        expect(question.answer, lesson.id).toBeGreaterThanOrEqual(0);
        expect(question.answer, lesson.id).toBeLessThan(question.options.length);
        expect(new Set(question.options).size, lesson.id).toBe(question.options.length);
        expect(question.explanation, lesson.id).toBeTruthy();
      }
    }
  });

  it('indexe chaque expression avec sa leçon, son thème et son niveau', () => {
    const expressions = buildExpressions(LESSONS);
    expect(expressions).toHaveLength(EXPRESSIONS.length);
    expect(new Set(expressions.map((e) => e.id)).size).toBe(expressions.length);
    for (const expression of expressions) {
      const lesson = LESSONS.find((item) => item.id === expression.lessonId);
      expect(lesson).toBeDefined();
      expect(expression.theme).toBe(lesson?.theme);
      expect(expression.level).toBe(lesson?.level);
    }
  });
});

describe('expression du jour', () => {
  it('est stable pour une même date et change selon le jour', () => {
    const day = new Date(2026, 11, 28);
    const first = getDailyExpression(EXPRESSIONS, day);
    const again = getDailyExpression(EXPRESSIONS, new Date(2026, 11, 28, 23, 59));
    expect(first).not.toBeNull();
    expect(first?.id).toBe(again?.id);

    const nextDay = getDailyExpression(EXPRESSIONS, new Date(2026, 11, 29));
    expect(nextDay?.id).not.toBe(first?.id);
  });

  it('reste dans les bornes du tableau', () => {
    for (let offset = 0; offset < 400; offset += 1) {
      const index = dailyExpressionIndex(new Date(2026, 0, 1 + offset), EXPRESSIONS.length);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(EXPRESSIONS.length);
    }
    expect(dailyExpressionIndex(new Date(), 0)).toBe(0);
    expect(getDailyExpression([], new Date())).toBeNull();
  });
});
