import type { Lesson, QuizQuestion } from '../types';
import { diffDays } from './date';
import { gradeQuiz, PASS_SCORE } from './quiz';

export const STORAGE_VERSION = 1;
export const DEFAULT_DAILY_GOAL = 10;

export interface LessonProgress {
  /** Meilleur score de quiz en pourcentage (0 à 100). */
  quizBest: number;
  attempts: number;
  completed: boolean;
  completedAt: string | null;
  /** Nombre de cartes ou de questions révisées pour cette leçon. */
  reviewed: number;
}

export interface StreakState {
  current: number;
  longest: number;
  /** Dernier jour d'activité (AAAA-MM-JJ) ou null. */
  lastActiveDay: string | null;
}

export interface DailyState {
  date: string | null;
  reviewed: number;
  goal: number;
}

export interface ActivityDay {
  date: string;
  reviewed: number;
  quizzes: number;
  correct: number;
}

export interface MistakeEntry {
  /** Identifiant unique : `${lessonId}:${questionIndex}`. */
  id: string;
  lessonId: string;
  questionIndex: number;
  /** Nombre de fois où la question a été ratée. */
  count: number;
  lastAt: string;
}

export interface ProgressTotals {
  quizzes: number;
  answered: number;
  correct: number;
  reviews: number;
}

export interface ProgressState {
  version: number;
  lessons: Record<string, LessonProgress>;
  streak: StreakState;
  daily: DailyState;
  activity: ActivityDay[];
  mistakes: Record<string, MistakeEntry>;
  totals: ProgressTotals;
}

/** État initial, utilisé au premier lancement et lors de la réinitialisation. */
export function createInitialState(goal: number = DEFAULT_DAILY_GOAL): ProgressState {
  return {
    version: STORAGE_VERSION,
    lessons: {},
    streak: { current: 0, longest: 0, lastActiveDay: null },
    daily: { date: null, reviewed: 0, goal },
    activity: [],
    mistakes: {},
    totals: { quizzes: 0, answered: 0, correct: 0, reviews: 0 },
  };
}

/** Clé de suivi d'une question ratée. */
export function mistakeId(lessonId: string, questionIndex: number): string {
  return `${lessonId}:${questionIndex}`;
}

/**
 * Met à jour la série de jours.
 * - Même jour : rien ne change.
 * - Jour suivant : la série augmente de 1.
 * - Plus d'un jour d'écart ou première activité : la série repart à 1.
 */
export function updateStreak(streak: StreakState, today: string): StreakState {
  if (streak.lastActiveDay === today) return streak;

  let current = 1;
  if (streak.lastActiveDay !== null) {
    const gap = diffDays(streak.lastActiveDay, today);
    if (gap === 1) current = streak.current + 1;
    // Si la date stockée est dans le futur (horloge modifiée), on garde la série existante.
    else if (gap < 0) return { ...streak, lastActiveDay: today };
  }

  return {
    current,
    longest: Math.max(streak.longest, current),
    lastActiveDay: today,
  };
}

/** Série encore active aujourd'hui (0 si le dernier jour d'activité est trop ancien). */
export function activeStreak(streak: StreakState, today: string): number {
  if (streak.lastActiveDay === null) return 0;
  const gap = diffDays(streak.lastActiveDay, today);
  return gap === 0 || gap === 1 ? streak.current : 0;
}

/** Réinitialise le compteur quotidien si l'on change de jour, puis ajoute de l'activité. */
export function bumpDaily(daily: DailyState, today: string, count: number): DailyState {
  const base = daily.date === today ? daily : { date: today, reviewed: 0, goal: daily.goal };
  return { ...base, reviewed: base.reviewed + count };
}

function bumpActivity(
  activity: ActivityDay[],
  today: string,
  delta: { reviewed?: number; quizzes?: number; correct?: number },
): ActivityDay[] {
  const existing = activity.find((day) => day.date === today);
  const updated: ActivityDay = existing
    ? {
        ...existing,
        reviewed: existing.reviewed + (delta.reviewed ?? 0),
        quizzes: existing.quizzes + (delta.quizzes ?? 0),
        correct: existing.correct + (delta.correct ?? 0),
      }
    : {
        date: today,
        reviewed: delta.reviewed ?? 0,
        quizzes: delta.quizzes ?? 0,
        correct: delta.correct ?? 0,
      };

  const withoutToday = activity.filter((day) => day.date !== today);
  // On conserve les 60 derniers jours, triés par date croissante.
  return [...withoutToday, updated].sort((a, b) => a.date.localeCompare(b.date)).slice(-60);
}

/** Enregistre la consultation de cartes mémo (ou d'une écoute). */
export function recordReview(state: ProgressState, today: string, count = 1): ProgressState {
  if (count <= 0) return state;
  return {
    ...state,
    streak: updateStreak(state.streak, today),
    daily: bumpDaily(state.daily, today, count),
    activity: bumpActivity(state.activity, today, { reviewed: count }),
    totals: { ...state.totals, reviews: state.totals.reviews + count },
  };
}

/**
 * Enregistre le résultat d'un quiz de leçon.
 * Met à jour le meilleur score, la validation de la leçon, les erreurs à réviser et les statistiques.
 */
export function recordQuiz(
  state: ProgressState,
  lesson: Pick<Lesson, 'id' | 'quiz'>,
  answers: (number | null)[],
  today: string,
): { state: ProgressState; result: ReturnType<typeof gradeQuiz> } {
  const result = gradeQuiz(lesson.quiz as QuizQuestion[], answers);
  const previous = state.lessons[lesson.id] ?? {
    quizBest: 0,
    attempts: 0,
    completed: false,
    completedAt: null,
    reviewed: 0,
  };

  const quizBest = Math.max(previous.quizBest, result.percent);
  const completed = previous.completed || result.passed;
  const completedAt = previous.completed ? previous.completedAt : completed ? today : null;

  const mistakes = { ...state.mistakes };
  for (const index of result.wrongQuestions) {
    const id = mistakeId(lesson.id, index);
    const old = mistakes[id];
    mistakes[id] = {
      id,
      lessonId: lesson.id,
      questionIndex: index,
      count: (old?.count ?? 0) + 1,
      lastAt: today,
    };
  }
  // Une question bien répondue sort de la liste des erreurs à réviser.
  result.correctByQuestion.forEach((isCorrect, index) => {
    if (isCorrect) delete mistakes[mistakeId(lesson.id, index)];
  });

  return {
    result,
    state: {
      ...state,
      lessons: {
        ...state.lessons,
        [lesson.id]: {
          ...previous,
          quizBest,
          attempts: previous.attempts + 1,
          completed,
          completedAt,
        },
      },
      streak: updateStreak(state.streak, today),
      daily: bumpDaily(state.daily, today, result.total),
      activity: bumpActivity(state.activity, today, {
        reviewed: result.total,
        quizzes: 1,
        correct: result.correct,
      }),
      mistakes,
      totals: {
        ...state.totals,
        quizzes: state.totals.quizzes + 1,
        answered: state.totals.answered + result.total,
        correct: state.totals.correct + result.correct,
      },
    },
  };
}

export interface PracticeAnswer {
  lessonId: string;
  questionIndex: number;
  correct: boolean;
}

/**
 * Enregistre une séance de révision des erreurs.
 * Une bonne réponse retire l'erreur de la liste, une mauvaise réponse l'y laisse.
 */
export function recordPractice(
  state: ProgressState,
  today: string,
  results: PracticeAnswer[],
): ProgressState {
  if (results.length === 0) return state;
  const mistakes = { ...state.mistakes };
  let correct = 0;

  for (const item of results) {
    const id = mistakeId(item.lessonId, item.questionIndex);
    if (item.correct) {
      correct += 1;
      delete mistakes[id];
    } else {
      const old = mistakes[id];
      mistakes[id] = {
        id,
        lessonId: item.lessonId,
        questionIndex: item.questionIndex,
        count: (old?.count ?? 0) + 1,
        lastAt: today,
      };
    }
  }

  return {
    ...state,
    streak: updateStreak(state.streak, today),
    daily: bumpDaily(state.daily, today, results.length),
    activity: bumpActivity(state.activity, today, {
      reviewed: results.length,
      quizzes: 1,
      correct,
    }),
    mistakes,
    totals: {
      ...state.totals,
      quizzes: state.totals.quizzes + 1,
      answered: state.totals.answered + results.length,
      correct: state.totals.correct + correct,
    },
  };
}

/** Progression d'une leçon (0 à 1) : 0 % si jamais faite, 70 % au maximum sans validation, 100 % si validée. */
export function lessonProgressPercent(progress: LessonProgress | undefined): number {
  if (!progress) return 0;
  if (progress.completed || progress.quizBest >= PASS_SCORE) return 1;
  return Math.round(((progress.quizBest / 100) * 0.7 + 0.0001) * 100) / 100;
}

/** Progression d'une leçon à partir de l'état global (0 à 1). */
export function computeLessonProgress(lessonId: string, state: ProgressState): number {
  return lessonProgressPercent(state.lessons[lessonId]);
}

/** Progression globale : part des leçons validées (0 à 1). */
export function computeOverallProgress(
  lessons: Pick<Lesson, 'id'>[],
  state: ProgressState,
): number {
  if (lessons.length === 0) return 0;
  const done = lessons.filter((lesson) => state.lessons[lesson.id]?.completed).length;
  return done / lessons.length;
}

export function countCompleted(lessons: Pick<Lesson, 'id'>[], state: ProgressState): number {
  return lessons.filter((lesson) => state.lessons[lesson.id]?.completed).length;
}

/** Pourcentage d'atteinte de l'objectif quotidien (0 à 100). */
export function dailyPercent(daily: DailyState, today: string): number {
  if (daily.date !== today || daily.goal <= 0) return 0;
  return Math.min(100, Math.round((daily.reviewed / daily.goal) * 100));
}

/** Nombre de jours d'activité enregistrés. */
export function activeDaysCount(state: ProgressState): number {
  return state.activity.length;
}

/** Liste des erreurs à réviser, les plus récentes d'abord. */
export function listMistakes(state: ProgressState): MistakeEntry[] {
  return Object.values(state.mistakes).sort((a, b) => b.lastAt.localeCompare(a.lastAt));
}

/** Taux de bonnes réponses global, en pourcentage (0 si aucun quiz). */
export function accuracy(state: ProgressState): number {
  if (state.totals.answered === 0) return 0;
  return Math.round((state.totals.correct / state.totals.answered) * 100);
}

/** Vérifie qu'un état chargé depuis le stockage est utilisable. */
export function isValidState(value: unknown): value is ProgressState {
  if (typeof value !== 'object' || value === null) return false;
  const state = value as Partial<ProgressState>;
  return (
    state.version === STORAGE_VERSION &&
    typeof state.lessons === 'object' &&
    state.lessons !== null &&
    typeof state.streak === 'object' &&
    state.streak !== null &&
    typeof state.daily === 'object' &&
    state.daily !== null &&
    typeof state.mistakes === 'object' &&
    state.mistakes !== null &&
    typeof state.totals === 'object' &&
    state.totals !== null &&
    Array.isArray(state.activity)
  );
}
