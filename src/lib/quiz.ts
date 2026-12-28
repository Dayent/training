import type { QuizQuestion } from '../types';

/** Score minimal (en pourcentage) pour valider une leçon. */
export const PASS_SCORE = 70;

export interface QuizResult {
  total: number;
  correct: number;
  /** Pourcentage arrondi, de 0 à 100. */
  percent: number;
  passed: boolean;
  /** Indique si chaque question a été réussie. */
  correctByQuestion: boolean[];
  /** Index des questions ratées, dans l'ordre. */
  wrongQuestions: number[];
}

/**
 * Corrige un quiz.
 * @param questions questions du quiz
 * @param answers réponse choisie pour chaque question (null si sans réponse)
 */
export function gradeQuiz(questions: QuizQuestion[], answers: (number | null)[]): QuizResult {
  const total = questions.length;
  const correctByQuestion: boolean[] = [];
  const wrongQuestions: number[] = [];

  questions.forEach((question, index) => {
    const isCorrect = answers[index] === question.answer;
    correctByQuestion.push(isCorrect);
    if (!isCorrect) wrongQuestions.push(index);
  });

  const correct = correctByQuestion.filter(Boolean).length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);

  return {
    total,
    correct,
    percent,
    passed: total > 0 && percent >= PASS_SCORE,
    correctByQuestion,
    wrongQuestions,
  };
}

/** Applique la correction et renvoie la nouvelle liste de réponses. */
export function setAnswer(
  answers: (number | null)[],
  questionIndex: number,
  optionIndex: number,
): (number | null)[] {
  const next = answers.slice();
  next[questionIndex] = optionIndex;
  return next;
}

/** Initialise une liste de réponses vides pour un quiz. */
export function emptyAnswers(questions: QuizQuestion[]): (number | null)[] {
  return questions.map(() => null);
}

/** Mélange déterministe (Fisher-Yates avec une graine) pour réviser sans changer à chaque rendu. */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const result = items.slice();
  let state = seed % 2_147_483_647;
  if (state <= 0) state += 2_147_483_646;
  for (let i = result.length - 1; i > 0; i--) {
    state = (state * 48_271) % 2_147_483_647;
    const j = state % (i + 1);
    const a = result[i] as T;
    const b = result[j] as T;
    result[i] = b;
    result[j] = a;
  }
  return result;
}
