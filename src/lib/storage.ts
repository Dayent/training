import { createInitialState, isValidState, type ProgressState } from './progress';

export const STORAGE_KEY = 'speak-american:progress:v1';

/** Vérifie que localStorage est accessible (navigation privée, iframes, etc.). */
export function canUseStorage(): boolean {
  try {
    const probe = '__speak_american_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

/** Charge la progression depuis l'appareil. En cas de problème, repart d'un état neuf. */
export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed: unknown = JSON.parse(raw);
    if (!isValidState(parsed)) return createInitialState();
    // On complète les champs manquants sans écraser les données existantes.
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      streak: { ...base.streak, ...parsed.streak },
      daily: { ...base.daily, ...parsed.daily },
      totals: { ...base.totals, ...parsed.totals },
      lessons: parsed.lessons ?? {},
      mistakes: parsed.mistakes ?? {},
      activity: parsed.activity ?? [],
    };
  } catch {
    return createInitialState();
  }
}

/** Sauvegarde la progression. Renvoie false si le stockage est indisponible. */
export function saveProgress(state: ProgressState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Rien à faire : le stockage n'est pas accessible.
  }
}
