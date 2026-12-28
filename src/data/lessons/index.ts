import type { Lesson } from '../../types';
import salutations from './01-salutations';
import marche from './02-marche';
import restaurant from './03-restaurant';
import chemins from './04-chemins';
import telephone from './05-telephone';
import transport from './06-transport';
import sante from './07-sante';
import social from './08-social';
import travail from './09-travail';
import voyage from './10-voyage';
import entretien from './11-entretien';
import pro from './12-pro';

/**
 * Liste des leçons, dans l'ordre du parcours.
 * Pour ajouter une leçon : créez un fichier dans ce dossier, puis ajoutez-le ici.
 */
export const LESSONS: Lesson[] = [
  salutations,
  marche,
  restaurant,
  chemins,
  telephone,
  transport,
  sante,
  social,
  travail,
  voyage,
  entretien,
  pro,
];

const LESSON_MAP = new Map<string, Lesson>(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLesson(id: string): Lesson | undefined {
  return LESSON_MAP.get(id);
}
