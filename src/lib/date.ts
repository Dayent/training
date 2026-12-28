/** Petites fonctions de date, sans dépendance, basées sur le jour local. */

/** Clé de jour locale au format AAAA-MM-JJ. */
export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Convertit une clé AAAA-MM-JJ en numéro de jour (évite les problèmes d'heure d'été). */
export function dayNumber(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) return NaN;
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** Nombre de jours calendaires entre deux clés (b - a). */
export function diffDays(a: string, b: string): number {
  return dayNumber(b) - dayNumber(a);
}

/** Décale une date d'un certain nombre de jours et renvoie la nouvelle clé. */
export function shiftDay(date: Date, days: number): string {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  return dayKey(copy);
}

const FR_DATE = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

/** « lundi 28 décembre » */
export function formatFrenchDate(date: Date): string {
  return FR_DATE.format(date);
}
