import { useState } from 'react';
import type { QuizQuestion } from '../types';
import { PASS_SCORE, emptyAnswers, gradeQuiz, setAnswer, type QuizResult } from '../lib/quiz';
import { CheckIcon, CloseIcon, ReviewIcon, TrophyIcon } from './Icons';
import { SpeakButton } from './SpeakButton';

interface QuizProps {
  questions: QuizQuestion[];
  /** Appelé une seule fois à la fin du quiz, avec toutes les réponses. */
  onSubmit?: (answers: (number | null)[], result: QuizResult) => void;
  onExit?: () => void;
  /** Texte du bouton de sortie sur l'écran de résultat. */
  exitLabel?: string;
  /** Affiche le bouton d'écoute pour les questions dont le texte anglais est donné. */
  speakPrompt?: boolean;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Quiz à choix multiples : une question à la fois, correction immédiate,
 * puis écran de score avec le détail des erreurs.
 */
export function Quiz({
  questions,
  onSubmit,
  onExit,
  exitLabel = 'Retour',
  speakPrompt,
}: QuizProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => emptyAnswers(questions));
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);

  const total = questions.length;
  const question = questions[index];

  if (total === 0 || !question) {
    return (
      <div className="empty-state">
        <p>Ce quiz est vide pour le moment.</p>
        {onExit && (
          <button type="button" className="btn btn--ghost" onClick={onExit}>
            {exitLabel}
          </button>
        )}
      </div>
    );
  }

  const restart = () => {
    setIndex(0);
    setAnswers(emptyAnswers(questions));
    setSelected(null);
    setResult(null);
  };

  if (result) {
    return (
      <div className="quiz-result" aria-live="polite">
        <div className={`result-score ${result.passed ? 'is-pass' : 'is-fail'}`}>
          {result.passed ? <TrophyIcon size={30} /> : <ReviewIcon size={30} />}
          <span className="result-percent">{result.percent} %</span>
          <span className="result-count">
            {result.correct} / {result.total} bonnes réponses
          </span>
        </div>
        <p className="result-message">
          {result.passed
            ? 'Bravo, vous connaissez bien cette leçon !'
            : `Presque ! Il faut ${PASS_SCORE} % pour valider. Relisez la leçon et réessayez.`}
        </p>

        {result.wrongQuestions.length > 0 && (
          <div className="result-review">
            <h3>À revoir</h3>
            <ul>
              {result.wrongQuestions.map((questionIndex) => {
                const item = questions[questionIndex];
                if (!item) return null;
                const given = answers[questionIndex];
                return (
                  <li key={questionIndex} className="review-item">
                    <p className="review-prompt">{item.prompt}</p>
                    <p className="review-answer review-answer--wrong">
                      <CloseIcon size={16} />
                      Votre réponse :{' '}
                      {given !== null && given !== undefined ? item.options[given] : 'aucune'}
                    </p>
                    <p className="review-answer review-answer--right">
                      <CheckIcon size={16} />
                      Bonne réponse : {item.options[item.answer]}
                    </p>
                    <p className="review-explain">{item.explanation}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="btn-row">
          <button type="button" className="btn btn--primary" onClick={restart}>
            Recommencer
          </button>
          {onExit && (
            <button type="button" className="btn btn--ghost" onClick={onExit}>
              {exitLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  const answered = selected !== null;
  const isCorrect = selected === question.answer;

  const choose = (optionIndex: number) => {
    if (answered) return;
    setSelected(optionIndex);
    setAnswers((prev) => setAnswer(prev, index, optionIndex));
  };

  const next = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    const finalResult = gradeQuiz(questions, answers);
    setResult(finalResult);
    onSubmit?.(answers, finalResult);
  };

  return (
    <div className="quiz">
      <div className="quiz-top">
        <span className="quiz-counter">
          Question {index + 1} sur {total}
        </span>
        <div className="quiz-dots" aria-hidden="true">
          {questions.map((_, dotIndex) => (
            <span
              key={dotIndex}
              className={`quiz-dot ${dotIndex < index ? 'is-done' : ''} ${dotIndex === index ? 'is-current' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="quiz-card">
        <div className="quiz-prompt-row">
          <h3 className="quiz-prompt">{question.prompt}</h3>
          {speakPrompt && <SpeakButton text={question.prompt} size="sm" />}
        </div>

        <ul className="quiz-options">
          {question.options.map((option, optionIndex) => {
            let stateClass = '';
            if (answered) {
              if (optionIndex === question.answer) stateClass = 'is-correct';
              else if (optionIndex === selected) stateClass = 'is-wrong';
            }
            return (
              <li key={option}>
                <button
                  type="button"
                  className={`quiz-option ${stateClass}`}
                  onClick={() => choose(optionIndex)}
                  disabled={answered}
                  aria-pressed={selected === optionIndex}
                >
                  <span className="quiz-letter">{LETTERS[optionIndex] ?? optionIndex + 1}</span>
                  <span className="quiz-option-text">{option}</span>
                  {answered && optionIndex === question.answer && <CheckIcon size={18} />}
                  {answered && optionIndex === selected && optionIndex !== question.answer && (
                    <CloseIcon size={18} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {answered && (
          <div
            className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}
            role="status"
            aria-live="polite"
          >
            <strong>{isCorrect ? 'Bonne réponse !' : 'Pas tout à fait…'}</strong>
            <p>{question.explanation}</p>
          </div>
        )}
      </div>

      <div className="btn-row quiz-actions">
        <button type="button" className="btn btn--primary" onClick={next} disabled={!answered}>
          {index + 1 < total ? 'Question suivante' : 'Voir mon score'}
        </button>
      </div>
    </div>
  );
}
