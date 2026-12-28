import { useState } from 'react';
import type { Expression, Lesson } from '../types';
import { getTheme } from '../data/themes';
import { lessonProgressPercent, type LessonProgress } from '../lib/progress';
import type { QuizResult } from '../lib/quiz';
import { ArrowLeftIcon, CheckIcon } from './Icons';
import { LevelBadge } from './LevelBadge';
import { ProgressBar } from './ProgressBar';
import { Quiz } from './Quiz';
import { Flashcards } from './Flashcards';
import { SpeakButton } from './SpeakButton';

type LessonTab = 'cours' | 'cartes' | 'quiz';

const LESSON_TABS: { id: LessonTab; label: string }[] = [
  { id: 'cours', label: 'Cours' },
  { id: 'cartes', label: 'Cartes mémo' },
  { id: 'quiz', label: 'Quiz' },
];

interface LessonPageProps {
  lesson: Lesson;
  progress: LessonProgress | undefined;
  cards: Expression[];
  onBack: () => void;
  onSubmitQuiz: (lesson: Lesson, answers: (number | null)[]) => QuizResult;
  onReview: (count: number) => void;
}

/** Page d'une leçon : cours, cartes mémo et quiz. */
export function LessonPage({
  lesson,
  progress,
  cards,
  onBack,
  onSubmitQuiz,
  onReview,
}: LessonPageProps) {
  const [tab, setTab] = useState<LessonTab>('cours');
  const theme = getTheme(lesson.theme);
  const pct = lessonProgressPercent(progress) * 100;

  return (
    <article className="lesson-page">
      <button type="button" className="back-btn" onClick={onBack}>
        <ArrowLeftIcon size={18} /> Toutes les leçons
      </button>

      <header className="lesson-hero">
        <div className="lesson-hero-top">
          <span className="lesson-emoji" aria-hidden="true">
            {lesson.emoji}
          </span>
          <div>
            <p className="eyebrow">
              Leçon {lesson.number} · {theme.label}
            </p>
            <h1>{lesson.title}</h1>
            <p className="lesson-subtitle" lang="en">
              {lesson.subtitleEn}
            </p>
          </div>
        </div>
        <p className="lesson-summary">{lesson.summary}</p>
        <div className="lesson-meta">
          <LevelBadge level={lesson.level} />
          <span className="meta-chip">{lesson.minutes} min</span>
          <span className="meta-chip">{lesson.vocab.length} mots</span>
          <span className="meta-chip">{lesson.phrases.length} phrases</span>
          {progress?.completed && (
            <span className="meta-chip meta-chip--done">
              <CheckIcon size={14} /> Terminée · {progress.quizBest} %
            </span>
          )}
        </div>
        <ProgressBar value={pct} label={`Progression de la leçon ${lesson.title}`} tone="green" />
      </header>

      <div className="segmented" role="tablist" aria-label="Sections de la leçon">
        {LESSON_TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`segmented-item ${tab === item.id ? 'is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'cours' && (
        <div className="lesson-sections">
          <section className="panel">
            <h2>Objectifs</h2>
            <ul className="objectives">
              {lesson.objectives.map((objective) => (
                <li key={objective}>
                  <CheckIcon size={16} />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <h2>Vocabulaire</h2>
            <ul className="vocab-list">
              {lesson.vocab.map((item) => (
                <li key={item.en} className="vocab-item">
                  <div className="vocab-main">
                    <p className="vocab-en" lang="en">
                      {item.en}
                    </p>
                    <p className="vocab-fr">{item.fr}</p>
                    <p className="vocab-aid">
                      <span className="aid-label">Prononciation</span> {item.aid}
                    </p>
                  </div>
                  <SpeakButton text={item.en} size="sm" />
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <h2>Phrases utiles</h2>
            <ul className="phrase-list">
              {lesson.phrases.map((item) => (
                <li key={item.en} className="phrase-item">
                  <div className="vocab-main">
                    <p className="vocab-en" lang="en">
                      {item.en}
                    </p>
                    <p className="vocab-fr">{item.fr}</p>
                    {item.note && <p className="phrase-note">{item.note}</p>}
                  </div>
                  <SpeakButton text={item.en} size="sm" />
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <h2>Dialogue : {lesson.dialogue.title}</h2>
            <ol className="dialogue">
              {lesson.dialogue.lines.map((line, index) => (
                <li key={`${line.speaker}-${index}`} className="dialogue-line">
                  <div className="dialogue-head">
                    <span className="dialogue-speaker">{line.speaker}</span>
                    <SpeakButton text={line.en} size="sm" />
                  </div>
                  <p className="dialogue-en" lang="en">
                    {line.en}
                  </p>
                  <p className="dialogue-fr">{line.fr}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel panel--gold">
            <h2>Prononciation américaine</h2>
            <div className="tips">
              {lesson.pronunciation.map((tip) => (
                <div key={tip.title} className="tip">
                  <h3>{tip.title}</h3>
                  <p>{tip.detail}</p>
                  <ul className="tip-examples">
                    {tip.examples.map((example) => (
                      <li key={example.en}>
                        <span className="tip-example-en" lang="en">
                          {example.en}
                        </span>
                        <span className="tip-example-hint">{example.hint}</span>
                        <SpeakButton text={example.en} size="sm" />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'cartes' && (
        <section className="panel">
          <h2>Cartes mémo de la leçon</h2>
          <p className="panel-lead">
            Retournez chaque carte pour voir la traduction. « Je sais » compte la carte comme sue.
          </p>
          <Flashcards cards={cards} onReview={onReview} />
        </section>
      )}

      {tab === 'quiz' && (
        <section className="panel">
          <h2>Quiz de fin de leçon</h2>
          <p className="panel-lead">
            {lesson.quiz.length} questions, correction immédiate. Il faut 70 % pour valider la
            leçon.
            {progress?.quizBest ? ` Votre meilleur score : ${progress.quizBest} %.` : ''}
          </p>
          <Quiz
            key={lesson.id}
            questions={lesson.quiz}
            onSubmit={(answers) => onSubmitQuiz(lesson, answers)}
            onExit={() => setTab('cours')}
            exitLabel="Retour à la leçon"
          />
        </section>
      )}
    </article>
  );
}
