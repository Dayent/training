import type { Expression } from '../types';
import { dayNumber, dayKey } from './date';

/** Index de l'expression du jour, identique toute la journée pour tout le monde. */
export function dailyExpressionIndex(date: Date, count: number): number {
  if (count <= 0) return 0;
  const n = dayNumber(dayKey(date));
  return ((n % count) + count) % count;
}

/** Renvoie l'expression du jour (déterministe : dépend uniquement de la date). */
export function getDailyExpression(expressions: Expression[], date: Date): Expression | null {
  if (expressions.length === 0) return null;
  const index = dailyExpressionIndex(date, expressions.length);
  return expressions[index] ?? null;
}
