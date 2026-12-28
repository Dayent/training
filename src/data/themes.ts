import type { ThemeInfo, ThemeId } from '../types';

/** Thèmes de la vie quotidienne couverts par les leçons et la section Expressions. */
export const THEMES: ThemeInfo[] = [
  { id: 'salutations', label: 'Salutations et présentations', emoji: '👋' },
  { id: 'travail', label: 'Se présenter au travail', emoji: '💼' },
  { id: 'marche', label: 'Au marché et dans les boutiques', emoji: '🧺' },
  { id: 'telephone', label: 'Au téléphone', emoji: '📞' },
  { id: 'chemins', label: 'Demander son chemin', emoji: '🧭' },
  { id: 'transport', label: 'Transport', emoji: '🚌' },
  { id: 'restaurant', label: 'Au restaurant', emoji: '🍽️' },
  { id: 'sante', label: 'Santé', emoji: '🩺' },
  { id: 'entretien', label: 'Entretien d’embauche', emoji: '🤝' },
  { id: 'pro', label: 'Réunions et e-mails professionnels', emoji: '📧' },
  { id: 'voyage', label: 'Voyage et administration', emoji: '✈️' },
  { id: 'social', label: 'Conversations sociales', emoji: '💬' },
];

const THEME_MAP = new Map<ThemeId, ThemeInfo>(THEMES.map((theme) => [theme.id, theme]));

export function getTheme(id: ThemeId): ThemeInfo {
  return THEME_MAP.get(id) ?? { id, label: id, emoji: '📚' };
}

export function getThemeLabel(id: ThemeId): string {
  return getTheme(id).label;
}
