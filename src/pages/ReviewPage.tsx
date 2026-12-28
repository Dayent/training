import { useMemo, useState } from 'react';
import {
  LEVEL_ORDER,
  LEVELS,
  type Expression,
  type Level,
  type QuizQuestion,
  type ThemeId,
} from '../types';
import { EXPRESSIONS } from '../data/expressions';
import { THEMES } from '../data/themes';
import { getLesson, LESSONS } from '../data/lessons';
import { listMistakes, type PracticeAnswer, type ProgressState } from '../lib/progress';
import { Quiz } from '../components/Quiz';
import { Flashcards } from '../components/Flashcards';
import { ReviewIcon } from '../components/Icons';

interface ReviewPageProps {
  progress: ProgressState;
  onReview: (count: number) => void;
  onSubmitPractice: (results: PracticeAnswer[]) => void;
  onOpenLesson: (lessonId: string) => void;
}

interface MistakeQuestion extends QuizQuestion {
  lessonId: string;
  questionIndex: number;
  lessonTitle: string;
}

/** Révision : quiz des erreurs mémorisées et cartes mémo. */
export function ReviewPage({
  progress,
  onReview,
  onSubmitPractice,
  onOpenLesson,
}: ReviewPageProps) {
  const [quizKey, setQuizKey] = useState(0);
  const [quizItems, setQuizItems] = useState<MistakeQuestion[] | null>(null);
  const [deckTheme, setDeckTheme] = useState<ThemeId | 'tous'>('tous');
  const [deckLevel, setDeckLevel] = useState<Level | 'tous'>('tous');

  const mistakes = useMemo(() => {
    return listMistakes(progress).flatMap((entry) => {
      const lesson = getLesson(entry.lessonId);
      const question = lesson?.quiz[entry.questionIndex];
      if (!lesson || !question) return [];
      return [{ entry, lesson, question }];
    });
  }, [progress]);

  const deck: Expression[] = useMemo(
    () =>
      EXPRESSIONS.filter(
        (expression) =>
          (deckTheme === 'tous' || expression.theme === deckTheme) &&
          (deckLevel === 'tous' || expression.level === deckLevel),
      ),
    [deckTheme, deckLevel],
  );

  const startMistakeQuiz = () => {
    setQuizItems(
      mistakes.map(({ entry, lesson, question }) => ({
        ...question,
        lessonId: entry.lessonId,
        questionIndex: entry.questionIndex,
        lessonTitle: lesson.title,
      })),
    );
    setQuizKey((value) => value + 1);
  };

  if (quizItems) {
    return (
      <div className="page">
        <header className="page-head">
          <p className="eyebrow">Révision ciblée</p>
          <h1>Mes erreurs</h1>
          <p className="page-lead">
            Une bonne réponse retire la question de la liste. Une mauvaise la garde pour la
            prochaine fois.
          </p>
        </header>
        <section className="panel">
          <Quiz
            key={quizKey}
            questions={quizItems}
            onSubmit={(answers) => {
              const results: PracticeAnswer[] = quizItems.map((item, index) => ({
                lessonId: item.lessonId,
                questionIndex: item.questionIndex,
                correct: answers[index] === item.answer,
              }));
              onSubmitPractice(results);
            }}
            onExit={() => setQuizItems(null)}
            exitLabel="Retour aux révisions"
          />
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Entraînement</p>
        <h1>Réviser</h1>
        <p className="page-lead">
          Retravaillez les questions ratées et mémorisez les expressions avec les cartes mémo.
        </p>
      </header>

      <section className="panel" aria-labelledby="mistakes-title">
        <div className="panel-head-row">
          <h2 id="mistakes-title">Mes erreurs à réviser</h2>
          <span className="count-pill">{mistakes.length}</span>
        </div>
        {mistakes.length === 0 ? (
          <p className="panel-lead">
            Aucune erreur en attente. Faites un quiz de leçon : les questions ratées arriveront ici
            automatiquement.
          </p>
        ) : (
          <>
            <ul className="mistake-list">
              {mistakes.map(({ entry, lesson, question }) => (
                <li key={entry.id} className="mistake-item">
                  <div>
                    <p className="mistake-lesson">
                      Leçon {lesson.number} · {lesson.title}
                    </p>
                    <p className="mistake-prompt">{question.prompt}</p>
                    <p className="mistake-meta">
                      Ratée {entry.count} fois · dernière fois le{' '}
                      {entry.lastAt.split('-').reverse().join('/')}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onOpenLesson(lesson.id)}
                  >
                    Revoir
                  </button>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <button type="button" className="btn btn--primary" onClick={startMistakeQuiz}>
                <ReviewIcon size={18} /> Réviser mes erreurs ({mistakes.length})
              </button>
            </div>
          </>
        )}
      </section>

      <section className="panel" aria-labelledby="cards-title">
        <h2 id="cards-title">Cartes mémo</h2>
        <p className="panel-lead">
          {deck.length} carte{deck.length > 1 ? 's' : ''} dans la sélection. Retournez la carte et
          écoutez la prononciation.
        </p>
        <div className="filter-selects filter-selects--compact">
          <label>
            <span>Thème</span>
            <select
              value={deckTheme}
              onChange={(event) => setDeckTheme(event.target.value as ThemeId | 'tous')}
            >
              <option value="tous">Tous les thèmes</option>
              {THEMES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.emoji} {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Niveau</span>
            <select
              value={deckLevel}
              onChange={(event) => setDeckLevel(event.target.value as Level | 'tous')}
            >
              <option value="tous">Tous les niveaux</option>
              {LEVEL_ORDER.map((item) => (
                <option key={item} value={item}>
                  {LEVELS[item].label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <Flashcards
          key={`${deckTheme}-${deckLevel}`}
          cards={deck}
          onReview={(count) => onReview(count)}
        />
      </section>

      <p className="footnote">
        Parcours complet : {LESSONS.length} leçons disponibles dans l’onglet Leçons.
      </p>
    </div>
  );
}
