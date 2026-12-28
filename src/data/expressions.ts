import type { Expression, Lesson } from '../types';
import { LESSONS } from './lessons';

/** Transforme les leçons en une liste plate d'expressions (mots et phrases). */
export function buildExpressions(lessons: Lesson[]): Expression[] {
  const result: Expression[] = [];
  for (const lesson of lessons) {
    lesson.vocab.forEach((item, index) => {
      result.push({
        id: `${lesson.id}:mot:${index}`,
        en: item.en,
        fr: item.fr,
        aid: item.aid,
        kind: 'mot',
        theme: lesson.theme,
        level: lesson.level,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
      });
    });
    lesson.phrases.forEach((item, index) => {
      result.push({
        id: `${lesson.id}:phrase:${index}`,
        en: item.en,
        fr: item.fr,
        kind: 'phrase',
        theme: lesson.theme,
        level: lesson.level,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
      });
    });
  }
  return result;
}

/** Toutes les expressions de l'application, prêtes pour la recherche et les cartes mémo. */
export const EXPRESSIONS: Expression[] = buildExpressions(LESSONS);
