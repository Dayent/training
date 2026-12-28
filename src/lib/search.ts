import type { Expression, Level, ThemeId } from '../types';
import { getThemeLabel } from '../data/themes';

export interface ExpressionFilters {
  query?: string;
  theme?: ThemeId | 'tous';
  level?: Level | 'tous';
  kind?: 'mot' | 'phrase' | 'tous';
}

/** Minuscules sans accents, pour comparer « marché » et « marche ». */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function haystack(expression: Expression): string {
  return normalizeText(
    [
      expression.en,
      expression.fr,
      expression.aid ?? '',
      expression.lessonTitle,
      getThemeLabel(expression.theme),
    ].join(' '),
  );
}

/**
 * Filtre les expressions par recherche texte, thème, niveau et type.
 * Tous les mots de la recherche doivent apparaître dans l'expression.
 */
export function filterExpressions(
  expressions: Expression[],
  filters: ExpressionFilters,
): Expression[] {
  const tokens = normalizeText(filters.query ?? '')
    .split(' ')
    .filter(Boolean);

  return expressions.filter((expression) => {
    if (filters.theme && filters.theme !== 'tous' && expression.theme !== filters.theme) {
      return false;
    }
    if (filters.level && filters.level !== 'tous' && expression.level !== filters.level) {
      return false;
    }
    if (filters.kind && filters.kind !== 'tous' && expression.kind !== filters.kind) {
      return false;
    }
    if (tokens.length === 0) return true;
    const text = haystack(expression);
    return tokens.every((token) => text.includes(token));
  });
}

/** Nombre total d'expressions par thème (pour les filtres). */
export function countByTheme(expressions: Expression[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const expression of expressions) {
    counts[expression.theme] = (counts[expression.theme] ?? 0) + 1;
  }
  return counts;
}
