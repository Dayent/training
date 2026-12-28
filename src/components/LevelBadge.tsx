import { LEVELS, type Level } from '../types';

interface LevelBadgeProps {
  level: Level;
  short?: boolean;
}

/** Badge coloré du niveau : Débutant, Intermédiaire ou Avancé. */
export function LevelBadge({ level, short = false }: LevelBadgeProps) {
  const info = LEVELS[level];
  return (
    <span className={`level-badge level-badge--${level}`}>{short ? info.short : info.label}</span>
  );
}
