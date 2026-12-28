/** Types partagés par le contenu pédagogique et la logique de l'application. */

export type Level = 'debutant' | 'intermediaire' | 'avance';

export type ThemeId =
  | 'salutations'
  | 'travail'
  | 'marche'
  | 'telephone'
  | 'chemins'
  | 'transport'
  | 'restaurant'
  | 'sante'
  | 'entretien'
  | 'pro'
  | 'voyage'
  | 'social';

/** Un mot de vocabulaire avec sa traduction et une aide de prononciation pour francophones. */
export interface VocabItem {
  en: string;
  fr: string;
  /** Aide simple : syllabes en majuscules = syllabe accentuée. */
  aid: string;
}

/** Une phrase utile avec sa traduction française. */
export interface PhraseItem {
  en: string;
  fr: string;
  /** Remarque facultative (registre, contexte, piège). */
  note?: string;
}

export interface DialogueLine {
  speaker: string;
  en: string;
  fr: string;
}

export interface PronunciationTip {
  title: string;
  detail: string;
  examples: { en: string; hint: string }[];
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  /** Index de la bonne réponse dans `options`. */
  answer: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  /** Numéro affiché dans le parcours. */
  number: number;
  title: string;
  /** Titre anglais de la leçon. */
  subtitleEn: string;
  level: Level;
  theme: ThemeId;
  /** Durée estimée en minutes. */
  minutes: number;
  emoji: string;
  summary: string;
  objectives: string[];
  vocab: VocabItem[];
  phrases: PhraseItem[];
  dialogue: { title: string; lines: DialogueLine[] };
  pronunciation: PronunciationTip[];
  quiz: QuizQuestion[];
}

/** Une expression indexée dans la section « Expressions » (mot ou phrase). */
export interface Expression {
  id: string;
  en: string;
  fr: string;
  aid?: string;
  kind: 'mot' | 'phrase';
  theme: ThemeId;
  level: Level;
  lessonId: string;
  lessonTitle: string;
}

export interface ThemeInfo {
  id: ThemeId;
  label: string;
  emoji: string;
}

export const LEVELS: Record<Level, { label: string; short: string }> = {
  debutant: { label: 'Débutant', short: 'A1' },
  intermediaire: { label: 'Intermédiaire', short: 'B1' },
  avance: { label: 'Avancé', short: 'B2' },
};

export const LEVEL_ORDER: Level[] = ['debutant', 'intermediaire', 'avance'];
